import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { listBookingsForUser } from "@/lib/bookings";
import { cancelBooking } from "./actions";

const STATUS_LABELS: Record<string, string> = { PENDING: "En attente", CONFIRMED: "Confirmée", CANCELLED: "Annulée" };

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await getSession();
  if (!session) redirect("/connexion?next=/compte");
  if (session.role === "HOST") redirect("/hote");

  const bookings = await listBookingsForUser(session.id);

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">MON COMPTE</span><h1>Bonjour <em>{session.name}.</em></h1><p>Retrouvez ici l&apos;historique de vos demandes de réservation.</p></div>
    {bookings.length ? (
      <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Logement</th><th>Dates</th><th>Montant</th><th>Statut</th><th></th></tr></thead><tbody>
        {bookings.map((booking) => (
          <tr key={booking.id}>
            <td>{booking.property.name}</td>
            <td>{booking.checkIn.toLocaleDateString("fr-FR")} → {booking.checkOut.toLocaleDateString("fr-FR")}</td>
            <td>{booking.totalPrice} €</td>
            <td><span className={`status-badge status-${booking.status.toLowerCase()}`}>{STATUS_LABELS[booking.status]}</span></td>
            <td>{booking.status === "PENDING" && <form action={cancelBooking.bind(null, booking.id)}><button type="submit" className="text-link">Annuler</button></form>}</td>
          </tr>
        ))}
      </tbody></table></div>
    ) : <div className="empty-state"><h2>Aucune réservation pour le moment</h2><p>Parcourez les logements pour réserver votre prochain séjour.</p></div>}
  </div></main>;
}
