"use client";
import { useActionState } from "react";
import type { Property } from "@/lib/types";
import type { PropertyFormState } from "@/app/hote/actions";

export default function PropertyForm({
  action,
  property,
}: {
  action: (prevState: PropertyFormState, formData: FormData) => Promise<PropertyFormState>;
  property?: Property;
}) {
  const [state, formAction, isPending] = useActionState(action, null);
  return (
    <form action={formAction} className="dashboard-form">
      {property && <input type="hidden" name="id" value={property.id} />}
      <label className="auth-field"><span>Nom du logement</span><input type="text" name="name" required defaultValue={property?.name} /></label>
      <div className="dashboard-form-row">
        <label className="auth-field"><span>Ville</span><input type="text" name="location" required defaultValue={property?.location} /></label>
        <label className="auth-field"><span>Secteur</span><input type="text" name="area" required defaultValue={property?.area} /></label>
      </div>
      <div className="dashboard-form-row">
        <label className="auth-field"><span>Type de logement</span><input type="text" name="type" required defaultValue={property?.type} placeholder="Villa, Gîte, Appartement…" /></label>
        <label className="auth-field"><span>Badge (optionnel)</span><input type="text" name="badge" defaultValue={property?.badge} placeholder="Coup de cœur" /></label>
      </div>
      <div className="dashboard-form-row dashboard-form-row-4">
        <label className="auth-field"><span>Prix / nuit (€)</span><input type="number" name="price" min={1} required defaultValue={property?.price} /></label>
        <label className="auth-field"><span>Voyageurs max.</span><input type="number" name="guests" min={1} required defaultValue={property?.guests} /></label>
        <label className="auth-field"><span>Chambres</span><input type="number" name="bedrooms" min={1} required defaultValue={property?.bedrooms} /></label>
        <label className="auth-field"><span>Salles de bain</span><input type="number" name="bathrooms" min={1} required defaultValue={property?.bathrooms} /></label>
      </div>
      <label className="auth-field"><span>Description</span><textarea name="description" required rows={4} defaultValue={property?.description} /></label>
      <label className="auth-field"><span>Photo principale (URL)</span><input type="url" name="image" required defaultValue={property?.image} /></label>
      <label className="auth-field"><span>Galerie (une URL par ligne, optionnel)</span><textarea name="gallery" rows={3} defaultValue={property?.gallery.join("\n")} /></label>
      <label className="auth-field"><span>Équipements (séparés par des virgules)</span><input type="text" name="features" defaultValue={property?.features.join(", ")} placeholder="Piscine, Wifi, Parking…" /></label>
      <label className="form-checkbox-row"><input type="checkbox" name="freeCancellation" defaultChecked={property?.freeCancellation} /> <span>Annulation gratuite proposée aux voyageurs</span></label>
      {state?.error && <p className="booking-hint auth-error">{state.error}</p>}
      <button type="submit" className="dark-button auth-submit" disabled={isPending}>{isPending ? "Enregistrement…" : property ? "Enregistrer les modifications" : "Publier le logement"}</button>
    </form>
  );
}
