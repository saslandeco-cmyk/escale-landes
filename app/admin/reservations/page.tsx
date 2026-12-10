import Link from "next/link";
import { requireAdmin, listAllBookingsForAdmin } from "@/lib/admin";
import ConfirmSubmitButton from "@/components/ConfirmSubmitButton";
import { adminUpdateBookingStatus, adminDeleteBooking } from "../actions";

const STATUS_LABELS: Record<string, string> = { PENDING: "En attente", CONFIRMED: "Confirmée", CANCELLED: "Refusée" };

export const dynamic = "force-dynamic";

export default async function AdminBookingsPage() {
  await requireAdmin();
  const bookings = await listAllBookingsForAdmin();

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">ADMINISTRATION</span><h1>Toutes les <em>réservations.</em></h1><p>{bookings.length} réservation{bookings.length > 1 ? "s" : ""} sur la plateforme.</p></div>

    <nav className="admin-nav">
      <Link href="/admin">Vue d&apos;ensemble</Link>
      <Link href="/admin/logements">Logements</Link>
      <Link href="/admin/utilisateurs">Utilisateurs</Link>
    </nav>

    <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Voyageur</th><th>Logement</th><th>Dates</th><th>Montant</th><th>Statut</th><th></th></tr></thead><tbody>
      {bookings.map((booking) => (
        <tr key={booking.id}>
          <td>{booking.user.name}</td>
          <td>{booking.property.name}</td>
          <td>{booking.checkIn.toLocaleDateString("fr-FR")} → {booking.checkOut.toLocaleDateString("fr-FR")}</td>
          <td>{booking.totalPrice} €</td>
          <td><span className={`status-badge status-${booking.status.toLowerCase()}`}>{STATUS_LABELS[booking.status]}</span></td>
          <td>
            <div className="dashboard-actions">
              {booking.status === "PENDING" && (
                <>
                  <form action={adminUpdateBookingStatus.bind(null, booking.id, "CONFIRMED")}><button type="submit" className="text-link">Confirmer</button></form>
                  <form action={adminUpdateBookingStatus.bind(null, booking.id, "CANCELLED")}><button type="submit" className="text-link">Refuser</button></form>
                </>
              )}
              <form action={adminDeleteBooking.bind(null, booking.id)}>
                <ConfirmSubmitButton className="text-link" confirmMessage="Supprimer définitivement cette réservation ?">Supprimer</ConfirmSubmitButton>
              </form>
            </div>
          </td>
        </tr>
      ))}
    </tbody></table></div>
  </div></main>;
}
