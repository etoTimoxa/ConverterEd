import { POPULAR_CONVERSIONS } from '../constants';
import { conversions } from '../data/conversions';

export default function PopularGrid({ onSelect }) {
  return (
    <section className="popular-section">
      <h2 className="section-title">Популярные конвертации</h2>
      <div className="popular-grid">
        {POPULAR_CONVERSIONS.map((item) => {
          const cat = conversions[item.category];
          const from = cat.units[item.from];
          const to = cat.units[item.to];
          return (
            <button
              key={`${item.category}-${item.from}-${item.to}`}
              type="button"
              className="popular-card"
              onClick={() =>
                onSelect({
                  categoryKey: item.category,
                  fromKey: item.from,
                  toKey: item.to,
                })
              }
            >
              <span className="popular-emoji">{item.emoji}</span>
              <span className="popular-label">{item.label}</span>
              <span className="popular-units">
                {from.short} → {to.short}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
