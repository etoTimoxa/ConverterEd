export default function UnitSelect({ units, value, onChange, id }) {
  return (
    <select
      id={id}
      className="unit-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Выбор единицы"
    >
      {Object.entries(units).map(([key, unit]) => (
        <option key={key} value={key}>
          {unit.name} ({unit.abbr})
        </option>
      ))}
    </select>
  );
}
