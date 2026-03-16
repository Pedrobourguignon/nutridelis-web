export enum FoodGroup {
  CARBOHYDRATE = 'CARBOHYDRATE',
  PROTEIN = 'PROTEIN',
  FAT = 'FAT',
  FREE_VEGETABLE = 'FREE_VEGETABLE',
}

export enum FoodState {
  RAW = 'RAW',
  COOKED = 'COOKED',
  INDUSTRIALIZED = 'INDUSTRIALIZED',
}

export interface FoodSummary {
  id: string;
  displayName: string;
  category: string | null;
  foodGroup: FoodGroup | null;
  isFruit: boolean;
  isFodmap: boolean;
  energyKcal: number;
  protein: number;
  carbohydrate: number;
  lipids: number;
}

export interface FoodNutrientDetail {
  nutrientName: string;
  unit: string;
  value: number;
}

export interface FoodDetail {
  id: string;
  sourceName: string;
  displayName: string;
  category: string | null;
  foodGroup: FoodGroup | null;
  state: FoodState | null;
  isFruit: boolean;
  isFodmap: boolean;
  tacoId: number | null;
  nutrients: FoodNutrientDetail[];
}

export interface FoodCategory {
  name: string;
  slug: string;
  foodCount: number;
}
