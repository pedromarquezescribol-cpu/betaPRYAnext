"use client";

import * as React from "react";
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
  const activeTabRef = React.useRef<HTMLAnchorElement | null>(null);

  React.useEffect(() => {
    activeTabRef.current?.scrollIntoView({
      behavior: "auto",
      inline: "center",
      block: "nearest",
    });
  }, [pathname]);

  const tabs = [
    { href: base, label: "Inicio", icon: Home, exact: true },
    { href: `${base}/summary`, label: "Resumen Mensual", icon: FileBarChart2 },
    { href: `${base}/collections`, label: "Cobros del Día", icon: CalendarCheck },
    { href: `${base}/clients`, label: "Clientes y Mapa", icon: Users },
    { href: `${base}/loans`, label: "Préstamos", icon: CreditCard },
    { href: `${base}/config`, label: "Reglas del Negocio", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      {/* Barra superior fija responsiva */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2.5 md:justify-start">
            <Link href="/admins">
              <Button
                variant="outline"
                className="h-10 gap-1.5 border-brand-blue/40 px-3 text-xs font-semibold hover:bg-secondary dark:border-brand-sky/40 sm:h-11 sm:px-4 sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Volver a Admins</span>
              </Button>
            </Link>

            <div className="flex items-center gap-2 md:hidden">
              <Badge
                variant={admin.isActive ? "secondary" : "destructive"}
                className={cn(
                  "px-2 py-0.5 text-xs font-semibold",
                  admin.isActive &&
                  "bg-brand-lime/50 text-slate-900 dark:bg-brand-lime/20 dark:text-brand-lime"
                )}
              >
                {admin.isActive ? "✓ Activo" : "✕ Inactivo"}
              </Badge>
              <ThemeToggle />
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground sm:text-sm">
                Negocio:
              </span>
              <span className="truncate text-sm font-bold text-foreground sm:text-base">
                {admin.name} — {admin.businessName}
              </span>
              <Badge
                variant={admin.isActive ? "secondary" : "destructive"}
                className={cn(
                  "hidden px-2.5 py-0.5 text-xs font-semibold md:inline-flex",
                  admin.isActive &&
                  "bg-brand-lime/50 text-slate-900 dark:bg-brand-lime/20 dark:text-brand-lime"
                )}
              >
                {admin.isActive ? "✓ Cuenta Activa" : "✕ Cuenta Desactivada"}
              </Badge>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-2.5 md:flex">
            <Badge className="gap-1.5 border border-brand-sky/50 bg-secondary px-3 py-1.5 text-xs font-medium text-brand-blue dark:text-brand-sky">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Solo lectura (no modifica datos)
            </Badge>
            <ThemeToggle />
          </div>
        </div>

        {/* Sub-navegación deslizable en móvil */}
        <div className="border-t border-border bg-muted/40">
          <nav className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 py-2 md:px-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = tab.exact
                ? pathname === tab.href
                : pathname.startsWith(tab.href);
              return (
                <Link
                  key={tab.href}
                  ref={active ? activeTabRef : undefined}
                  href={tab.href}
                  className={cn(
                    "flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-11 sm:px-4 sm:text-sm",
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

      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 md:p-8">
        {children}
      </main>
    </div>
  );
}
