import { useQuery } from '@tanstack/react-query';
import { get } from '@/lib/api';
import type { EquivalenceResult } from '@/types/equivalence';

interface UseEquivalencesParams {
  foodId: string | null;
  portionGrams: number;
  enabled?: boolean;
}

export function useEquivalences({ foodId, portionGrams, enabled = true }: UseEquivalencesParams) {
  return useQuery({
    queryKey: ['equivalences', foodId, portionGrams],
    queryFn: () =>
      get<EquivalenceResult>(`/foods/${foodId}/equivalences`, {
        portion: portionGrams,
      }),
    enabled: enabled && !!foodId && portionGrams > 0,
  });
}
