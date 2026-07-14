export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  function pageList() {
    const pages = []
    const windowSize = 1
    for (let p = 1; p <= totalPages; p++) {
      const isEdge = p === 1 || p === totalPages
      const isNearCurrent = Math.abs(p - page) <= windowSize
      if (isEdge || isNearCurrent) {
        pages.push(p)
      } else if (pages[pages.length - 1] !== '…') {
        pages.push('…')
      }
    }
    return pages
  }

  return (
    <nav className="home-pagination" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
      >
        ‹
      </button>

      {pageList().map((p, index) =>
        p === '…' ? (
          <span key={`ellipsis-${index}`} className="home-pagination-ellipsis">
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            className={p === page ? 'active' : ''}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
          >
            {p}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  )
}
