"use client";
import StepperRow from "./StepperRow";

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
