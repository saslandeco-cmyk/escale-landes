"use client";
import { useMemo, useState } from "react";
import { CalendarDays, Users, ShieldCheck } from "lucide-react";
import { Property } from "@/lib/properties";

export default function BookingPanel({ property }: { property: Property }) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [sent, setSent] = useState(false);
  const nights = useMemo(() => {
    if (!arrival || !departure) return 0;
    const diff = (new Date(departure).getTime() - new Date(arrival).getTime()) / 86400000;
    return diff > 0 ? Math.round(diff) : 0;
  }, [arrival, departure]);
  const total = nights * property.price;
  const valid = nights > 0 && Number(guests) <= property.guests;
  return <aside className="booking-panel"><div className="booking-price"><strong>{property.price} €</strong><span> / nuit</span></div><div className="booking-fields"><label><span><CalendarDays size={15}/> Arrivée</span><input type="date" value={arrival} min={new Date().toISOString().slice(0,10)} onChange={(e) => {setArrival(e.target.value);setSent(false);}}/></label><label><span><CalendarDays size={15}/> Départ</span><input type="date" value={departure} min={arrival || new Date().toISOString().slice(0,10)} onChange={(e) => {setDeparture(e.target.value);setSent(false);}}/></label><label><span><Users size={15}/> Voyageurs</span><select value={guests} onChange={(e) => setGuests(e.target.value)}>{Array.from({length: property.guests}, (_,i) => <option key={i+1} value={i+1}>{i+1} voyageur{ i ? "s" : ""}</option>)}</select></label></div>
    {nights > 0 && <div className="price-breakdown"><span>{property.price} € × {nights} nuit{nights > 1 ? "s" : ""}</span><strong>{total} €</strong><span>Frais de service</span><strong>0 €</strong><div><b>Total estimé</b><b>{total} €</b></div></div>}
    <button className="booking-button" disabled={!valid} onClick={() => setSent(true)}>Demander une réservation</button>
    {sent && <p className="success-message">Votre demande est prête ! Dans cette démo, aucune réservation réelle n'est envoyée.</p>}
    {!valid && <p className="booking-hint">Choisissez vos dates pour calculer le prix de votre séjour.</p>}
    <div className="secure-note"><ShieldCheck size={15}/> Réservation en toute transparence</div>
  </aside>;
}
