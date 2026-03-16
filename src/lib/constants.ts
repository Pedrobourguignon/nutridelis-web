import { FoodGroup } from '@/types/food';

export const ATWATER_FACTORS = {
  carbohydrate: 4,
  protein: 4,
  fat: 9,
} as const;

export const EQUIVALENCE_TOLERANCE = {
  energy: 0.10,
  carbohydrate: 0.10,
  protein: 0.10,
  fat: 0.15,
} as const;

export const ANCHOR_PORTIONS = [
  {
    group: FoodGroup.CARBOHYDRATE,
    anchorFoodName: 'Arroz Cozido',
    portionGrams: 100,
    macroTargetGrams: 28,
  },
  {
    group: FoodGroup.PROTEIN,
    anchorFoodName: 'Peito de Frango',
    portionGrams: 100,
    macroTargetGrams: 31,
  },
  {
    group: FoodGroup.FAT,
    anchorFoodName: 'Azeite',
    portionGrams: 10,
    macroTargetGrams: 9,
  },
] as const;

export const MAX_SUBSTITUTION_GRAMS = 500;
export const PORTION_ROUNDING_STEP = 5;
export const MIN_ENERGY_DENSITY = 5;
export const SEARCH_DEBOUNCE_MS = 300;
export const DEFAULT_PAGE_SIZE = 20;

export const FOOD_GROUP_LABELS: Record<FoodGroup, string> = {
  [FoodGroup.CARBOHYDRATE]: 'Carboidratos',
  [FoodGroup.PROTEIN]: 'Proteínas',
  [FoodGroup.FAT]: 'Gorduras',
  [FoodGroup.FREE_VEGETABLE]: 'Vegetais Livres',
};

export const NUTRIENT_GROUPS = {
  macros: ['energy_kcal', 'protein', 'carbohydrate', 'lipids', 'dietary_fiber', 'cholesterol'],
  minerals: ['calcium', 'magnesium', 'manganese', 'phosphorus', 'iron', 'sodium', 'potassium', 'copper', 'zinc'],
  vitamins: ['retinol', 'retinol_equivalents', 'retinol_activity_equivalents', 'thiamin', 'riboflavin', 'pyridoxine', 'niacin', 'vitamin_c'],
  composition: ['moisture', 'ash', 'energy_kj'],
} as const;

export const NUTRIENT_DISPLAY_NAMES: Record<string, string> = {
  energy_kcal: 'Calorias',
  energy_kj: 'Energia (kJ)',
  protein: 'Proteínas',
  lipids: 'Gorduras',
  cholesterol: 'Colesterol',
  carbohydrate: 'Carboidratos',
  dietary_fiber: 'Fibra Alimentar',
  moisture: 'Umidade',
  ash: 'Cinzas',
  calcium: 'Cálcio',
  magnesium: 'Magnésio',
  manganese: 'Manganês',
  phosphorus: 'Fósforo',
  iron: 'Ferro',
  sodium: 'Sódio',
  potassium: 'Potássio',
  copper: 'Cobre',
  zinc: 'Zinco',
  retinol: 'Retinol',
  retinol_equivalents: 'Equiv. de Retinol',
  retinol_activity_equivalents: 'Equiv. Atividade Retinol',
  thiamin: 'Tiamina (B1)',
  riboflavin: 'Riboflavina (B2)',
  pyridoxine: 'Piridoxina (B6)',
  niacin: 'Niacina (B3)',
  vitamin_c: 'Vitamina C',
};
