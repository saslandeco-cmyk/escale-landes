import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
import { getSession } from "@/lib/auth";
import { getPropertyById } from "@/lib/properties";
import { prisma } from "@/lib/db";
import PropertyForm from "@/components/PropertyForm";
import IcalSyncPanel from "@/components/IcalSyncPanel";
import { updateProperty } from "../../../actions";
import { updateIcalImportUrls, syncIcalNow } from "../../../ical-actions";

export const dynamic = "force-dynamic";

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect(`/connexion?next=/hote/logements/${id}/modifier`);
  if (session.role !== "HOST") redirect("/compte");

  const property = await getPropertyById(id);
  if (!property || property.hostId !== session.id) notFound();

  const [rawProperty, externalBlockCount, hdrs] = await Promise.all([
    prisma.property.findUnique({ where: { id }, select: { icalImportUrls: true } }),
    prisma.externalBlock.count({ where: { propertyId: id } }),
    headers(),
  ]);

  const host = hdrs.get("host");
  const protocol = hdrs.get("x-forwarded-proto") ?? (process.env.NODE_ENV === "development" ? "http" : "https");
  const exportUrl = `${protocol}://${host}/api/ical/${id}`;
  const importUrls: string[] = JSON.parse(rawProperty?.icalImportUrls || "[]");

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">MODIFIER LE LOGEMENT</span><h1>{property.name}</h1><p>Mettez à jour les informations de votre logement.</p></div>
    <PropertyForm action={updateProperty} property={property} />
    <IcalSyncPanel
      exportUrl={exportUrl}
      importUrls={importUrls}
      externalBlockCount={externalBlockCount}
      updateAction={updateIcalImportUrls.bind(null, id)}
      syncAction={syncIcalNow.bind(null, id)}
    />
  </div></main>;
}
