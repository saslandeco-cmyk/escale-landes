import Link from "next/link";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await requireAdmin();

  const [userCount, propertyCount, suspendedPropertyCount, bookingCount, pendingBookingCount] = await Promise.all([
    prisma.user.count(),
    prisma.property.count(),
    prisma.property.count({ where: { suspended: true } }),
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "PENDING" } }),
  ]);

  return <main className="listing-page"><div className="container">
    <div className="listing-intro"><span className="eyebrow">ADMINISTRATION</span><h1>Bonjour <em>{session.name}.</em></h1><p>Vue d&apos;ensemble de la plateforme.</p></div>

    <nav className="admin-nav">
      <Link href="/admin/logements">Logements</Link>
      <Link href="/admin/utilisateurs">Utilisateurs</Link>
      <Link href="/admin/reservations">Réservations</Link>
    </nav>

    <div className="admin-stat-grid">
      <div className="admin-stat-card"><strong>{userCount}</strong><span>Utilisateurs</span></div>
      <div className="admin-stat-card"><strong>{propertyCount}</strong><span>Logements ({suspendedPropertyCount} suspendu{suspendedPropertyCount > 1 ? "s" : ""})</span></div>
      <div className="admin-stat-card"><strong>{bookingCount}</strong><span>Réservations</span></div>
      <div className="admin-stat-card"><strong>{pendingBookingCount}</strong><span>En attente</span></div>
    </div>
  </div></main>;
}
