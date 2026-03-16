'use client';

import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PORTION_ROUNDING_STEP } from '@/lib/constants';

interface PortionInputProps {
  value: number;
  onChange: (value: number) => void;
}

const PRESETS = [50, 100, 150, 200];
const MAX_PORTION = 500;
const MIN_PORTION = 5;

export function PortionInput({ value, onChange }: PortionInputProps) {
  const adjustPortion = (delta: number) => {
    const newValue = Math.max(MIN_PORTION, Math.min(MAX_PORTION, value + delta));
    onChange(newValue);
  };

  const handleInputChange = (raw: string) => {
    const parsed = parseInt(raw, 10);
    if (!isNaN(parsed)) {
      onChange(Math.max(MIN_PORTION, Math.min(MAX_PORTION, parsed)));
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Porção (gramas)
      </label>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-10 w-10 rounded-xl"
          onClick={() => adjustPortion(-PORTION_ROUNDING_STEP)}
          disabled={value <= MIN_PORTION}
          aria-label="Diminuir porção"
        >
          <Minus className="h-4 w-4" />
        </Button>
        <div className="relative">
          <input
            type="number"
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            className="h-10 w-20 rounded-xl border border-border/80 bg-card text-center text-sm font-medium shadow-sm transition-all focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/15"
            min={MIN_PORTION}
            max={MAX_PORTION}
          />
          <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground/60">g</span>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="h-10 w-10 rounded-xl"
          onClick={() => adjustPortion(PORTION_ROUNDING_STEP)}
          disabled={value >= MAX_PORTION}
          aria-label="Aumentar porção"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex gap-2">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${
              value === preset
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-muted text-muted-foreground hover:bg-muted-foreground/10'
            }`}
          >
            {preset}g
          </button>
        ))}
      </div>
    </div>
  );
}
