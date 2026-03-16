export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface SearchParams {
  q?: string;
  page?: number;
  limit?: number;
  category?: string;
  foodGroup?: string;
}
