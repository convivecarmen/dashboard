import { PageHeader } from "@/components/ui/PageHeader";
import { AdministracionView } from "@/components/pages/AdministracionView";
import { USUARIOS } from "@/lib/mock-data";
import { requireRole } from "@/lib/auth-server";

export default async function AdministracionPage() {
  await requireRole(["coordinador"]);
  return (
    <div>
      <PageHeader
        title="Gestión de Usuarios y Catálogos"
        description="Administra los usuarios del sistema y los catálogos usados en los formularios."
      />
      <AdministracionView usuarios={USUARIOS} />
    </div>
  );
}
