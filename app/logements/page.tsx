import { Suspense } from "react";
import ListingsClient from "./ListingsClient";

export default function ListingsPage() {
  return <Suspense fallback={<main className="listing-page"><div className="container">Chargement des logements…</div></main>}><ListingsClient /></Suspense>;
}
