import { conversions } from '../data/conversions';

const SHOE_TABLE = [
  { usM: 6, usW: 7.5, uk: 5.5, eu: 39, cm: 24.5, jp: 24.5 },
  { usM: 6.5, usW: 8, uk: 6, eu: 39.5, cm: 25, jp: 25 },
  { usM: 7, usW: 8.5, uk: 6.5, eu: 40, cm: 25.5, jp: 25.5 },
  { usM: 7.5, usW: 9, uk: 7, eu: 40.5, cm: 26, jp: 26 },
  { usM: 8, usW: 9.5, uk: 7.5, eu: 41, cm: 26.5, jp: 26.5 },
  { usM: 8.5, usW: 10, uk: 8, eu: 42, cm: 27, jp: 27 },
  { usM: 9, usW: 10.5, uk: 8.5, eu: 42.5, cm: 27.5, jp: 27.5 },
  { usM: 9.5, usW: 11, uk: 9, eu: 43, cm: 28, jp: 28 },
  { usM: 10, usW: 11.5, uk: 9.5, eu: 44, cm: 28.5, jp: 28.5 },
  { usM: 10.5, usW: 12, uk: 10, eu: 44.5, cm: 29, jp: 29 },
  { usM: 11, usW: 12.5, uk: 10.5, eu: 45, cm: 29.5, jp: 29.5 },
  { usM: 11.5, usW: 13, uk: 11, eu: 46, cm: 30, jp: 30 },
  { usM: 12, usW: 13.5, uk: 11.5, eu: 46.5, cm: 30.5, jp: 30.5 },
  { usM: 12.5, usW: 14, uk: 12, eu: 47, cm: 31, jp: 31 },
  { usM: 13, usW: 14.5, uk: 12.5, eu: 48, cm: 31.5, jp: 31.5 },
  { usM: 4, usW: 5.5, uk: 3.5, eu: 36, cm: 22.5, jp: 22.5 },
  { usM: 4.5, usW: 6, uk: 4, eu: 36.5, cm: 23, jp: 23 },
  { usM: 5, usW: 6.5, uk: 4.5, eu: 37, cm: 23.5, jp: 23.5 },
  { usM: 5.5, usW: 7, uk: 5, eu: 38, cm: 24, jp: 24 },
];

const CLOTHING_TABLE = [
  { int: 'XXS', us: '0', eu: '32', uk: '4', ru: '38' },
  { int: 'XS', us: '2', eu: '34', uk: '6', ru: '40' },
  { int: 'S', us: '4-6', eu: '36-38', uk: '8-10', ru: '42-44' },
  { int: 'M', us: '8-10', eu: '40-42', uk: '12-14', ru: '46-48' },
  { int: 'L', us: '12-14', eu: '44-46', uk: '16-18', ru: '50-52' },
  { int: 'XL', us: '16-18', eu: '48-50', uk: '20-22', ru: '54-56' },
  { int: 'XXL', us: '20', eu: '52', uk: '24', ru: '58' },
  { int: '3XL', us: '22', eu: '54', uk: '26', ru: '60' },
];

const SHOE_FIELD_MAP = {
  shoe_us_m: 'usM',
  shoe_us_w: 'usW',
  shoe_uk: 'uk',
  shoe_eu: 'eu',
  shoe_cm: 'cm',
  shoe_jp: 'jp',
};

const CLOTHING_FIELD_MAP = {
  size_int: 'int',
  size_us: 'us',
  size_eu: 'eu',
  size_uk: 'uk',
  size_ru: 'ru',
};

function findClosestShoeRow(value, fromField) {
  let closest = SHOE_TABLE[0];
  let minDiff = Math.abs(SHOE_TABLE[0][fromField] - value);
  for (const row of SHOE_TABLE) {
    const diff = Math.abs(row[fromField] - value);
    if (diff < minDiff) {
      minDiff = diff;
      closest = row;
    }
  }
  return closest;
}

function findClothingRow(value, fromField) {
  const normalized = String(value).toUpperCase().trim();
  const exact = CLOTHING_TABLE.find((row) => row[fromField].toUpperCase() === normalized);
  if (exact) return exact;
  const partial = CLOTHING_TABLE.find((row) =>
    row[fromField].toUpperCase().includes(normalized) ||
    normalized.includes(row[fromField].toUpperCase())
  );
  return partial || CLOTHING_TABLE[3];
}

