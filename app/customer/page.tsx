"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ShoppingBag, DollarSign, Clock, Trophy } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getOrders } from "@/services/orders";
import { money } from "@/lib/numbers";
import type { Order } from "@/lib/types";

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "success" | "warning" | "destructive" }> = {
  PENDING: { label: "En attente", variant: "secondary" },
  CONFIRMED: { label: "Confirmée", variant: "default" },
  PREPARING: { label: "En préparation", variant: "warning" },
  READY: { label: "Prête", variant: "success" },
  DELIVERED: { label: "Livrée", variant: "success" },
  CANCELLED: { label: "Annulée", variant: "destructive" },
};

export default function CustomerDashboard() {
  const { data: session } = useSession();

  const { data, isLoading } = useQuery({
    queryKey: ["orders", "customer", session?.user?.id],
    queryFn: () => getOrders({ customerId: session?.user?.id, pageSize: 50 }),
    enabled: !!session?.user?.id,
  });

  const orders: Order[] = data?.data || [];
  const confirmedOrders = orders.filter((o) => !["PENDING", "CANCELLED"].includes(o.status));
  const totalSpent = confirmedOrders.reduce((sum, o) => sum + Number(o.total), 0);
  const pendingOrders = orders.filter((o) => !["DELIVERED", "CANCELLED"].includes(o.status)).length;

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
        </div>
        <Skeleton className="h-48 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-zinc-950 p-6 text-white shadow-xl shadow-amber-950/10 sm:p-8">
        <div className="absolute -right-8 -top-10 size-48 rounded-full bg-amber-600/20 blur-3xl" />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300"><Trophy className="size-4" /> Espace supporter</p><h2 className="mt-3 text-2xl font-bold sm:text-3xl">Votre activité NEW OPTION TECH</h2><p className="mt-2 max-w-lg text-sm leading-6 text-zinc-300">Retrouvez vos commandes et suivez leur avancement depuis un seul endroit.</p></div>
          <Button asChild className="w-fit shrink-0 bg-amber-500 text-white hover:bg-amber-400"><Link href="/shop">Voir la boutique <ArrowRight className="size-4" /></Link></Button>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard title="Total commandes" value={String(orders.length)} icon={ShoppingBag} />
        <StatCard title="Total dépensé" value={money(totalSpent)} icon={DollarSign} description="Commandes confirmées uniquement" />
        <StatCard title="En cours" value={String(pendingOrders)} icon={Clock} description={String(orders.filter((order) => order.status === "PENDING").length) + " en attente de confirmation"} />
      </div>

      <Card>
        <div className="flex items-center justify-between gap-3 border-b border-zinc-100 px-5 py-4 dark:border-zinc-800">
          <div><p className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-600 dark:text-amber-400">Récemment</p><h2 className="mt-1 font-semibold">Dernières commandes</h2></div><Button asChild variant="ghost" size="sm"><Link href="/customer/orders">Tout voir <ArrowRight className="size-4" /></Link></Button>
        </div>
        {orders.length === 0 ? (
          <div className="p-8 text-center text-sm text-zinc-500">Aucune commande pour le moment.</div>
        ) : (
          orders.slice(0, 5).map((order) => {
            const status = statusLabels[order.status] || statusLabels.PENDING;
            return (
              <div key={order.id} className="flex flex-col gap-3 border-b p-5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium">{order.orderNumber}</p>
                  <p className="text-sm text-zinc-500">{new Date(order.createdAt).toLocaleDateString("fr-FR")} · {money(order.total)}</p>
                </div>
                <Badge variant={status.variant}>{status.label}</Badge>
              </div>
            );
          })
        )}
      </Card>
    </div>
  );
}
