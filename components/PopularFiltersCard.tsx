"use client";
import { useState } from "react";
import { Check, ChevronDown, ChevronUp } from "lucide-react";

export type PopularFilterOption = { id: string; label: string; count: number };

export default function PopularFiltersCard({
  title = "Filtres populaires",
  options,
  selected,
  onToggle,
  initialVisibleCount,
}: {
  title?: string;
  options: PopularFilterOption[];
  selected: string[];
  onToggle: (id: string) => void;
  initialVisibleCount?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  if (!options.length) return null;
  const canCollapse = initialVisibleCount != null && options.length > initialVisibleCount;
  const visible = canCollapse && !expanded ? options.slice(0, initialVisibleCount) : options;

  return (
    <div className="price-filter-card popular-filters-card">
      <h2>{title}</h2>
      <div className="popular-filter-list">
        {visible.map((option) => {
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
      {canCollapse && (
        <button type="button" className="filters-expand-toggle" onClick={() => setExpanded((v) => !v)}>
          {expanded ? "Afficher moins" : `Tout afficher (${options.length})`}
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      )}
    </div>
  );
}
