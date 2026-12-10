"use client";
import { Minus, Plus } from "lucide-react";

function StepperRow({
  label,
  value,
  max,
  onChange,
}: {
  label: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="stepper-row">
      <span className="stepper-label">{label}</span>
      <div className="stepper-controls">
        <button type="button" className="stepper-button" disabled={value <= 0} onClick={() => onChange(Math.max(0, value - 1))} aria-label={`Diminuer : ${label}`}>
          <Minus size={14} />
        </button>
        <span className="stepper-value">{value}</span>
        <button type="button" className="stepper-button" disabled={value >= max} onClick={() => onChange(Math.min(max, value + 1))} aria-label={`Augmenter : ${label}`}>
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export default function RoomsFilterCard({
  bedrooms,
  bathrooms,
  bedroomsMax,
  bathroomsMax,
  onChangeBedrooms,
  onChangeBathrooms,
}: {
  bedrooms: number;
  bathrooms: number;
  bedroomsMax: number;
  bathroomsMax: number;
  onChangeBedrooms: (value: number) => void;
  onChangeBathrooms: (value: number) => void;
}) {
  return (
    <div className="price-filter-card popular-filters-card">
      <h2>Chambres et salles de bains</h2>
      <StepperRow label="Chambres" value={bedrooms} max={bedroomsMax} onChange={onChangeBedrooms} />
      <StepperRow label="Salles de bains" value={bathrooms} max={bathroomsMax} onChange={onChangeBathrooms} />
    </div>
  );
}