export function convertTemperature(value, fromAbbr, toAbbr) {
  let celsius;
  switch (fromAbbr) {
    case '°C':
      celsius = value;
      break;
    case '°F':
      celsius = (value - 32) * (5 / 9);
      break;
    case 'K':
      celsius = value - 273.15;
      break;
    default:
      return value;
  }
  switch (toAbbr) {
    case '°C':
      return celsius;
    case '°F':
      return celsius * (9 / 5) + 32;
    case 'K':
      return celsius + 273.15;
    default:
      return celsius;
  }
}

export function convertFuel(value, fromKey, toKey) {
  if (value === 0) return 0;
  let l100;
  switch (fromKey) {
    case 'l_per_100km':
      l100 = value;
      break;
    case 'km_per_l':
      l100 = 100 / value;
      break;
    case 'mpg_us':
      l100 = 235.215 / value;
      break;
    case 'mpg_uk':
      l100 = 282.481 / value;
      break;
    default:
      l100 = value;
  }
  switch (toKey) {
    case 'l_per_100km':
      return l100;
    case 'km_per_l':
      return 100 / l100;
    case 'mpg_us':
      return 235.215 / l100;
    case 'mpg_uk':
      return 282.481 / l100;
    default:
      return l100;
  }
}

export function convertShoe(value, fromKey, toKey) {
  const fromField = SHOE_FIELD_MAP[fromKey];
  const toField = SHOE_FIELD_MAP[toKey];
  if (!fromField || !toField) return value;
  const row = findClosestShoeRow(Number(value), fromField);
  return row[toField];
}

export function convertClothing(value, fromKey, toKey) {
  const fromField = CLOTHING_FIELD_MAP[fromKey];
  const toField = CLOTHING_FIELD_MAP[toKey];
  if (!fromField || !toField) return value;
  const row = findClothingRow(value, fromField);
  return row[toField];
}

export function convert(value, fromUnitKey, toUnitKey, categoryKey) {
  const category = conversions[categoryKey];
  if (!category) return NaN;

  const fromUnit = category.units[fromUnitKey];
  const toUnit = category.units[toUnitKey];
  if (!fromUnit || !toUnit) return NaN;

  if (category.specialConversion === true) {
    return convertTemperature(value, fromUnit.abbr, toUnit.abbr);
  }
  if (category.specialConversion === 'shoe') {
    return convertShoe(value, fromUnitKey, toUnitKey);
  }
  if (category.specialConversion === 'clothing') {
    return convertClothing(value, fromUnitKey, toUnitKey);
  }
  if (category.specialConversion === 'fuel') {
    return convertFuel(value, fromUnitKey, toUnitKey);
  }

  const baseValue = value * fromUnit.toBase;
  return baseValue * toUnit.fromBase;
}

export function getConversionFormula(fromUnitKey, toUnitKey, categoryKey) {
  const category = conversions[categoryKey];
  const fromUnit = category?.units[fromUnitKey];
  const toUnit = category?.units[toUnitKey];
  if (!fromUnit || !toUnit) return '';

  if (category.specialConversion === true) {
    if (fromUnit.abbr === '°F' && toUnit.abbr === '°C') {
      return '°C = (°F − 32) × 5/9';
    }
    if (fromUnit.abbr === '°C' && toUnit.abbr === '°F') {
      return '°F = °C × 9/5 + 32';
    }
    return `Через промежуточную шкалу (${fromUnit.name} → ${toUnit.name})`;
  }

  if (category.specialConversion === 'shoe') {
    return 'Таблица соответствия размеров обуви';
  }
  if (category.specialConversion === 'clothing') {
    return 'Таблица международных размеров одежды';
  }
  if (category.specialConversion === 'fuel') {
    return 'Обратная пропорция: чем выше MPG, тем ниже л/100 км';
  }

  const factor = convert(1, fromUnitKey, toUnitKey, categoryKey);
  return `1 ${fromUnit.short} = ${factor} ${toUnit.short}`;
}

export function getUnitRatio(fromUnitKey, toUnitKey, categoryKey) {
  return convert(1, fromUnitKey, toUnitKey, categoryKey);
}
