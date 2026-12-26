"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  CalendarCheck,
  CreditCard,
  FileBarChart2,
  Home,
  Lock,
  Settings,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import type { AdminTenant } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function InspectorShell({
  admin,
  children,
}: {
  admin: AdminTenant;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const base = `/inspector/${admin.id}`;

  const tabs = [
    { href: base, label: "Inicio", icon: Home, exact: true },
    { href: `${base}/summary`, label: "Resumen Mensual", icon: FileBarChart2 },
    { href: `${base}/collections`, label: "Cobros del Día", icon: CalendarCheck },
    { href: `${base}/clients`, label: "Clientes y Mapa", icon: Users },
    { href: `${base}/loans`, label: "Préstamos", icon: CreditCard },
    { href: `${base}/config`, label: "Reglas del Negocio", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>
      {/* Barra superior fija con retorno claro */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 md:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/admins">
              <Button
                variant="outline"
                className="h-11 gap-2 border-brand-blue/40 px-4 text-sm font-semibold hover:bg-secondary dark:border-brand-sky/40"
              >
                <ArrowLeft className="h-4 w-4" />
                Volver a Administradores
              </Button>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-sm text-muted-foreground">
                Viendo negocio:
              </span>
              <span className="text-base font-bold text-foreground">
                {admin.name} — {admin.businessName}
              </span>
              <Badge
                variant={admin.isActive ? "secondary" : "destructive"}
                className={cn(
                  "px-2.5 py-0.5 text-xs font-semibold",
                  admin.isActive &&
                    "bg-brand-lime/50 text-slate-900 dark:bg-brand-lime/20 dark:text-brand-lime"
                )}
              >
                {admin.isActive ? "✓ Cuenta Activa" : "✕ Cuenta Desactivada"}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Badge className="gap-1.5 border border-brand-sky/50 bg-secondary px-3 py-1.5 text-xs font-medium text-brand-blue dark:text-brand-sky">
              <Lock className="h-3.5 w-3.5" />
              Solo lectura (no modifica datos)
            </Badge>
            <ThemeToggle />
          </div>
        </div>

        {/* Sub-navegación amplia */}
        <div className="border-t border-border bg-muted/40">
          <nav className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2.5 md:px-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = tab.exact
                ? pathname === tab.href
                : pathname.startsWith(tab.href);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  className={cn(
                    "flex min-h-11 shrink-0 items-center gap-2.5 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-brand-blue text-white shadow-sm dark:bg-brand-sky dark:text-slate-950"
                      : "text-foreground/75 hover:bg-secondary hover:text-secondary-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 p-5 md:p-8">
        {children}
      </main>
    </div>
  );
}
