import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import PropertyForm from "@/components/PropertyForm";
import { createProperty } from "../../actions";

export default async function NewPropertyPage() {
  const session = await getSession();
  if (!session) redirect("/connexion?next=/hote/logements/nouveau");
  if (session.role !== "HOST") redirect("/compte");

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">NOUVEAU LOGEMENT</span><h1>Présentez <em>votre bien.</em></h1><p>Ces informations seront visibles par les voyageurs sur la fiche du logement.</p></div>
    <PropertyForm action={createProperty} />
  </div></main>;
}
