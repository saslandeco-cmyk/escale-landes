import "server-only";
import { prisma } from "./db";

export type BlockedRange = { checkIn: string; checkOut: string };

const ACTIVE_STATUSES: ("PENDING" | "CONFIRMED")[] = ["PENDING", "CONFIRMED"];

export function rangesOverlap(aStart: Date, aEnd: Date, bStart: Date, bEnd: Date) {
  return aStart < bEnd && aEnd > bStart;
}

export async function getBlockedRanges(propertyId: string): Promise<BlockedRange[]> {
  const bookings = await prisma.booking.findMany({
    where: { propertyId, status: { in: ACTIVE_STATUSES } },
    select: { checkIn: true, checkOut: true },
  });
  return bookings.map((b) => ({ checkIn: b.checkIn.toISOString(), checkOut: b.checkOut.toISOString() }));
}

export async function hasOverlap(propertyId: string, checkIn: Date, checkOut: Date) {
  const bookings = await prisma.booking.findMany({
    where: { propertyId, status: { in: ACTIVE_STATUSES } },
    select: { checkIn: true, checkOut: true },
  });
  return bookings.some((b) => rangesOverlap(checkIn, checkOut, b.checkIn, b.checkOut));
}

export async function listBookingsForHost(hostId: string) {
  return prisma.booking.findMany({
    where: { property: { hostId } },
    include: { property: true, user: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function listBookingsForUser(userId: string) {
  return prisma.booking.findMany({
    where: { userId },
    include: { property: true },
    orderBy: { createdAt: "desc" },
  });
}
