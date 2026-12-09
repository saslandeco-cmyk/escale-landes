"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, CalendarDays, Users } from "lucide-react";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (arrival) params.set("arrivee", arrival);
    if (departure) params.set("depart", departure);
    params.set("voyageurs", guests);
    router.push(`/logements?${params.toString()}`);
  }
  return (
    <form className={`search-bar ${compact ? "search-compact" : ""}`} onSubmit={submit}>
      <label className="search-field destination-field"><MapPin size={19}/><span><small>Destination</small><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Où dans les Landes ?"/></span></label>
      <label className="search-field"><CalendarDays size={18}/><span><small>Arrivée</small><input type="date" value={arrival} onChange={(e) => setArrival(e.target.value)}/></span></label>
      <label className="search-field"><CalendarDays size={18}/><span><small>Départ</small><input type="date" min={arrival || undefined} value={departure} onChange={(e) => setDeparture(e.target.value)}/></span></label>
      <label className="search-field guests-field"><Users size={19}/><span><small>Voyageurs</small><select value={guests} onChange={(e) => setGuests(e.target.value)}><option value="1">1 voyageur</option><option value="2">2 voyageurs</option><option value="3">3 voyageurs</option><option value="4">4 voyageurs</option><option value="5">5 voyageurs</option><option value="6">6 voyageurs</option><option value="7">7 voyageurs</option><option value="8">8+ voyageurs</option></select></span></label>
      <button className="search-submit" type="submit"><Search size={20}/><span>Rechercher</span></button>
    </form>
  );
}
