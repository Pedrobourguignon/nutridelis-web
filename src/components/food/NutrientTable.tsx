'use client';

import { NUTRIENT_GROUPS, NUTRIENT_DISPLAY_NAMES } from '@/lib/constants';
import type { FoodNutrientDetail } from '@/types/food';

interface NutrientTableProps {
  nutrients: FoodNutrientDetail[];
}

const GROUP_LABELS: Record<string, string> = {
  macros: 'Macronutrientes',
  minerals: 'Minerais',
  vitamins: 'Vitaminas',
  composition: 'Composição',
};

const GROUP_COLORS: Record<string, string> = {
  macros: 'bg-primary/10 text-primary',
  minerals: 'bg-terracotta/10 text-terracotta',
  vitamins: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  composition: 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
};

function formatNutrientValue(value: number, unit: string): string {
  if (value < 0.01 && value > 0) return `Tr`;
  if (value >= 100) return `${Math.round(value)} ${unit}`;
  return `${value.toFixed(value < 1 ? 2 : 1)} ${unit}`;
}

export function NutrientTable({ nutrients }: NutrientTableProps) {
  const nutrientMap = new Map(nutrients.map((n) => [n.nutrientName, n]));

  return (
    <div className="space-y-6">
      {Object.entries(NUTRIENT_GROUPS).map(([groupKey, nutrientNames]) => {
        const groupNutrients = nutrientNames
          .map((name) => nutrientMap.get(name))
          .filter(Boolean) as FoodNutrientDetail[];

        if (groupNutrients.length === 0) return null;

        return (
          <div key={groupKey} className="animate-fade-up">
            <div className="mb-3 flex items-center gap-2">
              <span className={`inline-flex rounded-lg px-2.5 py-1 text-xs font-semibold ${GROUP_COLORS[groupKey] ?? ''}`}>
                {GROUP_LABELS[groupKey] ?? groupKey}
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-border/60">
              {groupNutrients.map((nutrient, idx) => (
                <div
                  key={nutrient.nutrientName}
                  className={`flex items-center justify-between px-4 py-2.5 text-sm ${
                    idx % 2 === 0 ? 'bg-card' : 'bg-muted/30'
                  }`}
                >
                  <span className="text-foreground/80">
                    {NUTRIENT_DISPLAY_NAMES[nutrient.nutrientName] ?? nutrient.nutrientName}
                  </span>
                  <span className="font-mono text-xs font-medium text-foreground">
                    {formatNutrientValue(nutrient.value, nutrient.unit)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
