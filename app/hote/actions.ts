"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slugify";
import { readPropertyFields } from "@/lib/property-fields";

export type PropertyFormState = { error?: string } | null;

async function requireHost() {
  const session = await getSession();
  if (!session || session.role !== "HOST") redirect("/connexion");
  return session;
}

export async function createProperty(_prevState: PropertyFormState, formData: FormData): Promise<PropertyFormState> {
  const session = await requireHost();
  const parsed = await readPropertyFields(formData);
  if ("error" in parsed) return parsed;

  const baseSlug = slugify(parsed.data.name) || "logement";
  let slug = baseSlug;
  let suffix = 2;
  while (await prisma.property.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  await prisma.property.create({
    data: {
      hostId: session.id,
      slug,
      name: parsed.data.name,
      location: parsed.data.location,
      area: parsed.data.area,
      type: parsed.data.type,
      price: parsed.data.price,
      guests: parsed.data.guests,
      bedrooms: parsed.data.bedrooms,
      bathrooms: parsed.data.bathrooms,
      description: parsed.data.description,
      image: parsed.data.image,
      gallery: JSON.stringify(parsed.data.gallery),
      features: JSON.stringify(parsed.data.features),
      freeCancellation: parsed.data.freeCancellation,
      badge: parsed.data.badge,
    },
  });

  revalidatePath("/hote");
  revalidatePath("/logements");
  redirect("/hote");
}

export async function updateProperty(_prevState: PropertyFormState, formData: FormData): Promise<PropertyFormState> {
  const session = await requireHost();
  const id = String(formData.get("id") || "");
  const existing = await prisma.property.findUnique({ where: { id } });
  if (!existing || existing.hostId !== session.id) return { error: "Logement introuvable." };

  const parsed = await readPropertyFields(formData);
  if ("error" in parsed) return parsed;

  await prisma.property.update({
    where: { id },
    data: {
      name: parsed.data.name,
      location: parsed.data.location,
      area: parsed.data.area,
      type: parsed.data.type,
      price: parsed.data.price,
      guests: parsed.data.guests,
      bedrooms: parsed.data.bedrooms,
      bathrooms: parsed.data.bathrooms,
      description: parsed.data.description,
      image: parsed.data.image,
      gallery: JSON.stringify(parsed.data.gallery),
      features: JSON.stringify(parsed.data.features),
      freeCancellation: parsed.data.freeCancellation,
      badge: parsed.data.badge,
    },
  });

  revalidatePath("/hote");
  revalidatePath("/logements");
  revalidatePath(`/logement/${existing.slug}`);
  redirect("/hote");
}

export async function updateBookingStatus(bookingId: string, status: "CONFIRMED" | "CANCELLED") {
  const session = await requireHost();
  const booking = await prisma.booking.findUnique({ where: { id: bookingId }, include: { property: true } });
  if (!booking || booking.property.hostId !== session.id) return;

  await prisma.booking.update({ where: { id: bookingId }, data: { status } });
  revalidatePath("/hote");
  revalidatePath(`/logement/${booking.property.slug}`);
}
