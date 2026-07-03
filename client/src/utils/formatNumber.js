export function formatNumber(value, precision = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return '—';
  if (!Number.isFinite(value)) return '—';

  const category = typeof precision === 'number' ? precision : 2;

  if (Math.abs(value) >= 1e12 || (Math.abs(value) < 0.0001 && value !== 0)) {
    return value.toExponential(category);
  }

  const rounded = Number(value.toFixed(category));
  return new Intl.NumberFormat('ru-RU', {
    maximumFractionDigits: category,
    minimumFractionDigits: 0,
  }).format(rounded);
}

export function parseInputValue(str) {
  if (str === '' || str === '-') return null;
  const normalized = str.replace(',', '.').replace(/\s/g, '');
  const num = parseFloat(normalized);
  return Number.isNaN(num) ? null : num;
}

export function formatCopyText(value, unit) {
  const short = unit?.short || unit?.abbr || '';
  return `${value} ${short}`.trim();
}
