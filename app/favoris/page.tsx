import { listProperties } from "@/lib/properties";
import FavoritesClient from "./FavoritesClient";

export const dynamic = "force-dynamic";

export default async function FavoritesPage() {
  const properties = await listProperties();
  return <main className="listing-page"><FavoritesClient properties={properties} /></main>;
}
