'use client';

import { useState } from 'react';
import { FoodSearchBar } from '@/components/food/FoodSearchBar';
import { FoodCardSkeleton } from '@/components/food/FoodCardSkeleton';
import { useDebounce } from '@/hooks/useDebounce';
import { useFoodSearch } from '@/hooks/useFoodSearch';
import { SEARCH_DEBOUNCE_MS } from '@/lib/constants';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { FoodSummary } from '@/types/food';

interface FoodPickerProps {
  onSelect: (food: FoodSummary) => void;
}

export function FoodPicker({ onSelect }: FoodPickerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, SEARCH_DEBOUNCE_MS);

  const { data, isLoading } = useFoodSearch({
    query: debouncedSearch,
    limit: 10,
    enabled: debouncedSearch.length > 0,
  });

  return (
    <div className="space-y-3">
      <FoodSearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Buscar alimento âncora..."
      />

      {isLoading && (
        <div className="space-y-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <FoodCardSkeleton key={i} />
          ))}
        </div>
      )}

      {data && data.data.length > 0 && (
        <ScrollArea className="max-h-64">
          <div className="space-y-1.5 stagger-children">
            {data.data.map((food) => (
              <button
                key={food.id}
                className="w-full rounded-xl border border-border/60 bg-card p-3.5 text-left transition-all duration-200 hover:border-primary/30 hover:shadow-sm"
                onClick={() => {
                  onSelect(food);
                  setSearchTerm('');
                }}
              >
                <span className="text-sm font-medium text-foreground">{food.displayName}</span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <span className="macro-pill macro-kcal">{food.energyKcal} kcal</span>
                  <span className="macro-pill macro-carb">C {food.carbohydrate}g</span>
                  <span className="macro-pill macro-protein">P {food.protein}g</span>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      )}

      {debouncedSearch && data && data.data.length === 0 && !isLoading && (
        <p className="py-6 text-center text-sm text-muted-foreground">
          Nenhum alimento encontrado
        </p>
      )}
    </div>
  );
}
