import { Minus, Plus } from "lucide-react";

export function QtyStepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-full border border-border">
      <button type="button" aria-label={`Decrease ${label}`} onClick={() => onChange(value - 1)} className="p-2 text-foreground hover:text-primary">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-8 text-center text-sm tabular-nums" aria-label={`${label} quantity`}>{value}</span>
      <button type="button" aria-label={`Increase ${label}`} onClick={() => onChange(value + 1)} className="p-2 text-foreground hover:text-primary">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
