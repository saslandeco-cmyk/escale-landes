import Link from "next/link";
import { requireAdmin, listAllUsers } from "@/lib/admin";
import ConfirmSubmitButton from "@/components/ConfirmSubmitButton";
import { adminToggleSuspendUser, adminDeleteUser, adminChangeUserRole } from "../actions";

const ROLE_LABELS: Record<string, string> = { TRAVELER: "Voyageur", HOST: "Hôte", ADMIN: "Admin" };

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await requireAdmin();
  const users = await listAllUsers();

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">ADMINISTRATION</span><h1>Tous les <em>utilisateurs.</em></h1><p>{users.length} compte{users.length > 1 ? "s" : ""} sur la plateforme.</p></div>

    <nav className="admin-nav">
      <Link href="/admin">Vue d&apos;ensemble</Link>
      <Link href="/admin/logements">Logements</Link>
      <Link href="/admin/reservations">Réservations</Link>
    </nav>

    <div className="dashboard-table-wrap"><table className="dashboard-table"><thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Logements</th><th>Réservations</th><th>Statut</th><th></th></tr></thead><tbody>
      {users.map((user) => {
        const isSelf = user.id === session.id;
        return (
          <tr key={user.id}>
            <td>{user.name}{isSelf && " (vous)"}</td>
            <td>{user.email}</td>
            <td>{ROLE_LABELS[user.role]}</td>
            <td>{user._count.properties}</td>
            <td>{user._count.bookings}</td>
            <td><span className={`status-badge ${user.suspended ? "status-suspended" : "status-active"}`}>{user.suspended ? "Suspendu" : "Actif"}</span></td>
            <td>
              {!isSelf && user.role !== "ADMIN" && (
                <div className="dashboard-actions">
                  <form action={adminChangeUserRole.bind(null, user.id, user.role === "HOST" ? "TRAVELER" : "HOST")}>
                    <button type="submit" className="text-link">{user.role === "HOST" ? "Passer voyageur" : "Passer hôte"}</button>
                  </form>
                  <form action={adminToggleSuspendUser.bind(null, user.id, !user.suspended)}>
                    <button type="submit" className="text-link">{user.suspended ? "Réactiver" : "Suspendre"}</button>
                  </form>
                  <form action={adminDeleteUser.bind(null, user.id)}>
                    <ConfirmSubmitButton className="text-link" confirmMessage={`Supprimer définitivement le compte de ${user.name} et tout son contenu ?`}>Supprimer</ConfirmSubmitButton>
                  </form>
                </div>
              )}
            </td>
          </tr>
        );
      })}
    </tbody></table></div>
  </div></main>;
}
