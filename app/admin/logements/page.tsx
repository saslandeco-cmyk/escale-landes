import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { listAllPropertiesForAdmin } from "@/lib/properties";
import ConfirmSubmitButton from "@/components/ConfirmSubmitButton";
import { adminToggleSuspendProperty, adminDeleteProperty } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminPropertiesPage() {
  await requireAdmin();
  const properties = await listAllPropertiesForAdmin();

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">ADMINISTRATION</span><h1>Tous les <em>logements.</em></h1><p>{properties.length} logement{properties.length > 1 ? "s" : ""} sur la plateforme.</p></div>

    <nav className="admin-nav">
      <Link href="/admin">Vue d&apos;ensemble</Link>
      <Link href="/admin/utilisateurs">Utilisateurs</Link>
      <Link href="/admin/reservations">Réservations</Link>
    </nav>

    <div className="dashboard-section-head"><h2>{properties.length} logement{properties.length > 1 ? "s" : ""}</h2><Link href="/admin/logements/nouveau" className="dark-button">Ajouter un logement</Link></div>

    <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Logement</th><th>Hôte</th><th>Ville</th><th>Prix / nuit</th><th>Statut</th><th></th></tr></thead><tbody>
      {properties.map((property) => (
        <tr key={property.id}>
          <td>{property.name}</td>
          <td>{property.host.name}</td>
          <td>{property.location}</td>
          <td>{property.price} €</td>
          <td><span className={`status-badge ${property.suspended ? "status-suspended" : "status-active"}`}>{property.suspended ? "Suspendu" : "Actif"}</span></td>
          <td>
            <div className="dashboard-actions">
              <Link href={`/admin/logements/${property.id}/modifier`} className="text-link">Modifier</Link>
              <Link href={`/logement/${property.slug}`} className="text-link">Voir</Link>
              <form action={adminToggleSuspendProperty.bind(null, property.id, !property.suspended)}>
                <button type="submit" className="text-link">{property.suspended ? "Réactiver" : "Suspendre"}</button>
              </form>
              <form action={adminDeleteProperty.bind(null, property.id)}>
                <ConfirmSubmitButton className="text-link" confirmMessage={`Supprimer définitivement "${property.name}" et toutes ses réservations ?`}>Supprimer</ConfirmSubmitButton>
              </form>
            </div>
          </td>
        </tr>
      ))}
    </tbody></table></div>
  </div></main>;
}
