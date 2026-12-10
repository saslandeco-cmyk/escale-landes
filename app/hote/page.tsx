import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listPropertiesByHost } from "@/lib/properties";
import { listBookingsForHost } from "@/lib/bookings";
import { updateBookingStatus } from "./actions";

const STATUS_LABELS: Record<string, string> = { PENDING: "En attente", CONFIRMED: "Confirmée", CANCELLED: "Refusée" };

export const dynamic = "force-dynamic";

export default async function HostDashboardPage() {
  const session = await getSession();
  if (!session) redirect("/connexion?next=/hote");
  if (session.role !== "HOST") redirect("/compte");

  const [properties, bookings] = await Promise.all([
    listPropertiesByHost(session.id),
    listBookingsForHost(session.id),
  ]);

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">ESPACE HÔTE</span><h1>Bonjour <em>{session.name}.</em></h1><p>Gérez vos logements et vos demandes de réservation.</p></div>

    <div className="dashboard-section-head"><h2>Mes logements</h2><Link href="/hote/logements/nouveau" className="dark-button">Ajouter un logement</Link></div>
    {properties.length ? (
      <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Logement</th><th>Ville</th><th>Prix / nuit</th><th>Statut</th><th></th></tr></thead><tbody>
        {properties.map((property) => (
          <tr key={property.id}>
            <td>{property.name}</td>
            <td>{property.location}</td>
            <td>{property.price} €</td>
            <td>{property.suspended && <span className="status-badge status-suspended">Suspendu par l&apos;administrateur</span>}</td>
            <td><Link href={`/hote/logements/${property.id}/modifier`} className="text-link">Modifier</Link> <Link href={`/logement/${property.slug}`} className="text-link">Voir</Link></td>
          </tr>
        ))}
      </tbody></table></div>
    ) : <div className="empty-state"><h2>Vous n&apos;avez pas encore de logement</h2><p>Ajoutez votre premier logement pour commencer à recevoir des demandes.</p></div>}

    <div className="dashboard-section-head"><h2>Réservations reçues</h2></div>
    {bookings.length ? (
      <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Voyageur</th><th>Logement</th><th>Dates</th><th>Montant</th><th>Statut</th><th></th></tr></thead><tbody>
        {bookings.map((booking) => (
          <tr key={booking.id}>
            <td>{booking.user.name}</td>
            <td>{booking.property.name}</td>
            <td>{booking.checkIn.toLocaleDateString("fr-FR")} → {booking.checkOut.toLocaleDateString("fr-FR")}</td>
            <td>{booking.totalPrice} €</td>
            <td><span className={`status-badge status-${booking.status.toLowerCase()}`}>{STATUS_LABELS[booking.status]}</span></td>
            <td>
              {booking.status === "PENDING" && (
                <div className="dashboard-actions">
                  <form action={updateBookingStatus.bind(null, booking.id, "CONFIRMED")}><button type="submit" className="text-link">Confirmer</button></form>
                  <form action={updateBookingStatus.bind(null, booking.id, "CANCELLED")}><button type="submit" className="text-link">Refuser</button></form>
                </div>
              )}
            </td>
          </tr>
        ))}
      </tbody></table></div>
    ) : <div className="empty-state"><h2>Aucune réservation pour le moment</h2><p>Vos futures demandes de réservation apparaîtront ici.</p></div>}
  </div></main>;
}
