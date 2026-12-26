import { notFound } from "next/navigation";
import { InspectorShell } from "@/components/inspector-shell";
import { PageHeader } from "@/components/page-header";
import { LoansInspectorView } from "@/components/inspector/loans-view";
import { getAdminById, getInspectorData } from "@/lib/mock-data";

export default async function InspectorLoansPage({
  params,
}: PageProps<"/inspector/[adminId]/loans">) {
  const { adminId } = await params;
  const admin = getAdminById(adminId);
  if (!admin) notFound();

  const { loans } = getInspectorData(admin);

  return (
    <InspectorShell admin={admin}>
      <div className="space-y-6">
        <PageHeader
          title="Préstamos, Cronogramas y Auditoría de Pagos"
          description="Detalle de créditos, cronograma de cuotas e historial de pagos anulados en solo lectura."
        />

        <LoansInspectorView loans={loans} />
      </div>
    </InspectorShell>
  );
}
