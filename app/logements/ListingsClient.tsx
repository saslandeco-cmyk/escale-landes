"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, MapPin } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import PriceRangeFilter, { computePriceBounds } from "@/components/PriceRangeFilter";
import PopularFiltersCard, { type PopularFilterOption } from "@/components/PopularFiltersCard";
import RoomsFilterCard from "@/components/RoomsFilterCard";
import type { Property } from "@/lib/types";

const TOP_RATED_ID = "__top_rated__";
const TOP_RATED_THRESHOLD = 4.9;

const REVIEW_SCORE_TIERS = [
  { threshold: 4.5, label: "Exceptionnel : 4.5+" },
  { threshold: 4, label: "Très bien : 4+" },
  { threshold: 3.5, label: "Bien : 3.5+" },
  { threshold: 3, label: "Correct : 3+" },
];

const CATEGORY_STARS = [1, 2, 3, 4, 5];

const GROUP_STAY_GUESTS_THRESHOLD = 6;

const STAY_TYPE_OPTIONS = [
  { id: "pets", label: "Animaux acceptés", match: (p: Property) => p.features.includes("Animaux acceptés") },
  { id: "group", label: `Adapté aux groupes (${GROUP_STAY_GUESTS_THRESHOLD}+ voyageurs)`, match: (p: Property) => p.guests >= GROUP_STAY_GUESTS_THRESHOLD },
];

const ACCESSIBILITY_FEATURES = [
  "Accès de plain-pied",
  "Toilettes surélevées",
  "Toilettes avec barres d'appui",
  "Lavabo bas adapté aux personnes à mobilité réduite",
];

const ROOM_ACCESSIBILITY_FEATURES = [
  "Logement entier situé au rez-de-chaussée",
  "Étages supérieurs accessibles par ascenseur",
  "Douche à l'italienne",
  "Logement entier accessible en fauteuil roulant",
  "Baignoire avec barre d'appui",
  "Siège de douche",
];

function matchesPopularFilter(property: Property, id: string) {
  if (id === TOP_RATED_ID) return property.rating >= TOP_RATED_THRESHOLD;
  return property.features.includes(id);
}

function matchesStayType(property: Property, id: string) {
  const option = STAY_TYPE_OPTIONS.find((o) => o.id === id);
  return option ? option.match(property) : true;
}

