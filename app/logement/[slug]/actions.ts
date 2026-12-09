"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getPropertyById } from "@/lib/properties";
import { hasOverlap } from "@/lib/bookings";

export type CreateBookingResult = { error?: string; success?: boolean };

export async function createBooking(input: {
  propertyId: string;
  slug: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}): Promise<CreateBookingResult> {
  const session = await getSession();
  if (!session) return { error: "login_required" };

  const property = await getPropertyById(input.propertyId);
  if (!property) return { error: "not_found" };

  const checkIn = new Date(input.checkIn);
  const checkOut = new Date(input.checkOut);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime()) || checkOut <= checkIn) {
    return { error: "invalid_dates" };
  }
  if (checkIn < today) return { error: "invalid_dates" };
  if (input.guests < 1 || input.guests > property.guests) return { error: "invalid_guests" };

  if (await hasOverlap(property.id, checkIn, checkOut)) {
    return { error: "unavailable" };
  }

  const nights = Math.round((checkOut.getTime() - checkIn.getTime()) / 86400000);
  const totalPrice = nights * property.price;

  await prisma.booking.create({
    data: {
      propertyId: property.id,
      userId: session.id,
      checkIn,
      checkOut,
      guests: input.guests,
      totalPrice,
      status: "PENDING",
    },
  });

  revalidatePath(`/logement/${input.slug}`);
  return { success: true };
}
