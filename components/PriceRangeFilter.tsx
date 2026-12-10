"use client";
import { useMemo } from "react";

const STEP = 10;
const BUCKET_COUNT = 20;

export function computePriceBounds(properties: { price: number }[]): [number, number] {
  if (!properties.length) return [0, 300];
  const highest = Math.max(...properties.map((p) => p.price));
  return [0, Math.max(100, Math.ceil((highest + 50) / 50) * 50)];
}

export default function PriceRangeFilter({
  properties,
  bounds,
  value,
  onChange,
}: {
  properties: { price: number }[];
  bounds: [number, number];
  value: [number, number];
  onChange: (value: [number, number]) => void;
}) {
  const [boundMin, boundMax] = bounds;
  const [min, max] = value;

  const histogram = useMemo(() => {
    const bucketSize = (boundMax - boundMin) / BUCKET_COUNT;
    const counts = Array.from({ length: BUCKET_COUNT }, () => 0);
    properties.forEach((p) => {
      const idx = Math.min(BUCKET_COUNT - 1, Math.max(0, Math.floor((p.price - boundMin) / bucketSize)));
      counts[idx] += 1;
    });
    const maxCount = Math.max(1, ...counts);
    return counts.map((count, i) => ({
      height: Math.round((count / maxCount) * 100),
      inRange: boundMin + i * bucketSize < max && boundMin + (i + 1) * bucketSize > min,
    }));
  }, [properties, boundMin, boundMax, min, max]);

  const minPercent = ((min - boundMin) / (boundMax - boundMin)) * 100;
  const maxPercent = ((max - boundMin) / (boundMax - boundMin)) * 100;

  return (
    <div className="price-filter-card">
      <h2>Votre budget (par nuit)</h2>
      <p className="price-filter-status">De {min} € à {max >= boundMax ? `${boundMax} €+` : `${max} €`}</p>
      <div className="price-histogram">
        {histogram.map((bar, i) => (
          <span key={i} className={bar.inRange ? "in-range" : ""} style={{ height: `${Math.max(bar.height, 3)}%` }} />
        ))}
      </div>
      <div className="price-range-slider">
        <div className="price-range-track" />
        <div className="price-range-fill" style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }} />
        <input
          type="range"
          className="price-range-input"
          min={boundMin}
          max={boundMax}
          step={STEP}
          value={min}
          aria-label="Prix minimum"
          style={{ zIndex: min > boundMax - 50 ? 5 : 3 }}
          onChange={(e) => onChange([Math.min(Number(e.target.value), max - STEP), max])}
        />
        <input
          type="range"
          className="price-range-input"
          min={boundMin}
          max={boundMax}
          step={STEP}
          value={max}
          aria-label="Prix maximum"
          onChange={(e) => onChange([min, Math.max(Number(e.target.value), min + STEP)])}
        />
      </div>
    </div>
  );
}
