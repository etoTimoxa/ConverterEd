import { useState, useCallback, useRef } from 'react';
import SearchBar from '../components/SearchBar';
import PopularGrid from '../components/PopularGrid';
import CategoryGrid from '../components/CategoryGrid';
import ConverterPanel from '../components/ConverterPanel';
import FavoritesList from '../components/FavoritesList';
import HistoryList from '../components/HistoryList';
import { conversions } from '../data/conversions';
import { useFavorites } from '../hooks/useFavorites';
import { useHistory } from '../hooks/useHistory';
import { usePrecision } from '../hooks/useConverter';

const TABS = [
  { id: 'home', label: 'Главная' },
  { id: 'favorites', label: 'Избранное' },
  { id: 'history', label: 'История' },
];

export default function Converter() {
  const [tab, setTab] = useState('home');
  const [view, setView] = useState('home');
  const [selection, setSelection] = useState(null);
  const [initialValue, setInitialValue] = useState('1');
  const historyTimer = useRef(null);

  const { favorites, isFavorite, toggleFavorite, removeFavorite } = useFavorites();
  const { history, addToHistory, clearHistory } = useHistory();
  const { precision, setPrecision } = usePrecision();

  const openConversion = useCallback((item, value = '1') => {
    setSelection({
      categoryKey: item.categoryKey,
      fromKey: item.fromKey,
      toKey: item.toKey,
    });
    setInitialValue(value !== undefined && value !== null ? String(value) : '1');
    setView('converter');
    setTab('home');
  }, []);

  const openCategory = useCallback((categoryKey) => {
    const cat = conversions[categoryKey];
    const keys = Object.keys(cat.units);
    openConversion({
      categoryKey,
      fromKey: keys[0],
      toKey: keys[1] || keys[0],
    });
  }, [openConversion]);

  const handleResultChange = useCallback(
    (entry) => {
      clearTimeout(historyTimer.current);
      historyTimer.current = setTimeout(() => {
        addToHistory(entry);
      }, 800);
    },
    [addToHistory]
  );

  const handleBack = () => {
    setView('home');
    setSelection(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-brand">
          <span className="brand-icon">↔</span>
          <div>
            <h1 className="app-title">Конвертер единиц</h1>
            <p className="app-subtitle">50+ категорий · работает офлайн</p>
          </div>
        </div>
        <div className="precision-control">
          <label htmlFor="precision">Точность:</label>
          <select
            id="precision"
            value={precision}
            onChange={(e) => setPrecision(Number(e.target.value))}
          >
            {[0, 1, 2, 3, 4, 6, 10].map((n) => (
              <option key={n} value={n}>
                {n} зн.
              </option>
            ))}
          </select>
        </div>
      </header>

      {view === 'home' && (
        <nav className="tab-nav" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`tab-btn ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
              {t.id === 'favorites' && favorites.length > 0 && (
                <span className="tab-badge">{favorites.length}</span>
              )}
            </button>
          ))}
        </nav>
      )}

      <main className="app-main">
        {view === 'converter' && selection && (
          <ConverterPanel
            categoryKey={selection.categoryKey}
            fromKey={selection.fromKey}
            toKey={selection.toKey}
            initialValue={initialValue}
            onBack={handleBack}
            isFavorite={isFavorite}
            onToggleFavorite={toggleFavorite}
            onResultChange={handleResultChange}
            precision={precision}
          />
        )}

        {view === 'home' && tab === 'home' && (
          <>
            <SearchBar onSelect={openConversion} />
            <PopularGrid onSelect={openConversion} />
            <CategoryGrid onSelectCategory={openCategory} />
          </>
        )}

        {view === 'home' && tab === 'favorites' && (
          <section className="tab-content">
            <h2 className="section-title">Избранное</h2>
            <FavoritesList
              favorites={favorites}
              onSelect={openConversion}
              onRemove={removeFavorite}
            />
          </section>
        )}

        {view === 'home' && tab === 'history' && (
          <section className="tab-content">
            <h2 className="section-title">История расчётов</h2>
            <HistoryList
              history={history}
              onSelect={(item) => openConversion(item, item.value)}
              onClear={clearHistory}
              precision={precision}
            />
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>Конвертер единиц измерения · все расчёты локально в браузере</p>
      </footer>
    </div>
  );
}
