import CategoryCard from './CategoryCard';
import { conversions, CATEGORY_KEYS } from '../data/conversions';

export default function CategoryGrid({ onSelectCategory }) {
  return (
    <section className="category-grid-section">
      <h2 className="section-title">Все категории</h2>
      <div className="category-grid">
        {CATEGORY_KEYS.map((key) => {
          const cat = conversions[key];
          const unitCount = Object.keys(cat.units).length;
          return (
            <CategoryCard
              key={key}
              categoryKey={key}
              name={cat.name}
              icon={cat.icon}
              unitCount={unitCount}
              onClick={() => onSelectCategory(key)}
            />
          );
        })}
      </div>
    </section>
  );
}
