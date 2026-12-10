"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { requireAdmin, deletePropertyCascade, deleteUserCascade } from "@/lib/admin";
import { readPropertyFields } from "@/lib/property-fields";
import { slugify } from "@/lib/slugify";

export type PropertyFormState = { error?: string } | null;

function revalidatePublicProperty() {
  revalidatePath("/");
  revalidatePath("/logements");
  revalidatePath("/logement/[slug]", "page");
}

export async function adminCreateProperty(_prevState: PropertyFormState, formData: FormData): Promise<PropertyFormState> {
  await requireAdmin();
  const hostId = String(formData.get("hostId") || "");
  const host = await prisma.user.findUnique({ where: { id: hostId } });
  if (!host || host.role !== "HOST") return { error: "Merci de sélectionner un hôte valide." };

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
      hostId: host.id,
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

  revalidatePath("/admin/logements");
  revalidatePublicProperty();
  redirect("/admin/logements");
}

export async function adminUpdateProperty(_prevState: PropertyFormState, formData: FormData): Promise<PropertyFormState> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const existing = await prisma.property.findUnique({ where: { id } });
  if (!existing) return { error: "Logement introuvable." };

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

  revalidatePath("/admin/logements");
  revalidatePublicProperty();
  redirect("/admin/logements");
}

export async function adminToggleSuspendProperty(propertyId: string, suspended: boolean) {
  await requireAdmin();
  await prisma.property.update({ where: { id: propertyId }, data: { suspended } });
  revalidatePath("/admin/logements");
  revalidatePublicProperty();
}

export async function adminDeleteProperty(propertyId: string) {
  await requireAdmin();
  await deletePropertyCascade(propertyId);
  revalidatePath("/admin/logements");
  revalidatePublicProperty();
}

export async function adminUpdateBookingStatus(bookingId: string, status: "CONFIRMED" | "CANCELLED") {
  await requireAdmin();
  const booking = await prisma.booking.update({ where: { id: bookingId }, data: { status }, include: { property: true } });
  revalidatePath("/admin/reservations");
  revalidatePath("/hote");
  revalidatePath(`/logement/${booking.property.slug}`);
}

export async function adminDeleteBooking(bookingId: string) {
  await requireAdmin();
  const booking = await prisma.booking.findUnique({ where: { id: bookingId }, include: { property: true } });
  if (!booking) return;
  await prisma.booking.delete({ where: { id: bookingId } });
  revalidatePath("/admin/reservations");
  revalidatePath("/hote");
  revalidatePath(`/logement/${booking.property.slug}`);
}

export async function adminToggleSuspendUser(userId: string, suspended: boolean) {
  const session = await requireAdmin();
  if (userId === session.id) return;
  await prisma.user.update({ where: { id: userId }, data: { suspended } });
  revalidatePath("/admin/utilisateurs");
}

export async function adminDeleteUser(userId: string) {
  const session = await requireAdmin();
  if (userId === session.id) return;
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target || target.role === "ADMIN") return;
  await deleteUserCascade(userId);
  revalidatePath("/admin/utilisateurs");
  revalidatePublicProperty();
}

export async function adminChangeUserRole(userId: string, role: "TRAVELER" | "HOST") {
  const session = await requireAdmin();
  if (userId === session.id) return;
  const target = await prisma.user.findUnique({ where: { id: userId } });
  if (!target || target.role === "ADMIN") return;
  await prisma.user.update({ where: { id: userId }, data: { role } });
  revalidatePath("/admin/utilisateurs");
}
