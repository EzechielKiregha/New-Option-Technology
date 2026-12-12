"use client";

import { Suspense, useState } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginContent />
    </Suspense>
  );
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedCallbackUrl = searchParams.get("callbackUrl");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        login,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Identifiants incorrects. Veuillez réessayer.");
        return;
      }

      const session = await getSession();
      const role = session?.user?.role;
      const roleHome = role === "ADMIN" ? "/admin" : role === "CUSTOMER" ? "/customer" : "/";
      const isSafeLocalPath = !!requestedCallbackUrl && requestedCallbackUrl.startsWith("/") && !requestedCallbackUrl.startsWith("//");
      const roleCallbackPrefix = role === "ADMIN" ? "/admin" : role === "CUSTOMER" ? "/customer" : "";
      const callbackMatchesRole = isSafeLocalPath && !!roleCallbackPrefix && (requestedCallbackUrl === roleCallbackPrefix || requestedCallbackUrl.startsWith(roleCallbackPrefix + "/"));

      router.replace(callbackMatchesRole ? requestedCallbackUrl! : roleHome);
      router.refresh();
    } catch {
      setError("Connexion impossible. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf8fa] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100/70 via-[#faf8fa] to-white px-4 dark:from-amber-950/30 dark:via-zinc-950 dark:to-zinc-950">
      <Card className="w-full max-w-md shadow-xl shadow-amber-950/[0.04]">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 h-16 w-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.jpeg" alt="NEW OPTION TECH" className="h-full w-full rounded-full border border-amber-400/30 object-contain" />
          </div>
          <CardTitle className="text-2xl font-bold text-amber-gradient">NEW OPTION TECH</CardTitle>
          <CardDescription>Connectez-vous a votre compte</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && (
              <div className="rounded-xl bg-red-50 border border-red-200 p-3 text-sm text-red-600 dark:bg-red-950 dark:border-red-800 dark:text-red-400">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="login">Email ou téléphone</Label>
              <Input
                id="login"
                type="text"
                placeholder="email@exemple.com ou 06..."
                value={login}
                onChange={(e) => setLogin(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              Se connecter
            </Button>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Pas encore de compte ?{" "}
              <Link href="/register" className="text-zinc-900 underline underline-offset-4 hover:text-zinc-700 dark:text-zinc-50 dark:hover:text-zinc-300">
                Créer un compte
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
