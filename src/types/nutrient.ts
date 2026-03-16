export interface Nutrient {
  id: string;
  name: string;
  unit: string;
}

export interface MacroSummary {
  energyKcal: number;
  protein: number;
  carbohydrate: number;
  lipids: number;
  dietaryFiber: number;
}
