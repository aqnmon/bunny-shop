export default function QuantityControl({ value, onChange, min = 1, label = 'Количество' }) {
  return (
    <div className="quantity-control" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Уменьшить количество">−</button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Увеличить количество">+</button>
    </div>
  )
}

