import { AlertTriangle, Scale } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Substitution } from '@/types/equivalence';

interface SubstitutionCardProps {
  substitution: Substitution;
}

function DeltaIndicator({ value, unit }: { value: number; unit: string }) {
  if (Math.abs(value) < 0.1) return null;
  const isPositive = value > 0;
  return (
    <span className={`text-[10px] font-medium ${isPositive ? 'text-terracotta' : 'text-blue-500 dark:text-blue-400'}`}>
      {isPositive ? '+' : ''}{value.toFixed(1)}{unit}
    </span>
  );
}

export function SubstitutionCard({ substitution: sub }: SubstitutionCardProps) {
  return (
    <div className={`rounded-2xl border border-border/60 bg-card p-4 shadow-sm transition-all duration-200 hover:shadow-md ${
      !sub.withinTolerance ? 'opacity-60' : ''
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate font-medium text-foreground">{sub.displayName}</span>
            {sub.withinTolerance && (
              <Badge className="shrink-0 rounded-full bg-primary/15 text-[10px] font-semibold text-primary hover:bg-primary/20">
                Match
              </Badge>
            )}
          </div>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex h-7 items-center gap-1.5 rounded-lg bg-sage/10 px-2.5">
              <Scale className="h-3 w-3 text-sage" />
              <span className="text-sm font-semibold text-foreground">{sub.portionGrams}g</span>
            </div>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              {sub.energyKcal} kcal
              <DeltaIndicator value={sub.deltaEnergy} unit=" kcal" />
            </span>
            <span className="flex items-center gap-1">
              C {sub.carbohydrate}g
              <DeltaIndicator value={sub.deltaCarb} unit="g" />
            </span>
            <span className="flex items-center gap-1">
              P {sub.protein}g
              <DeltaIndicator value={sub.deltaProtein} unit="g" />
            </span>
            <span className="flex items-center gap-1">
              G {sub.lipids}g
              <DeltaIndicator value={sub.deltaFat} unit="g" />
            </span>
          </div>
        </div>
      </div>

      {sub.fodmapWarning && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-amber-500/5 px-3 py-2 text-xs text-amber-600 dark:text-amber-400">
          <AlertTriangle className="h-3.5 w-3.5 flex-shrink-0" />
          <span>Alto potencial FODMAP</span>
        </div>
      )}
    </div>
  );
}
