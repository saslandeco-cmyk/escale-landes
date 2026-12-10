"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { slugify } from "@/lib/slugify";
import { uploadPropertyImage, UploadError } from "@/lib/upload";

export type PropertyFormState = { error?: string } | null;

const MAX_GALLERY_PHOTOS = 15;

async function requireHost() {
  const session = await getSession();
  if (!session || session.role !== "HOST") redirect("/connexion");
  return session;
}

async function readPropertyFields(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const area = String(formData.get("area") || "").trim();
  const type = String(formData.get("type") || "").trim();
  const price = Number(formData.get("price"));
  const guests = Number(formData.get("guests"));
  const bedrooms = Number(formData.get("bedrooms"));
  const bathrooms = Number(formData.get("bathrooms"));
  const description = String(formData.get("description") || "").trim();
  const featuresRaw = String(formData.get("features") || "");
  const badge = String(formData.get("badge") || "").trim();
  const freeCancellation = formData.get("freeCancellation") === "on";
  const existingImage = String(formData.get("existingImage") || "").trim();
  const existingGallery = formData.getAll("existingGallery").filter((v): v is string => typeof v === "string" && v.length > 0);
  const imageFile = formData.get("imageFile");
  const galleryFiles = formData.getAll("galleryFiles").filter((f): f is File => f instanceof File && f.size > 0);

  const features = featuresRaw.split(",").map((s) => s.trim()).filter(Boolean);

  if (!name || !location || !area || !type || !description) {
    return { error: "Merci de remplir tous les champs obligatoires." };
  }
  if (!Number.isFinite(price) || price <= 0) return { error: "Le prix doit être un nombre positif." };
  if (!Number.isFinite(guests) || guests <= 0) return { error: "Le nombre de voyageurs doit être positif." };
  if (!Number.isFinite(bedrooms) || bedrooms <= 0) return { error: "Le nombre de chambres doit être positif." };
  if (!Number.isFinite(bathrooms) || bathrooms <= 0) return { error: "Le nombre de salles de bain doit être positif." };
  if (existingGallery.length + galleryFiles.length > MAX_GALLERY_PHOTOS) {
    return { error: `Vous ne pouvez pas dépasser ${MAX_GALLERY_PHOTOS} photos dans la galerie.` };
  }

  try {
    let image = existingImage;
    if (imageFile instanceof File && imageFile.size > 0) {
      image = await uploadPropertyImage(imageFile);
    }
    if (!image) return { error: "Merci d'ajouter une photo principale." };

    const uploadedGallery = await Promise.all(galleryFiles.map(uploadPropertyImage));
    const gallery = [...existingGallery, ...uploadedGallery];

    return {
      data: {
        name, location, area, type, price, guests, bedrooms, bathrooms, description,
        image, gallery: gallery.length ? gallery : [image],
        features, freeCancellation, badge: badge || null,
      },
    };
  } catch (error) {
    if (error instanceof UploadError) return { error: error.message };
    throw error;
  }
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
