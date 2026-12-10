"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { assertSafeIcalUrl } from "@/lib/ical";
import { syncPropertyIcal } from "@/lib/ical-sync";

export type IcalFormState = { error?: string; success?: string } | null;

async function requireOwnedProperty(propertyId: string) {
  const session = await getSession();
  if (!session || session.role !== "HOST") throw new Error("Non autorisé.");
  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property || property.hostId !== session.id) throw new Error("Logement introuvable.");
  return property;
}

export async function updateIcalImportUrls(propertyId: string, _prevState: IcalFormState, formData: FormData): Promise<IcalFormState> {
  const property = await requireOwnedProperty(propertyId);
  const raw = String(formData.get("icalUrls") || "");
  const urls = raw.split("\n").map((u) => u.trim()).filter(Boolean);

  for (const url of urls) {
    try {
      assertSafeIcalUrl(url);
    } catch {
      return { error: `URL invalide : ${url}` };
    }
  }

  await prisma.property.update({ where: { id: property.id }, data: { icalImportUrls: JSON.stringify(urls) } });
  revalidatePath(`/hote/logements/${propertyId}/modifier`);
  return { success: "URLs enregistrées." };
}

export async function syncIcalNow(propertyId: string, _prevState: IcalFormState): Promise<IcalFormState> {
  await requireOwnedProperty(propertyId);
  const { added, errors } = await syncPropertyIcal(propertyId);
  revalidatePath(`/hote/logements/${propertyId}/modifier`);
  revalidatePath("/logement/[slug]", "page");

  if (errors.length) return { error: errors.join(" "), success: added ? `${added} événement(s) synchronisé(s).` : undefined };
  return { success: `${added} événement(s) synchronisé(s).` };
}
