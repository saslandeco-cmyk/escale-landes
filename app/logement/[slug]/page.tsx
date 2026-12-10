import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Star, Users, BedDouble, Bath, Check, ArrowLeft } from "lucide-react";
import { getPropertyBySlug } from "@/lib/properties";
import { getBlockedRanges } from "@/lib/bookings";
import { getSession } from "@/lib/auth";
import BookingPanel from "@/components/BookingPanel";

export const dynamic = "force-dynamic";

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();
  const [blockedRanges, session] = await Promise.all([getBlockedRanges(property.id), getSession()]);
  const canViewSuspended = session && (session.role === "ADMIN" || session.id === property.hostId);
  if (property.suspended && !canViewSuspended) notFound();
  return <main className="detail-page"><div className="container">
    <Link href="/logements" className="back-link"><ArrowLeft size={16}/> Tous les logements</Link>
    <div className="detail-heading"><div><span className="eyebrow">{property.type.toUpperCase()}</span><h1>{property.name}</h1><div className="detail-meta"><span><MapPin size={15}/>{property.location}, {property.area}</span><span><Star size={15} fill="currentColor"/>{property.rating} · {property.reviews} avis</span></div></div></div>
    <div className="gallery-grid"><img src={property.gallery[0] || property.image} alt={property.name}/><img src={property.gallery[1] || property.image} alt="Intérieur du logement"/><img src={property.gallery[2] || property.image} alt="Espace de vie"/></div>
    <div className="detail-layout"><div className="detail-main"><div className="detail-facts"><span><Users/>{property.guests} voyageurs</span><span><BedDouble/>{property.bedrooms} chambre{property.bedrooms > 1 ? "s" : ""}</span><span><Bath/>{property.bathrooms} salle{property.bathrooms > 1 ? "s" : ""} de bain</span></div><div className="detail-description"><h2>À propos de ce logement</h2><p>{property.description}</p></div><div className="amenities"><h2>Ce que propose ce logement</h2><div className="amenity-grid">{property.features.map((f) => <span key={f}><Check size={16}/>{f}</span>)}</div></div><div className="local-note"><span className="benefit-icon"><MapPin/></span><div><h3>Au cœur de {property.area}</h3><p>{property.location} · {property.area}. Le point de départ idéal pour découvrir le territoire.</p></div></div></div><BookingPanel property={property} blockedRanges={blockedRanges} isLoggedIn={!!session} loginHref={`/connexion?next=/logement/${property.slug}`}/></div>
  </div></main>;
}
