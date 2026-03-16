'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { FoodSummary } from '@/types/food';

interface EquivalenceContextValue {
  anchorFood: FoodSummary | null;
  portionGrams: number;
  selectAnchorFood: (food: FoodSummary) => void;
  setPortionGrams: (grams: number) => void;
  clearAnchor: () => void;
}

const EquivalenceContext = createContext<EquivalenceContextValue | null>(null);

const DEFAULT_PORTION = 100;

export function EquivalenceProvider({ children }: { children: ReactNode }) {
  const [anchorFood, setAnchorFood] = useState<FoodSummary | null>(null);
  const [portionGrams, setPortionGrams] = useState(DEFAULT_PORTION);

  const selectAnchorFood = useCallback((food: FoodSummary) => {
    setAnchorFood(food);
    setPortionGrams(DEFAULT_PORTION);
  }, []);

  const clearAnchor = useCallback(() => {
    setAnchorFood(null);
    setPortionGrams(DEFAULT_PORTION);
  }, []);

  return (
    <EquivalenceContext.Provider
      value={{ anchorFood, portionGrams, selectAnchorFood, setPortionGrams, clearAnchor }}
    >
      {children}
    </EquivalenceContext.Provider>
  );
}

export function useEquivalenceContext() {
  const context = useContext(EquivalenceContext);
  if (!context) {
    throw new Error('useEquivalenceContext must be used within an EquivalenceProvider');
  }
  return context;
}
