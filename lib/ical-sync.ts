import "server-only";
import { prisma } from "./db";
import { fetchIcsEvents } from "./ical";

export async function syncPropertyIcal(propertyId: string): Promise<{ added: number; errors: string[] }> {
  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property) throw new Error("Logement introuvable.");

  const urls: string[] = JSON.parse(property.icalImportUrls || "[]");
  let added = 0;
  const errors: string[] = [];

  for (const url of urls) {
    try {
      const events = await fetchIcsEvents(url);
      await prisma.$transaction([
        prisma.externalBlock.deleteMany({ where: { propertyId, source: url } }),
        prisma.externalBlock.createMany({
          data: events.map((e) => ({ propertyId, source: url, uid: e.uid, checkIn: e.start, checkOut: e.end })),
          skipDuplicates: true,
        }),
      ]);
      added += events.length;
    } catch (error) {
      errors.push(`${url} : ${error instanceof Error ? error.message : "erreur inconnue"}`);
    }
  }

  return { added, errors };
}

export async function syncAllProperties(): Promise<number> {
  const properties = await prisma.property.findMany({
    where: { NOT: { icalImportUrls: "[]" } },
    select: { id: true },
  });
  for (const property of properties) {
    await syncPropertyIcal(property.id).catch(() => {});
  }
  return properties.length;
}
