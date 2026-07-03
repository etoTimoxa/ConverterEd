import { FiRepeat } from 'react-icons/fi';

export default function SwapButton({ onClick }) {
  return (
    <button
      type="button"
      className="swap-btn"
      onClick={onClick}
      aria-label="Поменять единицы местами"
      title="Поменять местами"
    >
      <FiRepeat />
    </button>
  );
}
