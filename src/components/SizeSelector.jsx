import { productSizes } from '../data/productSizes.js'

export default function SizeSelector({ value, onChange, error, compact = false, name }) {
  return (
    <div className={compact ? 'size-selector size-selector--compact' : 'size-selector'}>
      <label>
        <span>{compact ? 'Размер' : 'Выберите размер'}</span>
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={name ? `Размер: ${name}` : 'Размер'} aria-invalid={Boolean(error)}>
          <option value="">Выберите</option>
          {productSizes.map((size) => <option key={size} value={size}>{size}</option>)}
        </select>
      </label>
      {error && <p className="form-error" role="alert">Выберите размер</p>}
    </div>
  )
}
