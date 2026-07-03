import { useRef, useEffect, useCallback, useState } from 'react';
import { FiStar, FiArrowLeft } from 'react-icons/fi';
import { useConverter } from '../hooks/useConverter';
import UnitSelect from './UnitSelect';
import UnitInput from './UnitInput';
import SwapButton from './SwapButton';
import QuickTable from './QuickTable';
import { formatCopyText } from '../utils/formatNumber';

export default function ConverterPanel({
  categoryKey,
  fromKey: initialFrom,
  toKey: initialTo,
  initialValue = '1',
  onBack,
  isFavorite,
  onToggleFavorite,
  onResultChange,
  precision,
}) {
  const [fromKey, setFromKey] = useState(initialFrom);
  const [toKey, setToKey] = useState(initialTo);
  const inputRef = useRef(null);

  useEffect(() => {
    setFromKey(initialFrom);
    setToKey(initialTo);
  }, [initialFrom, initialTo, categoryKey]);

  const {
    inputValue,
    setInputValue,
    numericValue,
    rawResult,
    formattedResult,
    formula,
    fromUnit,
    toUnit,
    category,
    swap,
    adjustValue,
  } = useConverter(categoryKey, fromKey, toKey, initialValue);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [categoryKey]);

  useEffect(() => {
    if (numericValue !== null && rawResult !== null) {
      onResultChange?.({
        categoryKey,
        fromKey,
        toKey,
        value: numericValue,
        result: rawResult,
      });
    }
  }, [numericValue, rawResult, categoryKey, fromKey, toKey, onResultChange]);

  const handleSwap = () => {
    const swapped = swap();
    setFromKey(swapped.fromKey);
    setToKey(swapped.toKey);
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        adjustValue(1);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        adjustValue(-1);
      } else if (e.ctrlKey && e.key === 'c' && document.activeElement !== inputRef.current) {
        e.preventDefault();
        const text = formatCopyText(formattedResult, toUnit);
        navigator.clipboard?.writeText(text);
      }
    },
    [adjustValue, formattedResult, toUnit]
  );

  if (!category) return null;

  const copyText = formatCopyText(formattedResult, toUnit);
  const favItem = { categoryKey, fromKey, toKey };
  const favorite = isFavorite?.(favItem);

  return (
    <div className="converter-panel" onKeyDown={handleKeyDown}>
      <header className="converter-header">
        <button type="button" className="back-btn" onClick={onBack} aria-label="Назад">
          <FiArrowLeft />
        </button>
        <div className="converter-title">
          <span className="converter-icon">{category.icon}</span>
          <h1>{category.name}</h1>
        </div>
        <button
          type="button"
          className={`favorite-btn ${favorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite?.(favItem)}
          aria-label={favorite ? 'Убрать из избранного' : 'В избранное'}
          title="В избранное"
        >
          <FiStar />
        </button>
      </header>

      <div className="converter-units-row">
        <UnitSelect
          id="from-unit"
          units={category.units}
          value={fromKey}
          onChange={setFromKey}
        />
        <SwapButton onClick={handleSwap} />
        <UnitSelect
          id="to-unit"
          units={category.units}
          value={toKey}
          onChange={setToKey}
        />
      </div>

      <div className="converter-inputs">
        <UnitInput
          id="from-value"
          label={fromUnit?.name}
          value={inputValue}
          onChange={setInputValue}
          inputRef={inputRef}
        />
        <UnitInput
          id="to-value"
          label={toUnit?.name}
          value={formattedResult}
          readOnly
          showCopy
          copyText={copyText}
        />
      </div>

      {formula && (
        <div className="formula-box">
          <span className="formula-label">Формула:</span> {formula}
        </div>
      )}

      <QuickTable
        categoryKey={categoryKey}
        fromKey={fromKey}
        toKey={toKey}
        fromUnit={fromUnit}
        toUnit={toUnit}
        precision={precision}
      />
    </div>
  );
}
