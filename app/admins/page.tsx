"use client";

import * as React from "react";
import Link from "next/link";
import { Eye, KeyRound, Pencil, Plus, Search } from "lucide-react";
import {
  AdminDialogs,
  type AdminModalState,
} from "@/components/admins/admin-dialogs";
import { GlobalShell } from "@/components/global-shell";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatCurrency,
  formatDateBO,
  formatDateTimeBO,
  formatPercent,
} from "@/lib/format";
import { ADMIN_TENANTS } from "@/lib/mock-data";

const STATUS_FILTER_LABELS: Record<"all" | "active" | "inactive", string> = {
  all: "Todos",
  active: "Solo Activos",
  inactive: "Solo Desactivados",
};

export default function AdminsManagementPage() {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | "active" | "inactive"
  >("all");
  const [modal, setModal] = React.useState<AdminModalState>({ type: "none" });

  const filtered = React.useMemo(() => {
    const q = search.toLowerCase();
    return ADMIN_TENANTS.filter((admin) => {
      const matchesSearch =
        admin.name.toLowerCase().includes(q) ||
        admin.username.toLowerCase().includes(q) ||
        admin.businessName.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "active" && admin.isActive) ||
        (statusFilter === "inactive" && !admin.isActive);
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  return (
    <GlobalShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <PageHeader
          title="Administradores (Prestamistas)"
          description="Crea cuentas nuevas, edita datos, activa o desactiva el acceso y revisa los reportes de cada negocio."
          actions={
            <Button
              onClick={() => setModal({ type: "create" })}
              className="h-11 w-full bg-brand-blue px-5 text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950 sm:h-12 sm:w-auto sm:text-base"
            >
              <Plus className="mr-2 h-5 w-5" aria-hidden="true" />
              Crear Nuevo Admin
            </Button>
          }
        />

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <CardTitle className="text-lg">
                  Lista de Negocios ({filtered.length})
                </CardTitle>
                <CardDescription className="text-sm">
                  Presiona <strong>Ver Reportes</strong> para entrar a revisar
                  los datos de un negocio sin modificar nada.
                </CardDescription>
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-72">
                  <Search
                    className="absolute top-3.5 left-3.5 h-4 w-4 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    name="admin-search"
                    autoComplete="off"
                    placeholder="Buscar por nombre o negocio…"
                    aria-label="Buscar administrador por nombre o negocio"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-11 pl-10 text-sm"
                  />
                </div>
                <Select
                  value={statusFilter}
                  onValueChange={(v) =>
                    v && setStatusFilter(v as "all" | "active" | "inactive")
                  }
                >
                  <SelectTrigger className="w-full text-sm data-[size=default]:h-11 sm:w-44">
                    <SelectValue placeholder="Estado">
                      {STATUS_FILTER_LABELS[statusFilter]}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="active">Solo Activos</SelectItem>
                    <SelectItem value="inactive">Solo Desactivados</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            {/* Vista Móvil (Tarjetas 100% responsivas, cero scroll horizontal) */}
            <div className="space-y-4 md:hidden">
              {filtered.map((admin) => (
                <div
                  key={admin.id}
                  className="space-y-3.5 rounded-xl border border-border bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="break-words text-base font-bold">
                        {admin.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        @{admin.username} · {admin.businessName}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <Switch
                        checked={admin.isActive}
                        onCheckedChange={() =>
                          setModal({ type: "toggle", admin })
                        }
                        aria-label={`Cambiar estado de ${admin.name}`}
                      />
                      <Badge
                        variant={admin.isActive ? "secondary" : "destructive"}
                        className={
                          admin.isActive
                            ? "bg-brand-lime/50 text-slate-900 dark:bg-brand-lime/20 dark:text-brand-lime"
                            : ""
                        }
                      >
                        {admin.isActive ? "Activo" : "Inactivo"}
                      </Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 rounded-lg bg-muted/40 p-3 text-xs tabular-nums">
                    <div>
                      <div className="text-muted-foreground">Capital en calle</div>
                      <div className="mt-0.5 text-sm font-bold text-brand-blue dark:text-brand-sky">
                        {formatCurrency(admin.capitalBOB, "BOB")}
                      </div>
                      {admin.capitalUSD > 0 && (
                        <div className="font-medium text-muted-foreground">
                          {formatCurrency(admin.capitalUSD, "USD")}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="text-muted-foreground">Morosidad y cartera</div>
                      <div className="mt-0.5">
                        <Badge
                          variant={
                            admin.delinquencyRate >= 20
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {admin.delinquencyRate >= 20 ? "⚠ " : ""}
                          {formatPercent(admin.delinquencyRate)}
                        </Badge>
                      </div>
                      <div className="mt-1 text-muted-foreground">
                        {admin.clientsCount} cli · {admin.activeLoans} prést.
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Link href={`/inspector/${admin.id}`} className="w-full">
                      <Button className="h-10 w-full justify-center gap-2 bg-brand-blue text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                        <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Ver Reportes</span>
                      </Button>
                    </Link>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        className="h-9 w-full justify-center gap-1.5 text-xs font-medium"
                        onClick={() => setModal({ type: "edit", admin })}
                      >
                        <Pencil className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Editar</span>
                      </Button>
                      <Button
                        variant="outline"
                        className="h-9 w-full justify-center gap-1.5 text-xs font-medium"
                        onClick={() => setModal({ type: "password", admin })}
                      >
                        <KeyRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Clave</span>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Vista Escritorio (Tabla limpia con anchos controlados) */}
            <div className="hidden md:block">
              <Table className="w-full table-fixed">
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[22%] px-2.5 text-xs">
                      Administrador
                    </TableHead>
                    <TableHead className="w-[22%] px-2.5 text-xs">
                      Negocio
                    </TableHead>
                    <TableHead className="w-[15%] px-2.5 text-xs">
                      Estado
                    </TableHead>
                    <TableHead className="w-[14%] px-2.5 text-xs">
                      Capital
                    </TableHead>
                    <TableHead className="w-[9%] px-2.5 text-xs">
                      Mora
                    </TableHead>
                    <TableHead className="w-[196px] px-2.5 text-right text-xs">
                      Acciones
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell className="min-w-0 px-2.5 py-3 align-middle whitespace-normal">
                        <div className="line-clamp-2 break-words text-sm font-semibold leading-snug">
                          {admin.name}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          @{admin.username}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          Alta: {formatDateBO(admin.createdAt)}
                        </div>
                      </TableCell>

                      <TableCell className="min-w-0 px-2.5 py-3 align-middle whitespace-normal">
                        <div className="line-clamp-2 break-words text-sm font-medium leading-snug">
                          {admin.businessName}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {admin.clientsCount} cli · {admin.activeLoans} prést.
                        </div>
                        <div className="truncate text-[11px] text-muted-foreground">
                          {formatDateTimeBO(admin.lastActivity)}
                        </div>
                      </TableCell>

                      <TableCell className="px-2.5 py-3 align-middle">
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={admin.isActive}
                            onCheckedChange={() =>
                              setModal({ type: "toggle", admin })
                            }
                            aria-label={`Cambiar estado de ${admin.name}`}
                          />
                          <Badge
                            variant={
                              admin.isActive ? "secondary" : "destructive"
                            }
                            className={
                              admin.isActive
                                ? "bg-brand-lime/50 px-2 py-0.5 text-[11px] font-semibold text-slate-900 dark:bg-brand-lime/20 dark:text-brand-lime"
                                : "px-2 py-0.5 text-[11px] font-semibold"
                            }
                          >
                            {admin.isActive ? "Activo" : "Inactivo"}
                          </Badge>
                        </div>
                      </TableCell>

                      <TableCell className="px-2.5 py-3 align-middle tabular-nums">
                        <div className="text-sm font-bold text-brand-blue dark:text-brand-sky">
                          {formatCurrency(admin.capitalBOB, "BOB")}
                        </div>
                        {admin.capitalUSD > 0 && (
                          <div className="text-xs font-medium text-muted-foreground">
                            {formatCurrency(admin.capitalUSD, "USD")}
                          </div>
                        )}
                      </TableCell>

                      <TableCell className="px-2.5 py-3 align-middle tabular-nums">
                        <Badge
                          variant={
                            admin.delinquencyRate >= 20
                              ? "destructive"
                              : "secondary"
                          }
                          className="px-2 py-0.5 text-xs font-semibold"
                        >
                          {admin.delinquencyRate >= 20 ? "⚠ " : ""}
                          {formatPercent(admin.delinquencyRate)}
                        </Badge>
                      </TableCell>

                      <TableCell className="px-2.5 py-3 text-right align-middle">
                        <div className="ml-auto flex w-[180px] flex-col gap-1.5">
                          <Link
                            href={`/inspector/${admin.id}`}
                            className="w-full"
                          >
                            <Button className="h-9 w-full justify-center gap-1.5 bg-brand-blue text-xs font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                              <Eye
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Ver Reportes</span>
                            </Button>
                          </Link>
                          <div className="grid grid-cols-2 gap-1.5">
                            <Button
                              variant="outline"
                              className="h-8 w-full justify-center gap-1 px-2 text-xs font-medium"
                              onClick={() => setModal({ type: "edit", admin })}
                            >
                              <Pencil
                                className="h-3 w-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Editar</span>
                            </Button>
                            <Button
                              variant="outline"
                              className="h-8 w-full justify-center gap-1 px-2 text-xs font-medium"
                              onClick={() =>
                                setModal({ type: "password", admin })
                              }
                            >
                              <KeyRound
                                className="h-3 w-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span>Clave</span>
                            </Button>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      <AdminDialogs
        modal={modal}
        onClose={() => setModal({ type: "none" })}
      />
    </GlobalShell>
  );
}
