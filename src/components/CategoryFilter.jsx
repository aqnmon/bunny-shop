import Icon from './Icon.jsx'

export default function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="category-select">
      <select name="category" aria-label="Категория" value={activeCategory} onChange={(event) => onChange(event.target.value)}>
        {categories.map((category) => (
          <option key={category} value={category}>{category === 'Все' ? 'Все категории' : category}</option>
        ))}
      </select>
      <Icon name="chevron-down" size={16} />
    </div>
  )
}