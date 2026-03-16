import { useQuery } from '@tanstack/react-query';
import { get } from '@/lib/api';
import type { FoodDetail } from '@/types/food';

export function useFoodDetail(id: string | null) {
  return useQuery({
    queryKey: ['foods', 'detail', id],
    queryFn: () => get<FoodDetail>(`/foods/${id}`),
    enabled: !!id,
  });
}
