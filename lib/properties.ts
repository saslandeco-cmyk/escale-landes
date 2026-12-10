import "server-only";
import { prisma } from "./db";
import type { Property } from "./types";
import type { Property as PrismaProperty } from "@prisma/client";

export type { Property };

function mapProperty(row: PrismaProperty): Property {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    location: row.location,
    area: row.area,
    type: row.type,
    price: row.price,
    rating: row.rating,
    reviews: row.reviews,
    guests: row.guests,
    bedrooms: row.bedrooms,
    bathrooms: row.bathrooms,
    image: row.image,
    gallery: JSON.parse(row.gallery) as string[],
    description: row.description,
    features: JSON.parse(row.features) as string[],
    freeCancellation: row.freeCancellation,
    suspended: row.suspended,
    badge: row.badge ?? undefined,
    hostId: row.hostId,
  };
}

export async function listProperties(): Promise<Property[]> {
  const rows = await prisma.property.findMany({ where: { suspended: false }, orderBy: { createdAt: "desc" } });
  return rows.map(mapProperty);
}

export async function listPropertiesByHost(hostId: string): Promise<Property[]> {
  const rows = await prisma.property.findMany({ where: { hostId }, orderBy: { createdAt: "desc" } });
  return rows.map(mapProperty);
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const row = await prisma.property.findUnique({ where: { slug } });
  return row ? mapProperty(row) : null;
}

export async function getPropertyById(id: string): Promise<Property | null> {
  const row = await prisma.property.findUnique({ where: { id } });
  return row ? mapProperty(row) : null;
}

export async function listAllPropertiesForAdmin() {
  return prisma.property.findMany({
    include: { host: true },
    orderBy: { createdAt: "desc" },
  });
}
