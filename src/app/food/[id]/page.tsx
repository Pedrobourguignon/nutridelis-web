'use client';

import { use } from 'react';
import { ArrowLeft, ArrowLeftRight, AlertTriangle, Sprout } from 'lucide-react';
import Link from 'next/link';
import { useFoodDetail } from '@/hooks/useFoodDetail';
import { NutrientTable } from '@/components/food/NutrientTable';
import { NutrientTableSkeleton } from '@/components/food/NutrientTableSkeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FOOD_GROUP_LABELS } from '@/lib/constants';
import type { FoodGroup } from '@/types/food';

export default function FoodDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: food, isLoading, isError } = useFoodDetail(id);

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-6">
        <NutrientTableSkeleton />
      </div>
    );
  }

  const getNutrientValue = (name: string) => {
    const n = food?.nutrients.find((n) => n.nutrientName === name);
    return n ? (n.value >= 100 ? Math.round(n.value) : Number(n.value.toFixed(1))) : 0;
  };

  if (isError || !food) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-6">
        <div className="flex flex-col items-center gap-4 py-16 text-center animate-fade-up">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10">
            <Sprout className="h-7 w-7 text-destructive" />
          </div>
          <p className="font-display text-xl text-foreground">Alimento não encontrado</p>
          <Link href="/">
            <Button variant="outline" className="rounded-xl">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar à busca
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground animate-fade-in"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar
      </Link>

      <div className="animate-fade-up">
        <h1 className="font-display text-3xl text-foreground">{food.displayName}</h1>

        <div className="mt-3 flex flex-wrap gap-2">
          {food.category && (
            <Badge variant="secondary" className="rounded-full">{food.category}</Badge>
          )}
          {food.foodGroup && (
            <Badge variant="outline" className="rounded-full">
              {FOOD_GROUP_LABELS[food.foodGroup as FoodGroup] ?? food.foodGroup}
            </Badge>
          )}
          {food.state && (
            <Badge variant="outline" className="rounded-full">
              {food.state === 'RAW' ? 'Cru' : food.state === 'COOKED' ? 'Cozido' : 'Industrializado'}
            </Badge>
          )}
          {food.isFruit && (
            <Badge className="rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20">
              Fruta
            </Badge>
          )}
        </div>
      </div>

      {/* Macro summary pills */}
      <div className="mt-4 flex flex-wrap gap-2 animate-fade-up" style={{ animationDelay: '100ms' }}>
        <span className="macro-pill macro-kcal text-sm">{getNutrientValue('energy_kcal')} kcal</span>
        <span className="macro-pill macro-carb text-sm">C {getNutrientValue('carbohydrate')}g</span>
        <span className="macro-pill macro-protein text-sm">P {getNutrientValue('protein')}g</span>
        <span className="macro-pill macro-fat text-sm">G {getNutrientValue('lipids')}g</span>
      </div>

      {food.isFodmap && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/5 p-4 text-sm animate-scale-in">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-amber-500/15">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
          </div>
          <div>
            <p className="font-medium text-amber-700 dark:text-amber-400">Alto potencial FODMAP</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Se você tem sensibilidade digestiva, consulte um nutricionista.
            </p>
          </div>
        </div>
      )}

      {/* Nutrient table */}
      <div className="mt-8 animate-fade-up" style={{ animationDelay: '150ms' }}>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-display text-xl text-foreground">Informação Nutricional</h2>
          <span className="text-xs text-muted-foreground">por 100g</span>
        </div>
        <NutrientTable nutrients={food.nutrients} />
      </div>

      {/* CTA */}
      <div className="mt-8 animate-fade-up" style={{ animationDelay: '200ms' }}>
        <Link href={`/equivalence?foodId=${food.id}`}>
          <Button className="w-full rounded-2xl py-6 text-base font-medium shadow-lg shadow-primary/20 transition-shadow hover:shadow-xl hover:shadow-primary/25" size="lg">
            <ArrowLeftRight className="mr-2 h-5 w-5" />
            Encontrar Equivalentes
          </Button>
        </Link>
      </div>

      {food.sourceName !== food.displayName && (
        <p className="mt-6 text-center text-xs text-muted-foreground/50">
          Nome TACO: {food.sourceName}
        </p>
      )}
    </div>
  );
}
