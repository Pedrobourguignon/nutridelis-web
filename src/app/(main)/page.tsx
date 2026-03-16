'use client';

import { useState } from 'react';
import { FoodSearchBar } from '@/components/food/FoodSearchBar';
import { FoodCard } from '@/components/food/FoodCard';
import { FoodCardSkeleton } from '@/components/food/FoodCardSkeleton';
import { useDebounce } from '@/hooks/useDebounce';
import { useFoodSearch } from '@/hooks/useFoodSearch';
import { SEARCH_DEBOUNCE_MS, DEFAULT_PAGE_SIZE } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import { Search, Sprout } from 'lucide-react';

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(searchTerm, SEARCH_DEBOUNCE_MS);

  const { data, isLoading, isError, error } = useFoodSearch({
    query: debouncedSearch,
    page,
    limit: DEFAULT_PAGE_SIZE,
  });

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Hero section */}
      <div className="mb-8 animate-fade-up">
        <div className="mb-1 flex items-center gap-2 text-primary">
          <Sprout className="h-5 w-5" />
          <span className="text-xs font-semibold uppercase tracking-widest">Descubra</span>
        </div>
        <h1 className="font-display text-3xl text-foreground">
          Buscar Alimentos
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Explore informações nutricionais da tabela TACO
        </p>
      </div>

      <div className="mb-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
        <FoodSearchBar value={searchTerm} onChange={handleSearchChange} />
      </div>

      {isLoading && (
        <div className="space-y-3 stagger-children">
          {Array.from({ length: 5 }).map((_, i) => (
            <FoodCardSkeleton key={i} />
          ))}
        </div>
      )}

      {isError && (
        <div className="animate-scale-in rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-center text-sm text-destructive">
          Erro ao buscar alimentos. Tente novamente.
          {error instanceof Error && <p className="mt-1 text-xs opacity-70">{error.message}</p>}
        </div>
      )}

      {data && data.data.length === 0 && debouncedSearch && (
        <div className="flex flex-col items-center gap-3 py-16 text-center animate-fade-up">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted">
            <Search className="h-7 w-7 text-muted-foreground" />
          </div>
          <div>
            <p className="font-display text-xl text-foreground">Nenhum resultado</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Tente buscar por outro termo, como &quot;arroz&quot; ou &quot;frango&quot;
            </p>
          </div>
        </div>
      )}

      {data && data.data.length > 0 && (
        <>
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground animate-fade-in">
            {data.total} alimento{data.total !== 1 ? 's' : ''} encontrado{data.total !== 1 ? 's' : ''}
          </p>
          <div className="space-y-2.5 stagger-children">
            {data.data.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>

          {data.totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3 animate-fade-up">
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
              >
                Anterior
              </Button>
              <span className="text-sm font-medium text-muted-foreground">
                {data.page} <span className="text-muted-foreground/50">de</span> {data.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= data.totalPages}
              >
                Próxima
              </Button>
            </div>
          )}
        </>
      )}

      {!debouncedSearch && !isLoading && data && data.data.length > 0 && (
        <p className="mt-3 text-center text-xs text-muted-foreground/60">
          Mostrando todos os alimentos. Digite para filtrar.
        </p>
      )}
    </div>
  );
}
