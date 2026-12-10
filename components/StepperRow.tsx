"use client";
import { Minus, Plus } from "lucide-react";

export default function StepperRow({
  label,
  value,
  min = 0,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="stepper-row">
      <span className="stepper-label">{label}</span>
      <div className="stepper-controls">
        <button type="button" className="stepper-button" disabled={value <= min} onClick={() => onChange(Math.max(min, value - 1))} aria-label={`Diminuer : ${label}`}>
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
