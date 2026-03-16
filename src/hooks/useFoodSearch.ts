import { useQuery } from '@tanstack/react-query';
import { get } from '@/lib/api';
import type { PaginatedResponse } from '@/types/api';
import type { FoodSummary } from '@/types/food';

interface UseFoodSearchParams {
  query: string;
  page?: number;
  limit?: number;
  category?: string;
  foodGroup?: string;
  enabled?: boolean;
}

export function useFoodSearch({
  query,
  page = 1,
  limit = 20,
  category,
  foodGroup,
  enabled = true,
}: UseFoodSearchParams) {
  return useQuery({
    queryKey: ['foods', 'search', { query, page, limit, category, foodGroup }],
    queryFn: () =>
      get<PaginatedResponse<FoodSummary>>('/foods', {
        q: query || undefined,
        page,
        limit,
        category,
        foodGroup,
      }),
    enabled,
  });
}
