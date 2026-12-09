import { notFound, redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getPropertyById } from "@/lib/properties";
import PropertyForm from "@/components/PropertyForm";
import { updateProperty } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect(`/connexion?next=/hote/logements/${id}/modifier`);
  if (session.role !== "HOST") redirect("/compte");

  const property = await getPropertyById(id);
  if (!property || property.hostId !== session.id) notFound();

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">MODIFIER LE LOGEMENT</span><h1>{property.name}</h1><p>Mettez à jour les informations de votre logement.</p></div>
    <PropertyForm action={updateProperty} property={property} />
  </div></main>;
}
