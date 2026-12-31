"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  Check,
  Expand,
  ExternalLink,
  MapPin,
  Phone,
  Search,
  Share2,
  Shield,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/format";
import type { ClientItem, LoanItem } from "@/lib/mock-data";
import {
  CLIENT_STATUS_CONFIG,
  GUARANTEE_STATUS_LABEL,
  GUARANTEE_TYPE_LABEL,
  LOAN_STATUS_LABEL,
} from "@/lib/status-styles";
import { cn } from "@/lib/utils";

const PortfolioLeafletMap = dynamic(
  () =>
    import("@/components/portfolio-leaflet-map").then(
      (mod) => mod.PortfolioLeafletMap
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 w-full items-center justify-center rounded-xl border border-border bg-muted/40 text-sm text-muted-foreground">
        Cargando mapa de Cochabamba...
      </div>
    ),
  }
);

interface PreviewPhoto {
  url: string;
  title: string;
  subtitle?: string;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");
}

const CLIENT_FILTER_LABELS: Record<"ALL" | ClientItem["status"], string> = {
  ALL: "Todos",
  CURRENT: "Al día",
  DELINQUENT: "En mora",
  NO_LOAN: "Sin préstamo",
};

function buildGoogleMapsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

export function ClientsInspectorView({
  clients,
  loans,
}: {
  clients: ClientItem[];
  loans: LoanItem[];
}) {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<
    "ALL" | ClientItem["status"]
  >("ALL");
  const [selectedId, setSelectedId] = React.useState(clients[0]?.id ?? "");
  const [previewPhoto, setPreviewPhoto] = React.useState<PreviewPhoto | null>(
    null
  );
  const [copiedClientId, setCopiedClientId] = React.useState<string | null>(
    null
  );

  const handleShareLocation = React.useCallback(async (client: ClientItem) => {
    const mapsUrl = buildGoogleMapsUrl(client.lat, client.lng);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(mapsUrl);
        setCopiedClientId(client.id);
        window.setTimeout(() => {
          setCopiedClientId((prev) => (prev === client.id ? null : prev));
        }, 2500);
      }
    } catch {
      // Si el portapapeles está restringido, continuamos con Web Share API si existe
    }

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: `Ubicación de ${client.name}`,
          text: `${client.name} — ${client.address}, ${client.city}`,
          url: mapsUrl,
        });
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }
  }, []);

  const filtered = React.useMemo(() => {
    const q = search.toLowerCase();
    return clients.filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(q) ||
        c.idNumber.toLowerCase().includes(q) ||
        (c.nit ?? "").toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "ALL" || c.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [clients, search, statusFilter]);

  const selectedClient =
    clients.find((c) => c.id === selectedId) ?? filtered[0] ?? clients[0];
  const clientLoans = loans.filter((l) => l.clientId === selectedClient?.id);

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Directorio */}
        <Card className="lg:col-span-5">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              Directorio de Clientes ({filtered.length})
            </CardTitle>
            <div className="flex flex-col gap-2 pt-2 sm:flex-row">
              <div className="relative flex-1 min-w-0">
                <Search className="absolute top-3 left-3 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                <Input
                  name="client-directory-search"
                  autoComplete="off"
                  placeholder="Nombre, CI, NIT o teléfono…"
                  aria-label="Buscar cliente por nombre, CI, NIT o teléfono"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="h-11 pl-9 text-base"
                />
              </div>
              <Select
                value={statusFilter}
                onValueChange={(v) =>
                  v && setStatusFilter(v as "ALL" | ClientItem["status"])
                }
              >
                <SelectTrigger className="w-full text-sm data-[size=default]:h-11 sm:w-40">
                  <SelectValue placeholder="Estado">
                    {CLIENT_FILTER_LABELS[statusFilter]}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">Todos</SelectItem>
                  <SelectItem value="CURRENT">Al día</SelectItem>
                  <SelectItem value="DELINQUENT">En mora</SelectItem>
                  <SelectItem value="NO_LOAN">Sin préstamo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {filtered.map((client) => {
              const isSelected = selectedClient?.id === client.id;
              const statusCfg = CLIENT_STATUS_CONFIG[client.status];
              return (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => setSelectedId(client.id)}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-xl border p-3 text-left transition-colors",
                    isSelected
                      ? "border-brand-blue bg-secondary/70 dark:border-brand-sky"
                      : "border-border hover:bg-muted/50"
                  )}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative shrink-0">
                      <Avatar className="h-9 w-9">
                        {client.photoUrl && (
                          <AvatarImage src={client.photoUrl} alt={client.name} />
                        )}
                        <AvatarFallback className="bg-brand-blue/15 text-xs font-semibold text-brand-blue dark:bg-brand-sky/20 dark:text-brand-sky">
                          {getInitials(client.name)}
                        </AvatarFallback>
                      </Avatar>
                      <span
                        className={cn(
                          "absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-card",
                          statusCfg.dotClass
                        )}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">
                        {client.name}
                      </div>
                      <div className="truncate text-xs text-muted-foreground">
                        CI: {client.idNumber}
                        {client.nit && ` · NIT: ${client.nit}`} · {client.phone}
                      </div>
                    </div>
                  </div>
                  <Badge variant={statusCfg.badgeVariant}>
                    {statusCfg.label}
                  </Badge>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Mapa Real Leaflet + Perfil 360 */}
        <div className="space-y-6 lg:col-span-7">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base">
                    Mapa de Cartera — Cochabamba
                  </CardTitle>
                  <CardDescription>
                    Haz clic en cualquier marcador para inspeccionar al cliente.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    Al día
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-destructive" />
                    En mora
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                    Sin préstamo
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <PortfolioLeafletMap
                clients={filtered.length > 0 ? filtered : clients}
                selectedClientId={selectedClient?.id}
                onSelectClient={setSelectedId}
                heightClassName="h-60 sm:h-72"
              />
              {selectedClient && (
                <div className="space-y-2">
                  <div className="text-xs text-muted-foreground">
                    Ubicación seleccionada:{" "}
                    <strong className="text-foreground">
                      {selectedClient.name}
                    </strong>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={buildGoogleMapsUrl(
                        selectedClient.lat,
                        selectedClient.lng
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <Button className="h-10 w-full justify-center gap-2 bg-brand-blue text-sm font-semibold text-white hover:bg-brand-blue/90 dark:bg-brand-sky dark:text-slate-950">
                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Abrir en Maps</span>
                      </Button>
                    </a>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => handleShareLocation(selectedClient)}
                      className="h-10 w-full justify-center gap-2 text-sm font-semibold"
                    >
                      {copiedClientId === selectedClient.id ? (
                        <>
                          <Check className="h-4 w-4 shrink-0 text-emerald-600 dark:text-brand-lime" aria-hidden="true" />
                          <span>Enlace copiado</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Compartir ubicación</span>
                        </>
                      )}
                    </Button>
                  </div>
                  <span className="sr-only" aria-live="polite">
                    {copiedClientId === selectedClient.id
                      ? "Enlace de ubicación copiado al portapapeles"
                      : ""}
                  </span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Perfil 360° del Cliente */}
          {selectedClient && (
            <Card>
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {selectedClient.photoUrl ? (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewPhoto({
                            url: selectedClient.photoUrl!,
                            title: selectedClient.name,
                            subtitle: `CI: ${selectedClient.idNumber} · ${selectedClient.phone}`,
                          })
                        }
                        aria-label={`Ampliar foto de perfil de ${selectedClient.name}`}
                        title="Clic para ampliar foto de perfil"
                        className="group relative rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
                      >
                        <Avatar className="h-14 w-14">
                          <AvatarImage
                            src={selectedClient.photoUrl}
                            alt={selectedClient.name}
                          />
                          <AvatarFallback className="bg-brand-blue text-white dark:bg-brand-sky dark:text-slate-950">
                            {getInitials(selectedClient.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                          <Expand className="h-4 w-4 text-white" />
                        </span>
                      </button>
                    ) : (
                      <Avatar className="h-14 w-14">
                        <AvatarFallback className="bg-brand-blue text-white dark:bg-brand-sky dark:text-slate-950">
                          {getInitials(selectedClient.name)}
                        </AvatarFallback>
                      </Avatar>
                    )}

                    <div>
                      <CardTitle>{selectedClient.name}</CardTitle>
                      <CardDescription className="flex flex-wrap items-center gap-3 pt-1">
                        <span>CI: {selectedClient.idNumber}</span>
                        {selectedClient.nit && (
                          <span>NIT: {selectedClient.nit}</span>
                        )}
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {selectedClient.phone}
                        </span>
                      </CardDescription>
                    </div>
                  </div>
                  <Badge
                    variant={
                      CLIENT_STATUS_CONFIG[selectedClient.status].badgeVariant
                    }
                  >
                    {CLIENT_STATUS_CONFIG[selectedClient.status].label}
                  </Badge>
                </div>
                <p className="pt-2 text-xs text-muted-foreground">
                  Dirección: {selectedClient.address} ({selectedClient.city})
                </p>
              </CardHeader>

              <CardContent>
                <Tabs defaultValue="loans">
                  <TabsList className="grid h-11 w-full grid-cols-3 sm:h-12">
                    <TabsTrigger value="loans" className="px-1.5 text-xs font-semibold sm:px-3 sm:text-sm">
                      Créditos ({clientLoans.length})
                    </TabsTrigger>
                    <TabsTrigger value="guarantees" className="px-1.5 text-xs font-semibold sm:px-3 sm:text-sm">
                      Garantías ({selectedClient.guarantees.length})
                    </TabsTrigger>
                    <TabsTrigger value="location" className="px-1.5 text-xs font-semibold sm:px-3 sm:text-sm">
                      Ubicación
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="loans" className="space-y-3 pt-3">
                    {clientLoans.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        Este cliente no tiene créditos registrados.
                      </p>
                    ) : (
                      clientLoans.map((loan) => (
                        <div
                          key={loan.id}
                          className="flex items-center justify-between rounded-lg border border-border p-3 text-sm"
                        >
                          <div>
                            <div className="font-mono font-semibold">
                              {loan.code}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Capital:{" "}
                              {formatCurrency(loan.principal, loan.currency)} ·{" "}
                              {loan.installments.length} cuotas
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={
                                loan.status === "overdue"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {LOAN_STATUS_LABEL[loan.status]}
                            </Badge>
                            <div className="mt-1 text-xs font-semibold">
                              Saldo:{" "}
                              {formatCurrency(
                                loan.pendingBalance,
                                loan.currency
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </TabsContent>

                  <TabsContent value="guarantees" className="space-y-3 pt-3">
                    {selectedClient.guarantees.length === 0 ? (
                      <p className="text-sm text-muted-foreground">
                        Sin garantías registradas.
                      </p>
                    ) : (
                      selectedClient.guarantees.map((g) => (
                        <div
                          key={g.id}
                          className="flex flex-col justify-between gap-3 rounded-lg border border-border p-3 text-sm sm:flex-row sm:items-center"
                        >
                          <div className="flex items-start gap-3">
                            {g.photoUrl && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPreviewPhoto({
                                    url: g.photoUrl!,
                                    title: g.title,
                                    subtitle: `${GUARANTEE_TYPE_LABEL[g.type]} · Valor estimado: ${formatCurrency(g.estimatedValue, g.currency)}`,
                                  })
                                }
                                aria-label={`Ampliar foto de garantía: ${g.title}`}
                                title="Clic para ver foto en grande"
                                className="group relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={g.photoUrl}
                                  alt={g.title}
                                  width={80}
                                  height={64}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                                />
                                <span className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100">
                                  <Expand className="h-4 w-4 text-white" />
                                </span>
                              </button>
                            )}
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <Shield className="h-4 w-4 text-brand-blue dark:text-brand-sky" />
                                <span className="font-semibold">{g.title}</span>
                                <Badge variant="outline">
                                  {GUARANTEE_TYPE_LABEL[g.type]}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {g.description}
                              </p>
                            </div>
                          </div>
                          <div className="text-left sm:text-right">
                            <Badge variant="secondary">
                              {GUARANTEE_STATUS_LABEL[g.status]}
                            </Badge>
                            <div className="mt-1 text-xs font-bold">
                              {formatCurrency(g.estimatedValue, g.currency)}
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </TabsContent>

                  <TabsContent value="location" className="pt-3">
                    <div className="rounded-lg border border-border bg-muted/40 p-4 text-sm">
                      <div className="flex items-center gap-2 font-medium">
                        <MapPin className="h-4 w-4 text-brand-blue dark:text-brand-sky" />
                        Coordenadas en Cochabamba
                      </div>
                      <p className="mt-1 font-mono text-xs text-muted-foreground">
                        Latitud: {selectedClient.lat} · Longitud:{" "}
                        {selectedClient.lng}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {selectedClient.address}, {selectedClient.city}
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Visor de imagen ampliada (Foto de perfil o Garantía) */}
      <Dialog
        open={previewPhoto !== null}
        onOpenChange={(open) => !open && setPreviewPhoto(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{previewPhoto?.title}</DialogTitle>
            {previewPhoto?.subtitle && (
              <DialogDescription>{previewPhoto.subtitle}</DialogDescription>
            )}
          </DialogHeader>
          {previewPhoto && (
            <div className="overflow-hidden rounded-xl border border-border bg-muted/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewPhoto.url}
                alt={previewPhoto.title}
                width={800}
                height={600}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
