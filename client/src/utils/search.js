import { conversions } from '../data/conversions';

export function searchUnits(query) {
  if (!query || !query.trim()) return [];

  const q = query.toLowerCase().trim();
  const results = [];
  const seen = new Set();

  Object.entries(conversions).forEach(([catKey, category]) => {
    Object.entries(category.units).forEach(([unitKey, unit]) => {
      const searchParts = [
        unit.name,
        unit.short,
        unit.abbr,
        catKey,
        category.name,
        ...(unit.aliases || []),
      ].map((s) => s.toLowerCase());

      const searchStr = searchParts.join(' ');
      if (searchStr.includes(q)) {
        const id = `${catKey}:${unitKey}`;
        if (!seen.has(id)) {
          seen.add(id);
          results.push({
            categoryKey: catKey,
            categoryName: category.name,
            categoryIcon: category.icon,
            unitKey,
            unitName: unit.name,
            unitShort: unit.short,
            unitAbbr: unit.abbr,
            score: searchParts.some((p) => p.startsWith(q)) ? 2 : 1,
          });
        }
      }
    });
  });

  results.sort((a, b) => b.score - a.score || a.unitName.localeCompare(b.unitName, 'ru'));
  return results;
}

export function searchConversionPairs(query) {
  const units = searchUnits(query);
  const pairs = [];

  units.forEach((from) => {
    const category = conversions[from.categoryKey];
    Object.entries(category.units).forEach(([toKey, toUnit]) => {
      if (toKey === from.unitKey) return;
      pairs.push({
        categoryKey: from.categoryKey,
        categoryName: from.categoryName,
        categoryIcon: from.categoryIcon,
        fromKey: from.unitKey,
        fromName: from.unitName,
        toKey,
        toName: toUnit.name,
        label: `${from.unitName} → ${toUnit.name}`,
        score: from.score,
      });
    });
  });

  pairs.sort((a, b) => b.score - a.score);
  return pairs.slice(0, 12);
}

export function groupByCategory(items) {
  const groups = {};
  items.forEach((item) => {
    const key = item.categoryKey;
    if (!groups[key]) {
      groups[key] = {
        categoryKey: key,
        categoryName: item.categoryName,
        categoryIcon: item.categoryIcon,
        items: [],
      };
    }
    groups[key].items.push(item);
  });
  return Object.values(groups);
}
