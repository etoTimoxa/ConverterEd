import { FiStar, FiTrash2 } from 'react-icons/fi';
import { conversions } from '../data/conversions';

export default function FavoritesList({ favorites, onSelect, onRemove }) {
  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <FiStar className="empty-icon" />
        <p>Нет избранных конвертаций</p>
        <p className="empty-hint">Нажмите ★ на экране конвертации, чтобы добавить</p>
      </div>
    );
  }

  return (
    <ul className="favorites-list">
      {favorites.map((fav) => {
        const cat = conversions[fav.categoryKey];
        const from = cat?.units[fav.fromKey];
        const to = cat?.units[fav.toKey];
        return (
          <li key={fav.id} className="history-item">
            <button
              type="button"
              className="history-item-btn"
              onClick={() => onSelect(fav)}
            >
              <span className="history-icon">{cat?.icon}</span>
              <span className="history-text">
                {from?.name} → {to?.name}
              </span>
              <span className="history-cat">{cat?.name}</span>
            </button>
            <button
              type="button"
              className="history-remove-btn"
              onClick={() => onRemove(fav.id)}
              aria-label="Удалить из избранного"
            >
              <FiTrash2 />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
