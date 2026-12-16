export default function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange
}) {
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  // Rango compacto de páginas alrededor de currentPage
  const pages = [];
  const delta = 2;
  const left = Math.max(1, currentPage - delta);
  const right = Math.min(totalPages, currentPage + delta);

  for (let p = left; p <= right; p += 1) {
    pages.push(p);
  }

  return (
    <div className="pagination-wrapper">
      <p className="pagination-summary">
        Mostrando <strong>{startItem}–{endItem}</strong> de <strong>{totalItems}</strong> libros
        (Página {currentPage} de {totalPages})
      </p>

      <nav className="pagination-controls" aria-label="Paginación del catálogo">
        <button
          type="button"
          className="pagination-btn"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          Anterior
        </button>

        {left > 1 && (
          <>
            <button
              type="button"
              className="pagination-btn"
              onClick={() => onPageChange(1)}
            >
              1
            </button>
            {left > 2 && <span className="pagination-dots">…</span>}
          </>
        )}

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={`pagination-btn ${page === currentPage ? 'is-active' : ''}`}
            aria-current={page === currentPage ? 'page' : undefined}
            onClick={() => onPageChange(page)}
          >
            {page}
          </button>
        ))}

        {right < totalPages && (
          <>
            {right < totalPages - 1 && <span className="pagination-dots">…</span>}
            <button
              type="button"
              className="pagination-btn"
              onClick={() => onPageChange(totalPages)}
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          type="button"
          className="pagination-btn"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Siguiente
        </button>
      </nav>
    </div>
  );
}
