import { notFound } from "next/navigation";
import { InspectorShell } from "@/components/inspector-shell";
import { PageHeader } from "@/components/page-header";
import { ClientsInspectorView } from "@/components/inspector/clients-view";
import { getAdminById, getInspectorData } from "@/lib/mock-data";

export default async function InspectorClientsPage({
  params,
}: PageProps<"/inspector/[adminId]/clients">) {
  const { adminId } = await params;
  const admin = getAdminById(adminId);
  if (!admin) notFound();

  const { clients, loans } = getInspectorData(admin);

  return (
    <InspectorShell admin={admin}>
      <div className="space-y-6">
        <PageHeader
          title="Clientes, Garantías y Mapa"
          description="Perfil 360° de clientes, garantías fotográficas y mapa real de Cochabamba en solo lectura."
        />

        <ClientsInspectorView clients={clients} loans={loans} />
      </div>
    </InspectorShell>
  );
}
