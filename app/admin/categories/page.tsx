"use client";

import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { put } from "@vercel/blob";
import { useCategories } from "@/hooks/useCategories";
import { categorySchema } from "@/lib/validators";
import type { Category } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { EmptyState } from "@/components/empty-state";
import { toast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Tags, ImageIcon, Link2, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type CategoryFormValues = z.infer<typeof categorySchema>;

export default function CategoriesPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [imageFile, setImageFile] = useState<File | string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (imageFile instanceof File) {
      const previewUrl = URL.createObjectURL(imageFile);
      setImagePreview(previewUrl);
      return () => URL.revokeObjectURL(previewUrl);
    }
    setImagePreview(imageFile || null);
  }, [imageFile]);

  const { data: categories, isLoading, createCategory, updateCategory, deleteCategory } = useCategories();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: "", slug: "" },
  });

  useEffect(() => {
    if (editing) {
      form.reset({ name: editing.name, slug: editing.slug, image: editing.image ?? "" });
      setImageFile(editing.image ?? null);
    } else {
      form.reset({ name: "", slug: "", image: "" });
      setImageFile(null);
    }
    setImageUrlInput("");
  }, [editing, form]);

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setDialogOpen(true);
  }

  function handleImageFile(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast({ title: "Format non pris en charge", description: "Choisissez une image JPG, PNG ou WEBP.", variant: "destructive" });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: "Image trop volumineuse", description: "La taille maximale est de 5 MB.", variant: "destructive" });
      return;
    }
    setImageFile(file);
    form.setValue("image", "", { shouldValidate: true });
  }

  function handleAddImageUrl() {
    const url = imageUrlInput.trim();
    if (!url) return;
    try {
      const parsedUrl = new URL(url);
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") throw new Error();
      setImageFile(url);
      form.setValue("image", url, { shouldValidate: true });
      setImageUrlInput("");
    } catch {
      toast({ title: "URL invalide", description: "Saisissez une URL d’image valide.", variant: "destructive" });
    }
  }

  function handleRemoveImage() {
    setImageFile(null);
    form.setValue("image", "", { shouldValidate: true });
    if (imageInputRef.current) imageInputRef.current.value = "";
  }

  async function onSubmit(values: CategoryFormValues) {
    try {
      setIsUploading(true);
      let image = typeof imageFile === "string" ? imageFile : "";
      if (imageFile instanceof File) {
        const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
        const blobStoreId = process.env.BLOB_STORE_ID;
        if (!blobToken) throw new Error("BLOB_READ_WRITE_TOKEN is missing.");
        const blob = await put(`NewOptionTech/categories/images/${Date.now()}-${imageFile.name}`, imageFile, {
          access: "public",
          token: blobToken,
          ...(blobStoreId ? { storeId: blobStoreId } : {}),
        });
        image = blob.url;
      }
      const payload = { ...values, image };
      if (editing) {
        await updateCategory.mutateAsync({ id: editing.id, data: payload });
        toast({ title: "Catégorie mise à jour" });
      } else {
        await createCategory.mutateAsync(payload);
        toast({ title: "Catégorie créée" });
      }
      setDialogOpen(false);
      setEditing(null);
      setImageFile(null);
    } catch {
      toast({ title: "Erreur", description: "Une erreur est survenue lors de l’enregistrement de la catégorie.", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      await deleteCategory.mutateAsync(deleteTarget.id);
      toast({ title: "Catégorie supprimée" });
      setDeleteTarget(null);
    } catch {
      toast({ title: "Erreur", description: "Impossible de supprimer cette catégorie.", variant: "destructive" });
    }
  }

  // Auto-generate slug from name
  const watchedName = form.watch("name");
  useEffect(() => {
    if (!editing) {
      form.setValue("slug", watchedName.toLowerCase().replace(/\s+/g, "-"));
    }
  }, [watchedName, editing, form]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Catégories</h1>
        <p className="text-sm text-zinc-500">Organisez le catalogue par familles de produits.</p>
      </div>

      {/* Toolbar */}
      <div className="flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une catégorie
        </Button>
      </div>

      {/* Table */}
      {isLoading ? (
        <Card className="rounded-2xl border p-5">
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </Card>
      ) : !categories || categories.length === 0 ? (
        <EmptyState
          icon={Tags}
          title="Aucune catégorie"
          description="Commencez par ajouter votre première catégorie."
        >
          <Button onClick={openCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter une catégorie
          </Button>
        </EmptyState>
      ) : (
        <Card className="rounded-2xl border p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-zinc-500">
                  <th className="px-5 py-3 font-medium">Catégorie</th>
                  <th className="px-5 py-3 font-medium">Identifiant</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id} className="border-b last:border-0">
                    <td className="px-5 py-3 font-medium">{category.name}</td>
                    <td className="px-5 py-3 text-zinc-500">{category.slug}</td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(category)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(category)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Category form dialog */}
      <Dialog open={dialogOpen} onOpenChange={(open) => { setDialogOpen(open); if (!open) setEditing(null); }}>
        <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{editing ? "Modifier la catégorie" : "Ajouter une catégorie"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cat-name">Nom</Label>
              <Input id="cat-name" {...form.register("name")} />
              {form.formState.errors.name && <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="cat-slug">Slug</Label>
              <Input id="cat-slug" {...form.register("slug")} />
              {form.formState.errors.slug && <p className="text-xs text-red-500">{form.formState.errors.slug.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Image de la catégorie (optionnel)</Label>
              <p className="text-xs text-muted-foreground">JPG, PNG ou WEBP — max 5 MB. Vous pouvez aussi ajouter une URL.</p>
              <Tabs defaultValue="upload" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="upload"><ImageIcon className="mr-1.5 size-3.5" />Uploader</TabsTrigger>
                  <TabsTrigger value="url"><Link2 className="mr-1.5 size-3.5" />URL</TabsTrigger>
                </TabsList>
                <TabsContent value="upload" className="mt-3">
                  <div className="flex items-center gap-3">
                    {imageFile && (
                      <div className="group relative size-24 shrink-0 overflow-hidden rounded-lg border">
                        <Image src={imagePreview ?? ""} alt="Aperçu de la catégorie" fill unoptimized className="object-cover" />
                        <button type="button" onClick={handleRemoveImage} aria-label="Supprimer l’image" className="absolute right-1 top-1 grid size-6 place-items-center rounded-full bg-black/65 text-white opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100"><X className="size-3.5" /></button>
                        {isUploading && imageFile instanceof File && <div className="absolute inset-0 grid place-items-center bg-black/40"><div className="size-5 animate-spin rounded-full border-2 border-white border-t-transparent" /></div>}
                      </div>
                    )}
                    {!imageFile && (
                      <button type="button" onClick={() => imageInputRef.current?.click()} disabled={isUploading} className="grid size-24 shrink-0 place-items-center rounded-lg border-2 border-dashed border-amber-400/60 text-muted-foreground transition hover:border-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/20 disabled:cursor-not-allowed disabled:opacity-50">
                        <span className="flex flex-col items-center gap-1"><ImageIcon className="size-5" /><span className="text-[11px]">Ajouter</span></span>
                      </button>
                    )}
                    {imageFile && <p className="min-w-0 break-all text-xs text-muted-foreground">{imageFile instanceof File ? imageFile.name : imageFile}</p>}
                  </div>
                  <input ref={imageInputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(event) => { handleImageFile(event.target.files?.[0]); event.currentTarget.value = ""; }} />
                </TabsContent>
                <TabsContent value="url" className="mt-3">
                  <div className="flex min-w-0 gap-2">
                    <Input className="min-w-0 flex-1" placeholder="https://example.com/image.jpg" value={imageUrlInput} onChange={(event) => setImageUrlInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); handleAddImageUrl(); } }} />
                    <Button type="button" variant="outline" size="sm" onClick={handleAddImageUrl}><Plus className="size-4" /></Button>
                  </div>
                  {typeof imageFile === "string" && imageFile && <div className="mt-2 flex min-w-0 items-center gap-2 text-xs text-zinc-500"><span title={imageFile} className="min-w-0 flex-1 truncate">{imageFile}</span><button type="button" onClick={handleRemoveImage} aria-label="Supprimer l’URL" className="shrink-0 text-red-500 hover:text-red-700"><X className="size-3.5" /></button></div>}
                </TabsContent>
              </Tabs>
              {form.formState.errors.image && <p className="text-xs text-red-500">{form.formState.errors.image.message}</p>}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => { setDialogOpen(false); setEditing(null); }}>
                Annuler
              </Button>
              <Button type="submit" disabled={createCategory.isPending || updateCategory.isPending || isUploading}>
                {isUploading ? "Téléversement…" : editing ? "Enregistrer" : "Créer"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}
        title="Supprimer la catégorie"
        description={`Voulez-vous vraiment supprimer « ${deleteTarget?.name} » ? Cette action est irréversible.`}
        confirmLabel="Supprimer"
        variant="destructive"
        loading={deleteCategory.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
