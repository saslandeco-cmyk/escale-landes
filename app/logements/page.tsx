import { Suspense } from "react";
import ListingsClient from "./ListingsClient";
import { listProperties } from "@/lib/properties";

export const dynamic = "force-dynamic";

export default async function ListingsPage() {
  const properties = await listProperties();
  return <Suspense fallback={<main className="listing-page"><div className="container">Chargement des logements…</div></main>}><ListingsClient properties={properties} /></Suspense>;
}
