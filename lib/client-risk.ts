import {
  ADMIN_TENANTS,
  ALL_NETWORK_CLIENTS,
  type AdminTenant,
  type ClientItem,
} from "./mock-data";

export type RiskLevel = "NONE" | "LOW" | "MEDIUM" | "HIGH";

export interface CrossTenantMatch {
  client: ClientItem;
  admin: AdminTenant;
}

export interface GlobalRiskAssessment {
  query: string;
  matches: CrossTenantMatch[];
  riskLevel: RiskLevel;
  summaryMessage: string;
}

function normalizeToken(value: string): string {
  return value.toLowerCase().replace(/[\s\-+()]/g, "");
}

/**
 * Busca un cliente en toda la red multi-tenant por CI, NIT, teléfono o nombre
 * para medir riesgo crediticio antes de otorgar un nuevo préstamo.
 */
export function assessGlobalClientRisk(rawQuery: string): GlobalRiskAssessment {
  const query = rawQuery.trim();
  const normalized = normalizeToken(query);

  if (!normalized) {
    return {
      query: "",
      matches: [],
      riskLevel: "NONE",
      summaryMessage: "Ingresa un Carnet (CI), NIT o número de celular para consultar.",
    };
  }

  const adminMap = new Map(ADMIN_TENANTS.map((a) => [a.id, a]));

  const matches: CrossTenantMatch[] = ALL_NETWORK_CLIENTS.filter((c) => {
    const ci = normalizeToken(c.idNumber);
    const nit = normalizeToken(c.nit ?? "");
    const phone = normalizeToken(c.phone);
    const name = c.name.toLowerCase();
    return (
      ci.includes(normalized) ||
      nit.includes(normalized) ||
      phone.includes(normalized) ||
      name.includes(query.toLowerCase())
    );
  })
    .map((client) => {
      const admin = adminMap.get(client.adminId);
      return admin ? { client, admin } : null;
    })
    .filter((m): m is CrossTenantMatch => m !== null);

  if (matches.length === 0) {
    return {
      query,
      matches: [],
      riskLevel: "NONE",
      summaryMessage:
        "Sin coincidencias en la red. No registra créditos activos ni mora con otros prestamistas.",
    };
  }

  const hasDelinquency = matches.some((m) => m.client.status === "DELINQUENT");
  const activeCount = matches.filter((m) => m.client.activeLoansCount > 0).length;

  if (hasDelinquency) {
    return {
      query,
      matches,
      riskLevel: "HIGH",
      summaryMessage: `Riesgo Alto: presenta mora activa en ${
        matches.filter((m) => m.client.status === "DELINQUENT").length
      } prestamista(s) de la red.`,
    };
  }

  if (activeCount > 1) {
    return {
      query,
      matches,
      riskLevel: "MEDIUM",
      summaryMessage: `Riesgo Moderado: tiene créditos vigentes simultáneos con ${activeCount} prestamistas.`,
    };
  }

  return {
    query,
    matches,
    riskLevel: "LOW",
    summaryMessage: `Registrado en ${matches.length} prestamista(s), sin mora reportada actualmente.`,
  };
}
