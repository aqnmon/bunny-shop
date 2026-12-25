import Icon from './Icon.jsx'

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  return (
    <nav className="pagination" aria-label="Страницы каталога">
      <p className="pagination__status" aria-live="polite">Страница {currentPage} из {totalPages}</p>
      <div className="pagination__controls">
        <button type="button" className="pagination__direction" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
          <Icon name="chevron-left" size={18} /> Назад
        </button>
        <div className="pagination__pages">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button type="button" key={page} aria-label={`Страница ${page}`} aria-current={page === currentPage ? 'page' : undefined}
              className="pagination__number" onClick={() => onPageChange(page)}>{page}</button>
          ))}
        </div>
        <button type="button" className="pagination__direction" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
          Вперёд <Icon name="chevron-right" size={18} />
        </button>
      </div>
    </nav>
  )
}

