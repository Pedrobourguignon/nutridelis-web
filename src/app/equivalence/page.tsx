'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeftRight, X, Anchor, Search } from 'lucide-react';
import { FoodPicker } from '@/components/equivalence/FoodPicker';
import { PortionInput } from '@/components/equivalence/PortionInput';
import { SubstitutionCard } from '@/components/equivalence/SubstitutionCard';
import { GroupFilterTabs } from '@/components/equivalence/GroupFilterTabs';
import { FoodCardSkeleton } from '@/components/food/FoodCardSkeleton';
import { useDebounce } from '@/hooks/useDebounce';
import { SEARCH_DEBOUNCE_MS } from '@/lib/constants';
import { useFoodDetail } from '@/hooks/useFoodDetail';
import { useEquivalences } from '@/hooks/useEquivalences';
import { Badge } from '@/components/ui/badge';
import { FOOD_GROUP_LABELS } from '@/lib/constants';
import type { FoodSummary, FoodGroup } from '@/types/food';

function EquivalenceContent() {
  const searchParams = useSearchParams();
  const preselectedFoodId = searchParams.get('foodId');

  const [selectedFood, setSelectedFood] = useState<FoodSummary | null>(null);
  const [portionGrams, setPortionGrams] = useState(100);
  const [groupFilter, setGroupFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'match' | 'name' | 'portion'>('match');
  const [substitutionSearch, setSubstitutionSearch] = useState('');
  const debouncedSubstitutionSearch = useDebounce(substitutionSearch, SEARCH_DEBOUNCE_MS);

  const { data: preselectedDetail } = useFoodDetail(
    !selectedFood ? preselectedFoodId : null,
  );

  const activeFoodId = selectedFood?.id ?? preselectedDetail?.id ?? null;
  const activeFoodName = selectedFood?.displayName ?? preselectedDetail?.displayName ?? null;
  const activeFoodGroup = selectedFood?.foodGroup ?? preselectedDetail?.foodGroup ?? null;

  const { data: equivalences, isLoading: isLoadingEquivalences } = useEquivalences({
    foodId: activeFoodId,
    portionGrams,
  });

  const filteredSubstitutions = (() => {
    if (!equivalences?.substitutions) return [];
    let filtered = equivalences.substitutions;
    if (groupFilter !== 'all') {
      filtered = filtered.filter((s) => s.foodGroup === groupFilter);
    }
    if (debouncedSubstitutionSearch) {
      const searchLower = debouncedSubstitutionSearch.toLowerCase();
      filtered = filtered.filter((s) => s.displayName.toLowerCase().includes(searchLower));
    }
    if (sortBy === 'name') {
      filtered = [...filtered].sort((a, b) => a.displayName.localeCompare(b.displayName));
    } else if (sortBy === 'portion') {
      filtered = [...filtered].sort((a, b) => a.portionGrams - b.portionGrams);
    }
    return filtered;
  })();

  const handleSelectFood = (food: FoodSummary) => {
    setSelectedFood(food);
    setPortionGrams(100);
    setGroupFilter('all');
    setSubstitutionSearch('');
  };

  const handleClear = () => {
    setSelectedFood(null);
    setPortionGrams(100);
    setGroupFilter('all');
    setSubstitutionSearch('');
  };

  const sortOptions = [
    { key: 'match' as const, label: 'Melhor match' },
    { key: 'name' as const, label: 'A-Z' },
    { key: 'portion' as const, label: 'Porção' },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Header */}
      <div className="mb-8 animate-fade-up">
        <div className="mb-1 flex items-center gap-2 text-primary">
          <ArrowLeftRight className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-widest">Substitua</span>
        </div>
        <h1 className="font-display text-3xl text-foreground">
          Equivalência Alimentar
        </h1>
      </div>

      {/* Anchor food selection */}
      {!activeFoodId ? (
        <div className="mb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <p className="mb-3 text-sm text-muted-foreground">
            Selecione um alimento âncora para encontrar equivalentes
          </p>
          <FoodPicker onSelect={handleSelectFood} />
        </div>
      ) : (
        <div className="mb-6 animate-scale-in">
          <div className="flex items-center justify-between rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/15">
                <Anchor className="h-4.5 w-4.5 text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">Âncora</p>
                <p className="font-medium text-foreground">{activeFoodName}</p>
                {activeFoodGroup && (
                  <Badge variant="outline" className="mt-1 rounded-full text-[10px]">
                    {FOOD_GROUP_LABELS[activeFoodGroup as FoodGroup] ?? activeFoodGroup}
                  </Badge>
                )}
              </div>
            </div>
            <button
              onClick={handleClear}
              className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Remover âncora"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Portion input */}
      {activeFoodId && (
        <div className="mb-6 animate-fade-up" style={{ animationDelay: '50ms' }}>
          <PortionInput value={portionGrams} onChange={setPortionGrams} />
        </div>
      )}

      {/* Anchor nutrients summary */}
      {equivalences?.anchorNutrients && (
        <div className="mb-5 flex flex-wrap gap-2 animate-fade-in">
          <span className="macro-pill macro-kcal">{equivalences.anchorNutrients.energyKcal} kcal</span>
          <span className="macro-pill macro-carb">C {equivalences.anchorNutrients.carbohydrate}g</span>
          <span className="macro-pill macro-protein">P {equivalences.anchorNutrients.protein}g</span>
          <span className="macro-pill macro-fat">G {equivalences.anchorNutrients.lipids}g</span>
        </div>
      )}

      {/* Search equivalents + Filters and sort */}
      {activeFoodId && equivalences && (
        <div className="mb-5 space-y-3 animate-fade-up">
          {/* Search within equivalences */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={substitutionSearch}
              onChange={(e) => setSubstitutionSearch(e.target.value)}
              placeholder="Buscar equivalente..."
              className="h-10 w-full rounded-xl border border-border/80 bg-card pl-9 pr-9 text-sm shadow-sm transition-all duration-200 placeholder:text-muted-foreground/60 focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
            {substitutionSearch && (
              <button
                onClick={() => setSubstitutionSearch('')}
                className="absolute right-2.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-muted-foreground/20 hover:text-foreground"
                aria-label="Limpar busca de equivalentes"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          <GroupFilterTabs value={groupFilter} onChange={setGroupFilter} />
          <div className="flex gap-1.5">
            {sortOptions.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setSortBy(key)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                  sortBy === key
                    ? 'bg-foreground text-background shadow-sm'
                    : 'bg-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Loading state */}
      {isLoadingEquivalences && (
        <div className="space-y-2.5 stagger-children">
          {Array.from({ length: 5 }).map((_, i) => (
            <FoodCardSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Results */}
      {filteredSubstitutions.length > 0 && (
        <>
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground animate-fade-in">
            {filteredSubstitutions.length} equivalência{filteredSubstitutions.length !== 1 ? 's' : ''}
          </p>
          <div className="space-y-2.5 stagger-children">
            {filteredSubstitutions.map((sub) => (
              <SubstitutionCard key={sub.foodId} substitution={sub} />
            ))}
          </div>
        </>
      )}

      {/* Empty state */}
      {activeFoodId && !isLoadingEquivalences && filteredSubstitutions.length === 0 && equivalences && (
        <div className="flex flex-col items-center gap-3 py-16 text-center animate-fade-up">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <ArrowLeftRight className="h-7 w-7 text-muted-foreground" />
          </div>
          <div>
            <p className="font-display text-xl text-foreground">Nenhuma equivalência</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {debouncedSubstitutionSearch
                ? `Nenhum equivalente encontrado para "${debouncedSubstitutionSearch}"`
                : groupFilter !== 'all'
                  ? 'Tente remover o filtro de grupo'
                  : 'Não há substitutos válidos para este alimento'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EquivalencePage() {
  return (
    <Suspense>
      <EquivalenceContent />
    </Suspense>
  );
}
