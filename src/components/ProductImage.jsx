

export default function ProductImage({ product, className = 'product-image', decorative = false, priority = false }) {
  const { name, color, imageUrl } = product

  if (!imageUrl) {
    return (
      <div
        className={className}
        style={{ background: color }}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : name}
        aria-hidden={decorative || undefined}
      />
    )
  }

  return <img className={className} src={imageUrl} alt={decorative ? '' : name} loading={priority ? 'eager' : 'lazy'} />
}
