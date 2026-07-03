export const DEFAULT_PRECISION = 2;
export const MAX_HISTORY = 20;
export const STORAGE_KEYS = {
  favorites: 'converter_favorites',
  history: 'converter_history',
  precision: 'converter_precision',
};

export const POPULAR_CONVERSIONS = [
  { from: 'inch', to: 'centimeter', category: 'length', emoji: '📏', label: 'Дюймы → Сантиметры' },
  { from: 'pound', to: 'kilogram', category: 'weight', emoji: '⚖️', label: 'Фунты → Килограммы' },
  { from: 'fahrenheit', to: 'celsius', category: 'temperature', emoji: '🌡', label: 'Фаренгейты → Цельсии' },
  { from: 'gallon_us', to: 'liter', category: 'volume', emoji: '🥛', label: 'Галлоны → Литры' },
  { from: 'foot', to: 'meter', category: 'length', emoji: '📐', label: 'Футы → Метры' },
  { from: 'ounce', to: 'gram', category: 'weight', emoji: '🏋️', label: 'Унции → Граммы' },
  { from: 'shoe_us_m', to: 'shoe_eu', category: 'shoe', emoji: '👟', label: 'Размер обуви US → EU' },
  { from: 'mile', to: 'kilometer', category: 'length', emoji: '🚗', label: 'Мили → Километры' },
];

export const QUICK_TABLE_VALUES = [1, 5, 10, 20, 50, 100];
