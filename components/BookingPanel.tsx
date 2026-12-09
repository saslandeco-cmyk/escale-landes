"use client";
import { useMemo, useState, useTransition } from "react";
import { CalendarDays, Users, ShieldCheck } from "lucide-react";
import type { Property } from "@/lib/types";
import { createBooking } from "@/app/logement/[slug]/actions";

type BlockedRange = { checkIn: string; checkOut: string };

export default function BookingPanel({
  property,
  blockedRanges,
  isLoggedIn,
  loginHref,
}: {
  property: Property;
  blockedRanges: BlockedRange[];
  isLoggedIn: boolean;
  loginHref: string;
}) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [guests, setGuests] = useState("2");
  const [result, setResult] = useState<"success" | "error" | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const nights = useMemo(() => {
    if (!arrival || !departure) return 0;
    const diff = (new Date(departure).getTime() - new Date(arrival).getTime()) / 86400000;
    return diff > 0 ? Math.round(diff) : 0;
  }, [arrival, departure]);
  const total = nights * property.price;

  const overlapsBlocked = useMemo(() => {
    if (!arrival || !departure || nights <= 0) return false;
    const start = new Date(arrival).getTime();
    const end = new Date(departure).getTime();
    return blockedRanges.some((range) => {
      const blockedStart = new Date(range.checkIn).getTime();
      const blockedEnd = new Date(range.checkOut).getTime();
      return start < blockedEnd && end > blockedStart;
    });
  }, [arrival, departure, nights, blockedRanges]);

  const valid = nights > 0 && Number(guests) <= property.guests && !overlapsBlocked;

  function submit() {
    setResult(null);
    startTransition(async () => {
      const response = await createBooking({
        propertyId: property.id,
        slug: property.slug,
        checkIn: arrival,
        checkOut: departure,
        guests: Number(guests),
      });
      if (response.success) {
        setResult("success");
      } else {
        setResult("error");
        setErrorMessage(
          response.error === "unavailable"
            ? "Ces dates ne sont plus disponibles."
            : "Impossible d'envoyer la demande. Vérifiez vos informations."
        );
      }
    });
  }

  return <aside className="booking-panel"><div className="booking-price"><strong>{property.price} €</strong><span> / nuit</span></div><div className="booking-fields"><label><span><CalendarDays size={15}/> Arrivée</span><input type="date" value={arrival} min={new Date().toISOString().slice(0,10)} onChange={(e) => {setArrival(e.target.value);setResult(null);}}/></label><label><span><CalendarDays size={15}/> Départ</span><input type="date" value={departure} min={arrival || new Date().toISOString().slice(0,10)} onChange={(e) => {setDeparture(e.target.value);setResult(null);}}/></label><label><span><Users size={15}/> Voyageurs</span><select value={guests} onChange={(e) => setGuests(e.target.value)}>{Array.from({length: property.guests}, (_,i) => <option key={i+1} value={i+1}>{i+1} voyageur{ i ? "s" : ""}</option>)}</select></label></div>
    {nights > 0 && <div className="price-breakdown"><span>{property.price} € × {nights} nuit{nights > 1 ? "s" : ""}</span><strong>{total} €</strong><span>Frais de service</span><strong>0 €</strong><div><b>Total estimé</b><b>{total} €</b></div></div>}
    {isLoggedIn ? (
      <button className="booking-button" disabled={!valid || isPending} onClick={submit}>{isPending ? "Envoi…" : "Demander une réservation"}</button>
    ) : (
      <a className="booking-button" style={{ display: "block", textAlign: "center" }} href={loginHref}>Connectez-vous pour réserver</a>
    )}
    {result === "success" && <p className="success-message">Votre demande est envoyée : elle est en attente de confirmation du propriétaire.</p>}
    {result === "error" && <p className="booking-hint">{errorMessage}</p>}
    {!valid && overlapsBlocked && <p className="booking-hint">Ces dates ne sont pas disponibles pour ce logement.</p>}
    {!valid && !overlapsBlocked && <p className="booking-hint">Choisissez vos dates pour calculer le prix de votre séjour.</p>}
    <div className="secure-note"><ShieldCheck size={15}/> Réservation en toute transparence</div>
  </aside>;
}
