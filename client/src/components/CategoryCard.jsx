export default function CategoryCard({ name, icon, unitCount, onClick }) {
  return (
    <button type="button" className="category-card" onClick={onClick}>
      <span className="category-card-icon">{icon}</span>
      <span className="category-card-name">{name}</span>
      <span className="category-card-count">{unitCount} ед.</span>
    </button>
  );
}
