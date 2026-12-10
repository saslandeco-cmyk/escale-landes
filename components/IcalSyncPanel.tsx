"use client";
import { useActionState, useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import type { IcalFormState } from "@/app/hote/ical-actions";

export default function IcalSyncPanel({
  exportUrl,
  importUrls,
  externalBlockCount,
  updateAction,
  syncAction,
}: {
  exportUrl: string;
  importUrls: string[];
  externalBlockCount: number;
  updateAction: (prevState: IcalFormState, formData: FormData) => Promise<IcalFormState>;
  syncAction: (prevState: IcalFormState) => Promise<IcalFormState>;
}) {
  const [updateState, updateFormAction, isUpdating] = useActionState(updateAction, null);
  const [syncState, syncFormAction, isSyncing] = useActionState(syncAction, null);
  const [copied, setCopied] = useState(false);

  function copyExportUrl() {
    navigator.clipboard.writeText(exportUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="price-filter-card popular-filters-card ical-card">
      <h2>Synchronisation calendrier (iCal, Beds24, Airbnb, Booking.com)</h2>

      <div className="auth-field">
        <span>URL d&apos;export de ce logement</span>
        <div className="ical-copy-row">
          <input type="text" readOnly value={exportUrl} onFocus={(e) => e.target.select()} />
          <button type="button" className="ical-copy-button" onClick={copyExportUrl}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? "Copié" : "Copier"}
          </button>
        </div>
        <p className="ical-hint">Collez cette URL dans les réglages d&apos;import iCal de Beds24, Airbnb ou Booking.com : vos réservations reçues ici y bloqueront automatiquement les dates.</p>
      </div>

      <form action={updateFormAction} className="ical-form">
        <label className="auth-field"><span>URLs iCal à importer (une par ligne)</span><textarea name="icalUrls" rows={3} defaultValue={importUrls.join("\n")} placeholder="https://beds24.com/.../calendar.ics" /></label>
        <p className="ical-hint">Collez ici les URLs d&apos;export iCal de Beds24, Airbnb ou Booking.com : leurs réservations bloqueront automatiquement les dates sur ce logement.</p>
        {updateState?.error && <p className="booking-hint auth-error">{updateState.error}</p>}
        {updateState?.success && <p className="success-message">{updateState.success}</p>}
        <button type="submit" className="dark-button auth-submit" disabled={isUpdating}>{isUpdating ? "Enregistrement…" : "Enregistrer les URLs"}</button>
      </form>

      <form action={syncFormAction}>
        <button type="submit" className="dark-button ical-sync-button" disabled={isSyncing}><RefreshCw size={14} /> {isSyncing ? "Synchronisation…" : "Synchroniser maintenant"}</button>
        {syncState?.error && <p className="booking-hint auth-error">{syncState.error}</p>}
        {syncState?.success && <p className="success-message">{syncState.success}</p>}
      </form>
      <p className="ical-count">{externalBlockCount} date{externalBlockCount > 1 ? "s" : ""} actuellement bloquée{externalBlockCount > 1 ? "s" : ""} par synchronisation externe.</p>
    </div>
  );
}
