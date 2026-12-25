
export default function ProductSkeleton() {
  return (
    <div className="card skeleton" aria-hidden="true">
      <div className="card__image skeleton__block" />
      <div className="card__body">
        <div className="skeleton__line skeleton__block" style={{ width: '40%' }} />
        <div className="skeleton__line skeleton__block" style={{ width: '80%' }} />
        <div className="skeleton__line skeleton__block" style={{ width: '60%' }} />
      </div>
    </div>
  )
}
