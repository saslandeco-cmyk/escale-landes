"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function cancelBooking(bookingId: string) {
  const session = await getSession();
  if (!session) return;

  const booking = await prisma.booking.findUnique({ where: { id: bookingId }, include: { property: true } });
  if (!booking || booking.userId !== session.id || booking.status !== "PENDING") return;

  await prisma.booking.update({ where: { id: bookingId }, data: { status: "CANCELLED" } });
  revalidatePath("/compte");
  revalidatePath(`/logement/${booking.property.slug}`);
}
