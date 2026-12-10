"use client";
import { useActionState, useRef, useState } from "react";
import { X, Upload } from "lucide-react";
import type { Property } from "@/lib/types";
import type { PropertyFormState } from "@/app/hote/actions";

const MAX_GALLERY_PHOTOS = 15;

const PROPERTY_TYPES = [
  "Logement insolite",
  "Gîte",
  "Villa",
  "Maison",
  "Tiny house",
  "Lodge",
  "Chalet",
  "Chambres d'hôtes",
  "Maison d'hôtes",
];

export default function PropertyForm({
  action,
  property,
  hostOptions,
}: {
  action: (prevState: PropertyFormState, formData: FormData) => Promise<PropertyFormState>;
  property?: Property;
  hostOptions?: { id: string; name: string; email: string }[];
}) {
  const [state, formAction, isPending] = useActionState(action, null);
  const [mainImagePreview, setMainImagePreview] = useState<string | null>(property?.image ?? null);
  const [keptGallery, setKeptGallery] = useState<string[]>(property?.gallery ?? []);
  const [newGalleryFiles, setNewGalleryFiles] = useState<File[]>([]);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const totalGalleryCount = keptGallery.length + newGalleryFiles.length;
  const remainingSlots = MAX_GALLERY_PHOTOS - totalGalleryCount;

  function handleMainImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setMainImagePreview(URL.createObjectURL(file));
  }

  function handleGalleryChange(e: React.ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(e.target.files ?? []);
    const merged = [...newGalleryFiles, ...incoming].slice(0, MAX_GALLERY_PHOTOS - keptGallery.length);
    syncGalleryInput(merged);
  }

  function syncGalleryInput(files: File[]) {
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    if (galleryInputRef.current) galleryInputRef.current.files = dt.files;
    setNewGalleryFiles(files);
  }

  function removeKeptExisting(url: string) {
    setKeptGallery((current) => current.filter((u) => u !== url));
  }

  function removeNewFile(index: number) {
    syncGalleryInput(newGalleryFiles.filter((_, i) => i !== index));
  }

  return (
    <form action={formAction} className="dashboard-form" encType="multipart/form-data">
      {property && <input type="hidden" name="id" value={property.id} />}
      {hostOptions && (
        <label className="auth-field"><span>Hôte propriétaire</span><select name="hostId" required defaultValue={property?.hostId ?? ""}><option value="" disabled>Sélectionner un hôte</option>{hostOptions.map((h) => <option key={h.id} value={h.id}>{h.name} ({h.email})</option>)}</select></label>
      )}
      <label className="auth-field"><span>Nom du logement</span><input type="text" name="name" required defaultValue={property?.name} /></label>
      <div className="dashboard-form-row">
        <label className="auth-field"><span>Ville</span><input type="text" name="location" required defaultValue={property?.location} /></label>
        <label className="auth-field"><span>Secteur</span><input type="text" name="area" required defaultValue={property?.area} /></label>
      </div>
      <div className="dashboard-form-row">
        <label className="auth-field"><span>Type de logement</span><select name="type" required defaultValue={property?.type ?? ""}><option value="" disabled>Sélectionner un type</option>{PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select></label>
        <label className="auth-field"><span>Badge (optionnel)</span><input type="text" name="badge" defaultValue={property?.badge} placeholder="Coup de cœur" /></label>
      </div>
      <div className="dashboard-form-row dashboard-form-row-4">
        <label className="auth-field"><span>Prix / nuit (€)</span><input type="number" name="price" min={1} required defaultValue={property?.price} /></label>
        <label className="auth-field"><span>Voyageurs max.</span><input type="number" name="guests" min={1} required defaultValue={property?.guests} /></label>
        <label className="auth-field"><span>Chambres</span><input type="number" name="bedrooms" min={1} required defaultValue={property?.bedrooms} /></label>
        <label className="auth-field"><span>Salles de bain</span><input type="number" name="bathrooms" min={1} required defaultValue={property?.bathrooms} /></label>
      </div>
      <label className="auth-field"><span>Description</span><textarea name="description" required rows={4} defaultValue={property?.description} /></label>

      <div className="auth-field">
        <span>Photo principale</span>
        <input type="hidden" name="existingImage" value={property?.image ?? ""} />
        <label className="photo-upload-main">
          {mainImagePreview ? <img src={mainImagePreview} alt="Photo principale" /> : <span className="photo-upload-placeholder"><Upload size={20} /> Choisir une photo</span>}
          <input type="file" name="imageFile" accept="image/*" required={!property} onChange={handleMainImageChange} />
        </label>
      </div>

      <div className="auth-field">
        <span>Galerie photo ({totalGalleryCount}/{MAX_GALLERY_PHOTOS})</span>
        <div className="gallery-upload-grid">
          {keptGallery.map((url) => (
            <div key={url} className="gallery-thumb">
              <img src={url} alt="" />
              <button type="button" onClick={() => removeKeptExisting(url)} aria-label="Retirer cette photo"><X size={14} /></button>
              <input type="hidden" name="existingGallery" value={url} />
            </div>
          ))}
          {newGalleryFiles.map((file, i) => (
            <div key={i} className="gallery-thumb">
              <img src={URL.createObjectURL(file)} alt="" />
              <button type="button" onClick={() => removeNewFile(i)} aria-label="Retirer cette photo"><X size={14} /></button>
            </div>
          ))}
          {remainingSlots > 0 && (
            <label className="gallery-thumb gallery-thumb-add">
              <Upload size={18} /> <span>Ajouter</span>
              <input ref={galleryInputRef} type="file" name="galleryFiles" accept="image/*" multiple onChange={handleGalleryChange} />
            </label>
          )}
        </div>
      </div>

      <label className="auth-field"><span>Équipements (séparés par des virgules)</span><input type="text" name="features" defaultValue={property?.features.join(", ")} placeholder="Piscine, Wifi, Parking…" /></label>
      <label className="form-checkbox-row"><input type="checkbox" name="freeCancellation" defaultChecked={property?.freeCancellation} /> <span>Annulation gratuite proposée aux voyageurs</span></label>
      {state?.error && <p className="booking-hint auth-error">{state.error}</p>}
      <button type="submit" className="dark-button auth-submit" disabled={isPending}>{isPending ? "Enregistrement…" : property ? "Enregistrer les modifications" : "Publier le logement"}</button>
    </form>
  );
}
