import { prisma } from "@/lib/db";
import { generatePropertyIcs } from "@/lib/ical";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ propertyId: string }> }) {
  const { propertyId } = await params;
  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property) return new Response("Logement introuvable.", { status: 404 });

  const bookings = await prisma.booking.findMany({
    where: { propertyId, status: { in: ["PENDING", "CONFIRMED"] } },
    select: { id: true, checkIn: true, checkOut: true },
  });

  const ics = generatePropertyIcs(property.name, bookings.map((b) => ({ uid: b.id, checkIn: b.checkIn, checkOut: b.checkOut })));

  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${property.slug}.ics"`,
    },
  });
}
