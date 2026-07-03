import { FiClock, FiTrash2 } from 'react-icons/fi';
import { conversions } from '../data/conversions';
import { formatNumber } from '../utils/formatNumber';

function formatTime(ts) {
  const d = new Date(ts);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  const time = d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  if (isToday) return `Сегодня, ${time}`;
  return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

export default function HistoryList({ history, onSelect, onClear, precision }) {
  if (history.length === 0) {
    return (
      <div className="empty-state">
        <FiClock className="empty-icon" />
        <p>История пуста</p>
        <p className="empty-hint">Последние 20 конвертаций появятся здесь</p>
      </div>
    );
  }

  return (
    <div className="history-section">
      <div className="history-header">
        <span>{history.length} записей</span>
        <button type="button" className="text-btn danger" onClick={onClear}>
          <FiTrash2 /> Очистить
        </button>
      </div>
      <ul className="history-list">
        {history.map((item) => {
          const cat = conversions[item.categoryKey];
          const from = cat?.units[item.fromKey];
          const to = cat?.units[item.toKey];
          return (
            <li key={item.id}>
              <button
                type="button"
                className="history-item-btn full"
                onClick={() => onSelect(item)}
              >
                <span className="history-icon">{cat?.icon}</span>
                <span className="history-detail">
                  <span className="history-conversion">
                    {formatNumber(item.value, precision)} {from?.short} → {formatNumber(item.result, precision)} {to?.short}
                  </span>
                  <span className="history-meta">{formatTime(item.timestamp)}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
