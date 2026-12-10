import "server-only";
import { redirect } from "next/navigation";
import { getSession } from "./auth";
import { prisma } from "./db";

export async function requireAdmin() {
  const session = await getSession();
  if (!session) redirect("/connexion?next=/admin");
  if (session.role !== "ADMIN") redirect("/");
  return session;
}

export async function listAllUsers() {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { properties: true, bookings: true } } },
  });
}

export async function listAllBookingsForAdmin() {
  return prisma.booking.findMany({
    include: { property: true, user: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function deletePropertyCascade(propertyId: string) {
  await prisma.$transaction([
    prisma.booking.deleteMany({ where: { propertyId } }),
    prisma.externalBlock.deleteMany({ where: { propertyId } }),
    prisma.property.delete({ where: { id: propertyId } }),
  ]);
}

export async function deleteUserCascade(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId }, include: { properties: { select: { id: true } } } });
  if (!user) return;

  for (const property of user.properties) {
    await deletePropertyCascade(property.id);
  }
  await prisma.booking.deleteMany({ where: { userId } });
  await prisma.user.delete({ where: { id: userId } });
}
