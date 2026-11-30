function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="ترقيم الصفحات">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-xl border border-line bg-panel px-4 py-2 text-sm font-bold text-stone-300 transition hover:border-accent/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-stone-300"
      >
        السابق
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => onPageChange(page)}
          aria-label={`الصفحة ${page}`}
          aria-current={page === currentPage ? 'page' : undefined}
          className={`h-10 w-10 rounded-xl border text-sm font-bold transition ${
            page === currentPage
              ? 'border-accent bg-accent text-ink'
              : 'border-line bg-panel text-stone-300 hover:border-accent/60 hover:text-accent'
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-xl border border-line bg-panel px-4 py-2 text-sm font-bold text-stone-300 transition hover:border-accent/60 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-line disabled:hover:text-stone-300"
      >
        التالي
      </button>
    </nav>
  )
}

export default Pagination
