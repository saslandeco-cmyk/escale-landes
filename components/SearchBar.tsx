"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, CalendarDays, Users } from "lucide-react";
import StepperRow from "./StepperRow";

export default function SearchBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [travelingWithPet, setTravelingWithPet] = useState(false);
  const [occupancyOpen, setOccupancyOpen] = useState(false);
  const occupancyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!occupancyOpen) return;
    function handleClickOutside(e: MouseEvent) {
      if (occupancyRef.current && !occupancyRef.current.contains(e.target as Node)) setOccupancyOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [occupancyOpen]);

  const totalGuests = adults + children;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (arrival) params.set("arrivee", arrival);
    if (departure) params.set("depart", departure);
    params.set("voyageurs", String(totalGuests));
    if (rooms > 1) params.set("chambres", String(rooms));
    if (travelingWithPet) params.set("animal", "1");
    router.push(`/logements?${params.toString()}`);
  }

  return (
    <form className={`search-bar ${compact ? "search-compact" : ""}`} onSubmit={submit}>
      <label className="search-field destination-field"><MapPin size={19}/><span><small>Destination</small><input value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Où en Nouvelle-Aquitaine ?"/></span></label>
      <label className="search-field"><CalendarDays size={18}/><span><small>Arrivée</small><input type="date" value={arrival} onChange={(e) => setArrival(e.target.value)}/></span></label>
      <label className="search-field"><CalendarDays size={18}/><span><small>Départ</small><input type="date" min={arrival || undefined} value={departure} onChange={(e) => setDeparture(e.target.value)}/></span></label>
      <div className="search-field guests-field" ref={occupancyRef}>
        <Users size={19}/>
        <button type="button" className="guests-field-trigger" onClick={() => setOccupancyOpen((o) => !o)}>
          <small>Voyageurs</small>
          <span>{totalGuests} voyageur{totalGuests > 1 ? "s" : ""}{children > 0 ? ` · ${children} enfant${children > 1 ? "s" : ""}` : ""}</span>
        </button>
        {occupancyOpen && (
          <div className="occupancy-popup" data-testid="occupancy-popup">
            <StepperRow label="Adultes" value={adults} min={1} max={16} onChange={setAdults} />
            <StepperRow label="Enfants" value={children} min={0} max={10} onChange={setChildren} />
            <StepperRow label="Chambres" value={rooms} min={1} max={10} onChange={setRooms} />
            <label className="occupancy-switch-row">
              <span>Vous voyagez avec votre animal ?</span>
              <span className="switch-wrap">
                <input type="checkbox" className="switch-input" checked={travelingWithPet} onChange={(e) => setTravelingWithPet(e.target.checked)} />
                <span className="switch-track"><span className="switch-thumb" /></span>
              </span>
            </label>
            <button type="button" className="occupancy-done" onClick={() => setOccupancyOpen(false)}>Terminer</button>
          </div>
        )}
      </div>
      <button className="search-submit" type="submit"><Search size={20}/><span>Rechercher</span></button>
    </form>
  );
}
