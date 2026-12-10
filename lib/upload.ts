import "server-only";
import { put } from "@vercel/blob";

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export class UploadError extends Error {}

export async function uploadPropertyImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new UploadError("Le fichier doit être une image.");
  if (file.size > MAX_FILE_SIZE) throw new UploadError("Chaque photo doit faire moins de 10 Mo.");

  const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "-");
  const pathname = `properties/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
  const blob = await put(pathname, file, { access: "public" });
  return blob.url;
}
