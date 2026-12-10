import "server-only";

export type IcsEvent = { uid: string; start: Date; end: Date };

const MAX_ICS_SIZE = 2_000_000;
const FETCH_TIMEOUT_MS = 10_000;

function escapeIcsText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
}

function formatIcsDateOnly(date: Date) {
  return date.toISOString().slice(0, 10).replace(/-/g, "");
}

function formatIcsTimestamp(date: Date) {
  return `${date.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
}

export function generatePropertyIcs(propertyName: string, bookings: { uid: string; checkIn: Date; checkOut: Date }[]): string {
  const dtstamp = formatIcsTimestamp(new Date());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Escale Landes//Calendrier logement//FR",
    "CALSCALE:GREGORIAN",
    ...bookings.flatMap((b) => [
      "BEGIN:VEVENT",
      `UID:${b.uid}@escalelandes`,
      `DTSTAMP:${dtstamp}`,
      `DTSTART;VALUE=DATE:${formatIcsDateOnly(b.checkIn)}`,
      `DTEND;VALUE=DATE:${formatIcsDateOnly(b.checkOut)}`,
      `SUMMARY:${escapeIcsText(`Réservé - ${propertyName}`)}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

function parseIcsDate(value: string): Date {
  const clean = value.replace("Z", "");
  const year = Number(clean.slice(0, 4));
  const month = Number(clean.slice(4, 6)) - 1;
  const day = Number(clean.slice(6, 8));
  if (clean.length > 8 && clean[8] === "T") {
    const hour = Number(clean.slice(9, 11));
    const minute = Number(clean.slice(11, 13));
    const second = Number(clean.slice(13, 15));
    return new Date(Date.UTC(year, month, day, hour, minute, second));
  }
  return new Date(Date.UTC(year, month, day));
}

export function parseIcs(icsText: string): IcsEvent[] {
  const unfolded = icsText.replace(/\r\n[ \t]/g, "").replace(/\n[ \t]/g, "").split(/\r\n|\n|\r/);
  const events: IcsEvent[] = [];
  let current: { uid?: string; start?: string; end?: string } | null = null;

  for (const rawLine of unfolded) {
    const line = rawLine.trim();
    if (line === "BEGIN:VEVENT") {
      current = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (current?.uid && current.start && current.end) {
        events.push({ uid: current.uid, start: parseIcsDate(current.start), end: parseIcsDate(current.end) });
      }
      current = null;
      continue;
    }
    if (!current) continue;
    if (line.startsWith("UID")) current.uid = line.split(":").slice(1).join(":").trim();
    else if (line.startsWith("DTSTART")) current.start = line.split(":").slice(1).join(":").trim();
    else if (line.startsWith("DTEND")) current.end = line.split(":").slice(1).join(":").trim();
  }
  return events;
}

export function assertSafeIcalUrl(rawUrl: string) {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`URL invalide : ${rawUrl}`);
  }
  return parsed;
}

export async function fetchIcsEvents(url: string): Promise<IcsEvent[]> {
  assertSafeIcalUrl(url);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, { signal: controller.signal, headers: { "User-Agent": "EscaleLandesSync/1.0" } });
    if (!res.ok) throw new Error(`Impossible de récupérer le calendrier (HTTP ${res.status}).`);
    const text = await res.text();
    if (text.length > MAX_ICS_SIZE) throw new Error("Le calendrier externe est trop volumineux.");
    return parseIcs(text);
  } finally {
    clearTimeout(timeout);
  }
}
