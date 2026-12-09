"use client";
import { useFavorites } from "@/components/FavoritesProvider";
import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/lib/types";
import Link from "next/link";

export default function FavoritesClient({ properties }: { properties: Property[] }) {
  const { favorites } = useFavorites();
  const saved = properties.filter((p) => favorites.includes(p.id));
  return <div className="container"><div className="listing-intro"><span className="eyebrow">VOS ADRESSES PRÉFÉRÉES</span><h1>Votre sélection <em>de séjours.</em></h1><p>Retrouvez ici les logements que vous avez enregistrés.</p></div>{saved.length ? <div className="property-grid">{saved.map((p) => <PropertyCard key={p.id} property={p}/>)}</div> : <div className="empty-state"><h2>Votre sélection est encore vide</h2><p>Ajoutez un logement à vos favoris en cliquant sur le cœur.</p><Link href="/logements" className="dark-button">Découvrir les logements</Link></div>}</div>;
}
