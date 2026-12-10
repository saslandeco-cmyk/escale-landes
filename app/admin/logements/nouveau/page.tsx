import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import PropertyForm from "@/components/PropertyForm";
import { adminCreateProperty } from "../../actions";

export const dynamic = "force-dynamic";

export default async function AdminNewPropertyPage() {
  await requireAdmin();
  const hosts = await prisma.user.findMany({ where: { role: "HOST" }, orderBy: { name: "asc" } });

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">ADMINISTRATION</span><h1>Nouveau <em>logement.</em></h1><p>Créez un logement au nom d&apos;un hôte existant.</p></div>
    <PropertyForm action={adminCreateProperty} hostOptions={hosts.map((h) => ({ id: h.id, name: h.name, email: h.email }))} />
  </div></main>;
}
