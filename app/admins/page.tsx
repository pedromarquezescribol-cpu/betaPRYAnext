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
              className="h-12 bg-brand-blue px-5 text-base font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950"
            >
              <Plus className="mr-2 h-5 w-5" />
              Crear Nuevo Admin
            </Button>
          }
        />

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <CardTitle className="text-lg">
                  Lista de Negocios ({filtered.length})
                </CardTitle>
                <CardDescription className="text-sm">
                  Presiona <strong>Ver Reportes</strong> para entrar a revisar
                  los datos de un negocio sin modificar nada.
                </CardDescription>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative w-full sm:w-72">
                  <Search className="absolute top-3 left-3.5 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <Input
                    name="admin-search"
                    autoComplete="off"
                    placeholder="Buscar por nombre o negocio…"
                    aria-label="Buscar administrador por nombre o negocio"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="h-11 pl-10 text-base"
                  />
                </div>
                <Select
                  value={statusFilter}
                  onValueChange={(v) =>
                    v && setStatusFilter(v as "all" | "active" | "inactive")
                  }
                >
                  <SelectTrigger className="h-11 w-full text-base sm:w-44">
                    <SelectValue placeholder="Estado" />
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
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-sm">Administrador</TableHead>
                  <TableHead className="text-sm">Negocio</TableHead>
                  <TableHead className="text-sm">Estado de Acceso</TableHead>
                  <TableHead className="text-sm">Capital en Calle</TableHead>
                  <TableHead className="text-sm">Morosidad</TableHead>
                  <TableHead className="text-right text-sm">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((admin) => (
                  <TableRow key={admin.id}>
                    <TableCell className="py-4">
                      <div className="text-base font-bold">{admin.name}</div>
                      <div className="text-sm text-muted-foreground">
                        Usuario: @{admin.username}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Creado: {formatDateBO(admin.createdAt)}
                      </div>
                    </TableCell>

                    <TableCell className="py-4">
                      <div className="text-base font-medium">
                        {admin.businessName}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {admin.clientsCount} clientes · {admin.activeLoans}{" "}
                        préstamos
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Último uso: {formatDateTimeBO(admin.lastActivity)}
                      </div>
                    </TableCell>

                    <TableCell className="py-4">
                      <div className="flex items-center gap-3">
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
                              ? "bg-brand-lime/50 px-2.5 py-1 text-xs font-semibold text-slate-900 dark:bg-brand-lime/20 dark:text-brand-lime"
                              : "px-2.5 py-1 text-xs font-semibold"
                          }
                        >
                          {admin.isActive ? "✓ Activo" : "✕ Desactivado"}
                        </Badge>
                      </div>
                    </TableCell>

                    <TableCell className="py-4 tabular-nums">
                      <div className="text-base font-bold text-brand-blue dark:text-brand-sky">
                        {formatCurrency(admin.capitalBOB, "BOB")}
                      </div>
                      {admin.capitalUSD > 0 && (
                        <div className="text-sm font-medium text-muted-foreground">
                          {formatCurrency(admin.capitalUSD, "USD")}
                        </div>
                      )}
                    </TableCell>

                    <TableCell className="py-4 tabular-nums">
                      <Badge
                        variant={
                          admin.delinquencyRate >= 20
                            ? "destructive"
                            : "secondary"
                        }
                        className="px-2.5 py-1 text-sm font-semibold"
                      >
                        {admin.delinquencyRate >= 20 ? "⚠ " : ""}
                        {formatPercent(admin.delinquencyRate)}
                      </Badge>
                    </TableCell>

                    <TableCell className="py-4 text-right">
                      <div className="flex flex-wrap items-center justify-end gap-2">
                        <Link href={`/inspector/${admin.id}`}>
                          <Button className="h-10 gap-2 bg-brand-blue px-3.5 text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                            <Eye className="h-4 w-4" />
                            Ver Reportes
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          className="h-10 gap-1.5 px-3 text-sm"
                          onClick={() => setModal({ type: "edit", admin })}
                        >
                          <Pencil className="h-4 w-4" />
                          Editar
                        </Button>
                        <Button
                          variant="outline"
                          className="h-10 gap-1.5 px-3 text-sm"
                          onClick={() => setModal({ type: "password", admin })}
                        >
                          <KeyRound className="h-4 w-4" />
                          Contraseña
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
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
