"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, MapPin } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/lib/types";

export default function ListingsPage({ properties }: { properties: Property[] }) {
  const params = useSearchParams();
  const [type, setType] = useState("Tous");
  const [maxPrice, setMaxPrice] = useState("400");
  const [sort, setSort] = useState("recommended");
  const destination = params.get("destination") || "";
  const guests = Number(params.get("voyageurs") || 1);
  const types = ["Tous", ...Array.from(new Set(properties.map((p) => p.type)))];
  const filtered = useMemo(() => properties.filter((p) => (!destination || `${p.location} ${p.area}`.toLowerCase().includes(destination.toLowerCase())) && p.guests >= guests && (type === "Tous" || p.type === type) && p.price <= Number(maxPrice)).sort((a,b) => sort === "price" ? a.price-b.price : sort === "rating" ? b.rating-a.rating : 0), [properties, destination, guests, type, maxPrice, sort]);
  return <main className="listing-page"><div className="container"><div className="listing-intro"><span className="eyebrow">VOTRE PROCHAIN SÉJOUR</span><h1>Les logements <em>dans les Landes.</em></h1><p>Des adresses pour tous les styles d'escapade.</p></div>
    <div className="listing-toolbar"><div className="filter-label"><SlidersHorizontal size={17}/> Affiner ma recherche</div><div className="filter-controls"><select value={type} onChange={(e) => setType(e.target.value)} aria-label="Type de logement">{types.map((t) => <option key={t}>{t}</option>)}</select><label className="budget-filter">Budget max. <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}><option value="120">120 € / nuit</option><option value="180">180 € / nuit</option><option value="250">250 € / nuit</option><option value="400">400 € / nuit</option></select></label><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier les résultats"><option value="recommended">Recommandés</option><option value="price">Prix croissant</option><option value="rating">Meilleures notes</option></select></div></div>
    <div className="results-line"><strong>{filtered.length} hébergement{filtered.length > 1 ? "s" : ""}</strong>{destination && <span><MapPin size={14}/> Recherche : {destination}</span>}</div>
    {filtered.length ? <div className="property-grid">{filtered.map((p) => <PropertyCard key={p.id} property={p}/>)}</div> : <div className="empty-state"><h2>Aucun logement trouvé</h2><p>Essayez d'élargir votre recherche ou d'augmenter le budget maximum.</p><button className="dark-button" onClick={() => {setType("Tous");setMaxPrice("400");}}>Réinitialiser les filtres</button></div>}
  </div></main>;
}
