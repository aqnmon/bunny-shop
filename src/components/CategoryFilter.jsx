
export default function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="chips" role="group" aria-label="Категории">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={category === activeCategory}
          className={category === activeCategory ? 'chip chip--active' : 'chip'}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
