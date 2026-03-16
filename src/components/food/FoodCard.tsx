import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { FOOD_GROUP_LABELS } from '@/lib/constants';
import type { FoodSummary } from '@/types/food';
import type { FoodGroup } from '@/types/food';

interface FoodCardProps {
  food: FoodSummary;
}

export function FoodCard({ food }: FoodCardProps) {
  return (
    <Link href={`/food/${food.id}`} className="group block">
      <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm transition-all duration-200 hover:border-primary/30 hover:shadow-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-medium text-foreground group-hover:text-primary transition-colors duration-200">
              {food.displayName}
            </h3>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {food.category && (
                <Badge variant="secondary" className="rounded-full text-[10px] font-medium">
                  {food.category}
                </Badge>
              )}
              {food.foodGroup && (
                <Badge variant="outline" className="rounded-full text-[10px] font-medium">
                  {FOOD_GROUP_LABELS[food.foodGroup as FoodGroup] ?? food.foodGroup}
                </Badge>
              )}
            </div>
          </div>
          <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 text-muted-foreground/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary/60" />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="macro-pill macro-kcal">{food.energyKcal} kcal</span>
          <span className="macro-pill macro-carb">C {food.carbohydrate}g</span>
          <span className="macro-pill macro-protein">P {food.protein}g</span>
          <span className="macro-pill macro-fat">G {food.lipids}g</span>
        </div>
      </div>
    </Link>
  );
}
