import { type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  description?: string;
}

export function StatCard({ title, value, icon: Icon, description }: StatCardProps) {
  return (
    <Card className="group transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-amber-500/[0.06]">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
            <p className="mt-1 text-2xl font-bold tracking-tight">{value}</p>
            {description && <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{description}</p>}
          </div>
          <div className="rounded-2xl bg-amber-50 p-3 ring-1 ring-amber-100 transition-transform group-hover:scale-105 dark:bg-amber-950/40 dark:ring-amber-900/50 dark:bg-amber-400/10">
            <Icon className="h-5 w-5 text-amber-500 dark:text-amber-400" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
