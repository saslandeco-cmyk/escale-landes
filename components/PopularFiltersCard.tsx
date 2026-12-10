"use client";
import { Check } from "lucide-react";

export type PopularFilterOption = { id: string; label: string; count: number };

export default function PopularFiltersCard({
  title = "Filtres populaires",
  options,
  selected,
  onToggle,
}: {
  title?: string;
  options: PopularFilterOption[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  if (!options.length) return null;
  return (
    <div className="price-filter-card popular-filters-card">
      <h2>{title}</h2>
      <div className="popular-filter-list">
        {options.map((option) => {
          const checked = selected.includes(option.id);
          return (
            <label key={option.id} className="popular-filter-row">
              <input type="checkbox" className="sr-only-checkbox" checked={checked} onChange={() => onToggle(option.id)} />
              <span className={`popular-filter-box${checked ? " is-checked" : ""}`}>{checked && <Check size={13} />}</span>
              <span className="popular-filter-label">{option.label}</span>
              <span className="popular-filter-count">{option.count}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
