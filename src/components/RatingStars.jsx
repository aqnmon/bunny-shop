
export default function RatingStars({ score, reviewsCount }) {
  if (score == null || reviewsCount === 0) return <span className="rating__count">Нет отзывов</span>
  const filled = Math.round(score)
  return (
    <div className="rating" aria-label={`Рейтинг ${score} из 5`}>
      <span className="rating__stars" aria-hidden="true">
        {'★'.repeat(filled)}{'☆'.repeat(5 - filled)}
      </span>
      <span className="rating__count">{reviewsCount === undefined ? score : `${score} (${reviewsCount})`}</span>
    </div>
  )
}
