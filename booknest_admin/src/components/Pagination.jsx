export default function Pagination({ page, totalPages, onChange }) {
  return (
    <nav className="pagination" data-testid="pagination" aria-label="Phân trang">
      <button
        type="button"
        className="btn btn-sm"
        data-testid="page-prev"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
      >
        Trước
      </button>
      <span data-testid="page-current">{`${page} / ${totalPages}`}</span>
      <button
        type="button"
        className="btn btn-sm"
        data-testid="page-next"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        Sau
      </button>
    </nav>
  );
}