export default function ListingsPage({ properties }: { properties: Property[] }) {
  const params = useSearchParams();
  const priceBounds = useMemo(() => computePriceBounds(properties), [properties]);
  const [priceRange, setPriceRange] = useState<[number, number]>(priceBounds);
  const [selectedPopular, setSelectedPopular] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedReviewTiers, setSelectedReviewTiers] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedStayTypes, setSelectedStayTypes] = useState<string[]>([]);
  const [selectedBookingConditions, setSelectedBookingConditions] = useState<string[]>([]);
  const [selectedAccessibility, setSelectedAccessibility] = useState<string[]>([]);
  const [selectedRoomAccessibility, setSelectedRoomAccessibility] = useState<string[]>([]);
  const [minBedrooms, setMinBedrooms] = useState(0);
  const [minBathrooms, setMinBathrooms] = useState(0);
  const [sort, setSort] = useState("recommended");
  const destination = params.get("destination") || "";
  const guests = Number(params.get("voyageurs") || 1);
  const bedroomsMax = useMemo(() => Math.max(1, ...properties.map((p) => p.bedrooms)), [properties]);
  const bathroomsMax = useMemo(() => Math.max(1, ...properties.map((p) => p.bathrooms)), [properties]);

  const popularOptions = useMemo(() => {
    const counts = new Map<string, number>();
    properties.forEach((p) => p.features.forEach((f) => counts.set(f, (counts.get(f) || 0) + 1)));
    const topFeatures: PopularFilterOption[] = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([label, count]) => ({ id: label, label, count }));
    const topRatedCount = properties.filter((p) => p.rating >= TOP_RATED_THRESHOLD).length;
    const options: PopularFilterOption[] = [];
    if (topRatedCount > 0) options.push({ id: TOP_RATED_ID, label: `Les mieux notés (${TOP_RATED_THRESHOLD}+)`, count: topRatedCount });
    return [...options, ...topFeatures];
  }, [properties]);

  const typeOptions = useMemo(() => {
    const counts = new Map<string, number>();
    properties.forEach((p) => counts.set(p.type, (counts.get(p.type) || 0) + 1));
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([label, count]): PopularFilterOption => ({ id: label, label, count }));
  }, [properties]);

  const amenityOptions = useMemo(() => {
    const counts = new Map<string, number>();
    properties.forEach((p) => p.features.forEach((f) => counts.set(f, (counts.get(f) || 0) + 1)));
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([label, count]): PopularFilterOption => ({ id: label, label, count }));
  }, [properties]);

  const reviewScoreOptions = useMemo(() =>
    REVIEW_SCORE_TIERS.map(({ threshold, label }): PopularFilterOption => ({
      id: String(threshold),
      label,
      count: properties.filter((p) => p.rating >= threshold).length,
    })), [properties]);

  const categoryOptions = useMemo(() =>
    CATEGORY_STARS.map((stars): PopularFilterOption => ({
      id: String(stars),
      label: `${stars} étoile${stars > 1 ? "s" : ""}`,
      count: properties.filter((p) => Math.round(p.rating) === stars).length,
    })), [properties]);

  const cityOptions = useMemo(() => {
    const counts = new Map<string, number>();
    properties.forEach((p) => counts.set(p.location, (counts.get(p.location) || 0) + 1));
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([label, count]): PopularFilterOption => ({ id: label, label, count }));
  }, [properties]);

  const stayTypeOptions = useMemo(() =>
    STAY_TYPE_OPTIONS.map(({ id, label, match }): PopularFilterOption => ({
      id,
      label,
      count: properties.filter(match).length,
    })), [properties]);

  const bookingConditionOptions = useMemo((): PopularFilterOption[] => [
    { id: "free_cancellation", label: "Annulation gratuite", count: properties.filter((p) => p.freeCancellation).length },
  ], [properties]);

  const accessibilityOptions = useMemo((): PopularFilterOption[] =>
    ACCESSIBILITY_FEATURES.map((label) => ({
      id: label,
      label,
      count: properties.filter((p) => p.features.includes(label)).length,
    })), [properties]);

  const roomAccessibilityOptions = useMemo((): PopularFilterOption[] =>
    ROOM_ACCESSIBILITY_FEATURES.map((label) => ({
      id: label,
      label,
      count: properties.filter((p) => p.features.includes(label)).length,
    })), [properties]);

  function togglePopular(id: string) {
    setSelectedPopular((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleAmenity(id: string) {
    setSelectedAmenities((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleType(id: string) {
    setSelectedTypes((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleReviewTier(id: string) {
    setSelectedReviewTiers((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleCategory(id: string) {
    setSelectedCategories((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleCity(id: string) {
    setSelectedCities((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleStayType(id: string) {
    setSelectedStayTypes((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleBookingCondition(id: string) {
    setSelectedBookingConditions((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleAccessibility(id: string) {
    setSelectedAccessibility((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  function toggleRoomAccessibility(id: string) {
    setSelectedRoomAccessibility((current) => (current.includes(id) ? current.filter((i) => i !== id) : [...current, id]));
  }

  const filtered = useMemo(() => properties.filter((p) =>
    (!destination || `${p.location} ${p.area}`.toLowerCase().includes(destination.toLowerCase()))
    && p.guests >= guests
    && (selectedTypes.length === 0 || selectedTypes.includes(p.type))
    && p.price >= priceRange[0] && p.price <= priceRange[1]
    && p.bedrooms >= minBedrooms && p.bathrooms >= minBathrooms
    && selectedPopular.every((id) => matchesPopularFilter(p, id))
    && selectedAmenities.every((id) => p.features.includes(id))
    && (selectedReviewTiers.length === 0 || selectedReviewTiers.some((id) => p.rating >= Number(id)))
    && (selectedCategories.length === 0 || selectedCategories.some((id) => Math.round(p.rating) === Number(id)))
    && (selectedCities.length === 0 || selectedCities.includes(p.location))
    && selectedStayTypes.every((id) => matchesStayType(p, id))
    && (!selectedBookingConditions.includes("free_cancellation") || p.freeCancellation)
    && selectedAccessibility.every((id) => p.features.includes(id))
    && selectedRoomAccessibility.every((id) => p.features.includes(id))
  ).sort((a,b) => sort === "price" ? a.price-b.price : sort === "rating" ? b.rating-a.rating : 0), [properties, destination, guests, selectedTypes, priceRange, minBedrooms, minBathrooms, selectedPopular, selectedAmenities, selectedReviewTiers, selectedCategories, selectedCities, selectedStayTypes, selectedBookingConditions, selectedAccessibility, selectedRoomAccessibility, sort]);

  return <main className="listing-page"><div className="container"><div className="listing-intro"><span className="eyebrow">VOTRE PROCHAIN SÉJOUR</span><h1>Les logements <em>dans les Landes.</em></h1><p>Des adresses pour tous les styles d'escapade.</p></div>
    <div className="listing-body">
      <aside className="listing-sidebar">
        <PriceRangeFilter properties={properties} bounds={priceBounds} value={priceRange} onChange={setPriceRange} />
        <PopularFiltersCard options={popularOptions} selected={selectedPopular} onToggle={togglePopular} />
        <PopularFiltersCard title="Type d'établissement" options={typeOptions} selected={selectedTypes} onToggle={toggleType} />
        <RoomsFilterCard bedrooms={minBedrooms} bathrooms={minBathrooms} bedroomsMax={bedroomsMax} bathroomsMax={bathroomsMax} onChangeBedrooms={setMinBedrooms} onChangeBathrooms={setMinBathrooms} />
        <PopularFiltersCard title="Équipements" options={amenityOptions} selected={selectedAmenities} onToggle={toggleAmenity} initialVisibleCount={5} />
        <PopularFiltersCard title="Note des commentaires" options={reviewScoreOptions} selected={selectedReviewTiers} onToggle={toggleReviewTier} />
        <PopularFiltersCard title="Catégorie" options={categoryOptions} selected={selectedCategories} onToggle={toggleCategory} />
        <PopularFiltersCard title="Ville" options={cityOptions} selected={selectedCities} onToggle={toggleCity} initialVisibleCount={5} />
        <PopularFiltersCard title="Type de voyageurs" options={stayTypeOptions} selected={selectedStayTypes} onToggle={toggleStayType} />
        <PopularFiltersCard title="Conditions de réservation" options={bookingConditionOptions} selected={selectedBookingConditions} onToggle={toggleBookingCondition} />
        <PopularFiltersCard title="Accessibilité de l'établissement" options={accessibilityOptions} selected={selectedAccessibility} onToggle={toggleAccessibility} />
        <PopularFiltersCard title="Accessibilité de l'hébergement" options={roomAccessibilityOptions} selected={selectedRoomAccessibility} onToggle={toggleRoomAccessibility} />
      </aside>
      <div className="listing-main">
        <div className="listing-toolbar"><div className="filter-label"><SlidersHorizontal size={17}/> Affiner ma recherche</div><div className="filter-controls"><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier les résultats"><option value="recommended">Recommandés</option><option value="price">Prix croissant</option><option value="rating">Meilleures notes</option></select></div></div>
        <div className="results-line"><strong>{filtered.length} hébergement{filtered.length > 1 ? "s" : ""}</strong>{destination && <span><MapPin size={14}/> Recherche : {destination}</span>}</div>
        {filtered.length ? <div className="property-grid">{filtered.map((p) => <PropertyCard key={p.id} property={p}/>)}</div> : <div className="empty-state"><h2>Aucun logement trouvé</h2><p>Essayez d'élargir votre recherche ou d'augmenter le budget maximum.</p><button className="dark-button" onClick={() => {setSelectedTypes([]);setPriceRange(priceBounds);setSelectedPopular([]);setSelectedAmenities([]);setSelectedReviewTiers([]);setSelectedCategories([]);setSelectedCities([]);setSelectedStayTypes([]);setSelectedBookingConditions([]);setSelectedAccessibility([]);setSelectedRoomAccessibility([]);setMinBedrooms(0);setMinBathrooms(0);}}>Réinitialiser les filtres</button></div>}
      </div>
    </div>
  </div></main>;
}
