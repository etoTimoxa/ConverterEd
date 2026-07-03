import { useState, useCallback, useEffect, useMemo } from 'react';
import { convert, getConversionFormula } from '../utils/converter';
import { formatNumber, parseInputValue } from '../utils/formatNumber';
import { conversions } from '../data/conversions';
import { DEFAULT_PRECISION, STORAGE_KEYS } from '../constants';

export function usePrecision() {
  const [precision, setPrecisionState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.precision);
    return saved !== null ? Number(saved) : DEFAULT_PRECISION;
  });

  const setPrecision = useCallback((val) => {
    setPrecisionState(val);
    localStorage.setItem(STORAGE_KEYS.precision, String(val));
  }, []);

  return { precision, setPrecision };
}

export function useConverter(categoryKey, fromKey, toKey, initialValue = '') {
  const { precision } = usePrecision();
  const [inputValue, setInputValue] = useState(String(initialValue));
  const [activeField, setActiveField] = useState('from');

  const category = conversions[categoryKey];
  const fromUnit = category?.units[fromKey];
  const toUnit = category?.units[toKey];

  const numericValue = useMemo(() => parseInputValue(inputValue), [inputValue]);

  const rawResult = useMemo(() => {
    if (numericValue === null) return null;
    return convert(numericValue, fromKey, toKey, categoryKey);
  }, [numericValue, fromKey, toKey, categoryKey]);

  const formattedResult = useMemo(() => {
    if (rawResult === null) return '';
    return formatNumber(rawResult, precision);
  }, [rawResult, precision]);

  const formula = useMemo(
    () => getConversionFormula(fromKey, toKey, categoryKey),
    [fromKey, toKey, categoryKey]
  );

  const swap = useCallback(() => {
    if (rawResult !== null) {
      setInputValue(formatNumber(rawResult, precision));
    }
    return { fromKey: toKey, toKey: fromKey };
  }, [rawResult, toKey, fromKey, precision]);

  const adjustValue = useCallback((delta) => {
    setInputValue((prev) => {
      const num = parseInputValue(prev) ?? 0;
      return String(num + delta);
    });
  }, []);

  return {
    inputValue,
    setInputValue,
    numericValue,
    rawResult,
    formattedResult,
    formula,
    fromUnit,
    toUnit,
    category,
    activeField,
    setActiveField,
    swap,
    adjustValue,
    precision,
  };
}
