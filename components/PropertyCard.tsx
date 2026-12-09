"use client";
import Link from "next/link";
import { Heart, Star, Users, MapPin } from "lucide-react";
import { Property } from "@/lib/properties";
import { useFavorites } from "./FavoritesProvider";

export default function PropertyCard({ property }: { property: Property }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(property.id);
  return (
    <article className="property-card">
      <div className="property-photo-wrap">
        <Link href={`/logement/${property.slug}`} aria-label={`Voir ${property.name}`}>
          <img className="property-photo" src={property.image} alt={property.name}/>
        </Link>
        {property.badge && <span className="photo-badge">{property.badge}</span>}
        <button className={`favorite-button ${favorite ? "is-favorite" : ""}`} onClick={() => toggleFavorite(property.id)} aria-label="Ajouter aux favoris"><Heart size={18} fill={favorite ? "currentColor" : "none"}/></button>
      </div>
      <Link href={`/logement/${property.slug}`} className="property-content">
        <div className="property-meta"><span><MapPin size={13}/>{property.location}</span><span className="rating"><Star size={14} fill="currentColor"/>{property.rating}</span></div>
        <h3>{property.name}</h3>
        <p className="property-sub">{property.type} · {property.guests} voyageurs</p>
        <div className="property-price"><strong>{property.price} €</strong><span> / nuit</span><small> · {property.reviews} avis</small></div>
      </Link>
    </article>
  );
}
