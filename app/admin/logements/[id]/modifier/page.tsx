import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin";
import { getPropertyById } from "@/lib/properties";
import PropertyForm from "@/components/PropertyForm";
import { adminUpdateProperty } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function AdminEditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const property = await getPropertyById(id);
  if (!property) notFound();

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">ADMINISTRATION</span><h1>{property.name}</h1><p>Modifier ce logement.</p></div>
    <PropertyForm action={adminUpdateProperty} property={property} />
  </div></main>;
}
