"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Inicio Global", shortLabel: "Inicio", icon: LayoutDashboard },
  { href: "/admins", label: "Administradores", shortLabel: "Admins", icon: Users },
  { href: "/reports", label: "Comparativas", shortLabel: "Reportes", icon: BarChart3 },
];

export function GlobalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-background lg:flex-row">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>

      {/* Barra lateral escritorio */}
      <aside className="hidden w-72 shrink-0 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="flex h-18 items-center gap-3.5 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white shadow-sm">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-foreground">
              PrestamosYA
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              Panel Superadministrador
            </span>
          </div>
        </div>

        <Separator />

        <div className="px-4 py-5">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Menú Principal
          </p>
          <nav className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-h-12 items-center gap-3.5 rounded-xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-brand-blue text-white shadow-sm dark:bg-brand-sky dark:text-slate-950"
                      : "text-foreground/80 hover:bg-secondary hover:text-secondary-foreground"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto space-y-4 p-5">
          <div className="rounded-xl border border-brand-sky/40 bg-secondary/60 p-4 text-sm">
            <div className="mb-1.5 flex items-center gap-2 font-semibold text-brand-blue dark:text-brand-sky">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-lime" />
              Modo de Consulta
            </div>
            <p className="leading-relaxed text-muted-foreground">
              Para revisar las cuentas de un prestamista, entra a{" "}
              <strong className="text-foreground">Administradores</strong> y
              presiona <strong className="text-foreground">Ver Reportes</strong>.
            </p>
          </div>

          <Link href="/login" className="block">
            <Button
              variant="outline"
              className="h-11 w-full justify-start gap-2.5 text-sm font-medium"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Salir a Inicio de Sesión
            </Button>
          </Link>
        </div>
      </aside>

      {/* Columna principal */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur">
          <div className="flex min-h-14 items-center justify-between gap-3 px-4 py-2 md:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex items-center gap-2 lg:hidden">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="truncate text-base font-bold">PrestamosYA</span>
              </div>
              <Badge
                variant="secondary"
                className="hidden border border-brand-sky/40 bg-secondary px-3 py-1 text-sm text-secondary-foreground sm:inline-flex"
              >
                Vista Global de Plataforma
              </Badge>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="hidden text-sm text-muted-foreground md:inline">
                Hora Bolivia (UTC-4)
              </span>
              <Link href="/login" className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Salir a Inicio de Sesión"
                  className="h-9 w-9"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <ThemeToggle />
            </div>
          </div>

          {/* Navegación móvil inferior dentro del header: 3 columnas limpias */}
          <nav
            aria-label="Menú móvil"
            className="grid grid-cols-3 gap-1.5 border-t border-border bg-muted/30 px-3 py-2 lg:hidden"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "bg-brand-blue text-white shadow-sm dark:bg-brand-sky dark:text-slate-950"
                      : "text-foreground/80 hover:bg-secondary"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.shortLabel}</span>
                </Link>
              );
            })}
          </nav>
        </header>

        <main id="main-content" className="flex-1 p-4 sm:p-6 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
