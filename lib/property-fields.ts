import "server-only";
import { uploadPropertyImage, UploadError } from "./upload";

export const MAX_GALLERY_PHOTOS = 15;

export type PropertyFieldsResult =
  | { error: string }
  | {
      data: {
        name: string;
        location: string;
        area: string;
        type: string;
        price: number;
        guests: number;
        bedrooms: number;
        bathrooms: number;
        description: string;
        image: string;
        gallery: string[];
        features: string[];
        freeCancellation: boolean;
        badge: string | null;
      };
    };

export async function readPropertyFields(formData: FormData): Promise<PropertyFieldsResult> {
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
