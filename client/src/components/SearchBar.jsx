import { useState, useRef, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import { searchConversionPairs } from '../utils/search';

export default function SearchBar({ onSelect, autoFocus = true }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const results = query.trim() ? searchConversionPairs(query) : [];

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    setHighlight(0);
  }, [query]);

  const handleSelect = (item) => {
    onSelect({
      categoryKey: item.categoryKey,
      fromKey: item.fromKey,
      toKey: item.toKey,
    });
    setQuery('');
    setOpen(false);
  };

  const handleKeyDown = (e) => {
    if (!open || results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === 'Enter' && results[highlight]) {
      e.preventDefault();
      handleSelect(results[highlight]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="search-bar">
      <div className="search-input-wrap">
        <FiSearch className="search-icon" aria-hidden />
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="Поиск: дюйм, lbs, °F, галлон..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          onKeyDown={handleKeyDown}
          aria-label="Поиск конвертации"
          autoComplete="off"
        />
      </div>
      {open && results.length > 0 && (
        <ul className="search-dropdown" ref={listRef} role="listbox">
          {results.map((item, i) => (
            <li
              key={`${item.fromKey}-${item.toKey}`}
              role="option"
              aria-selected={i === highlight}
              className={`search-item ${i === highlight ? 'highlighted' : ''}`}
              onMouseDown={() => handleSelect(item)}
              onMouseEnter={() => setHighlight(i)}
            >
              <span className="search-item-icon">{item.categoryIcon}</span>
              <span className="search-item-label">{item.label}</span>
              <span className="search-item-cat">{item.categoryName}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
