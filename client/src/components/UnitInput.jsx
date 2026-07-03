import { useState } from 'react';
import { FiCopy, FiCheck } from 'react-icons/fi';

export default function UnitInput({
  value,
  onChange,
  readOnly = false,
  inputRef,
  onKeyDown,
  label,
  id,
  showCopy = false,
  copyText,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="unit-input-wrap">
      {label && (
        <label htmlFor={id} className="unit-input-label">
          {label}
        </label>
      )}
      <div className="unit-input-row">
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="decimal"
          className={`unit-input ${readOnly ? 'readonly' : ''}`}
          value={value}
          onChange={readOnly ? undefined : (e) => onChange(e.target.value)}
          readOnly={readOnly}
          onKeyDown={onKeyDown}
          aria-label={label}
        />
        {showCopy && (
          <button
            type="button"
            className={`copy-btn ${copied ? 'copied' : ''}`}
            onClick={handleCopy}
            aria-label="Копировать результат"
            title="Копировать (Ctrl+C)"
          >
            {copied ? <FiCheck /> : <FiCopy />}
            {copied && <span className="copy-feedback">Скопировано</span>}
          </button>
        )}
      </div>
    </div>
  );
}
