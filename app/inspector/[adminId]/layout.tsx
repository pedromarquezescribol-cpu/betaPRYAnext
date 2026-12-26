import { Suspense } from "react";

export default function InspectorAdminLayout({
  children,
}: LayoutProps<"/inspector/[adminId]">) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
          Cargando Inspector 360°...
        </div>
      }
    >
      {children}
    </Suspense>
  );
}
