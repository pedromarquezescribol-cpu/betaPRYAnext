"use client";

import * as React from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { formatCurrency } from "@/lib/format";
import type { ClientItem } from "@/lib/mock-data";
import { CLIENT_STATUS_CONFIG } from "@/lib/status-styles";

const COCHABAMBA_CENTER: [number, number] = [-17.3935, -66.157];

function createStatusIcon(status: ClientItem["status"], isSelected: boolean) {
  const color = CLIENT_STATUS_CONFIG[status].colorHex;
  const size = isSelected ? 22 : 16;
  const ring = isSelected ? "3px solid #2368A3" : "2px solid #ffffff";

  return L.divIcon({
    className: "prestamosya-map-pin",
    html: `<span style="display:block;width:${size}px;height:${size}px;border-radius:9999px;background:${color};border:${ring};box-shadow:0 2px 6px rgba(0,0,0,0.35);"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function buildPopupHtml(client: ClientItem): string {
  const statusInfo = CLIENT_STATUS_CONFIG[client.status];
  const debtParts: string[] = [];
  if (client.totalDebtBOB > 0) {
    debtParts.push(formatCurrency(client.totalDebtBOB, "BOB"));
  }
  if (client.totalDebtUSD > 0) {
    debtParts.push(formatCurrency(client.totalDebtUSD, "USD"));
  }

  return `
    <div style="min-width:170px;font-size:12px;line-height:1.4;">
      <div style="font-weight:700;color:#0f172a;">${client.name}</div>
      <div style="color:#475569;">CI: ${client.idNumber}</div>
      <div style="color:#475569;">${client.address}</div>
      <div style="margin-top:4px;font-weight:600;color:${statusInfo.colorHex};">${statusInfo.label}</div>
      ${debtParts.length > 0 ? `<div style="color:#1e293b;">Saldo: ${debtParts.join(" · ")}</div>` : ""}
    </div>
  `;
}

export interface PortfolioLeafletMapProps {
  clients: ClientItem[];
  selectedClientId?: string;
  onSelectClient?: (clientId: string) => void;
  heightClassName?: string;
}

export function PortfolioLeafletMap({
  clients,
  selectedClientId,
  onSelectClient,
  heightClassName = "h-72",
}: PortfolioLeafletMapProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<L.Map | null>(null);
  const markersLayerRef = React.useRef<L.LayerGroup | null>(null);
  const onSelectRef = React.useRef(onSelectClient);
  React.useEffect(() => {
    onSelectRef.current = onSelectClient;
  }, [onSelectClient]);

  // Inicialización segura para React 19 Strict Mode (limpieza explícita con map.remove)
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = L.map(container, {
      center: COCHABAMBA_CENTER,
      zoom: 13,
      scrollWheelZoom: true,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    const markersLayer = L.layerGroup().addTo(map);
    mapRef.current = map;
    markersLayerRef.current = markersLayer;

    return () => {
      markersLayer.clearLayers();
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Actualización reactiva de marcadores y centrado en el cliente seleccionado
  React.useEffect(() => {
    const map = mapRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    const selected =
      clients.find((c) => c.id === selectedClientId) ?? clients[0];

    clients.forEach((client) => {
      const isSelected = client.id === selected?.id;
      const marker = L.marker([client.lat, client.lng], {
        icon: createStatusIcon(client.status, isSelected),
      });

      marker.bindPopup(buildPopupHtml(client));
      marker.on("click", () => onSelectRef.current?.(client.id));
      marker.addTo(markersLayer);
    });

    if (selected) {
      map.flyTo([selected.lat, selected.lng], 14, { duration: 0.5 });
    }
  }, [clients, selectedClientId]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-border ${heightClassName}`}
    >
      <div ref={containerRef} className="z-0 h-full w-full" />
    </div>
  );
}
