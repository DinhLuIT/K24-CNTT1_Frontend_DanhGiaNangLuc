import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api from "../api/axiosClient.js";
import ProductTable from "../components/ProductTable.jsx";
import ProductFilters from "../components/ProductFilters.jsx";
import Pagination from "../components/Pagination.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import useProductSearch from "../hooks/useProductSearch.js";
// import useProductSearch from "../ai/useProductSearch_ai.js";
import useCategories from "../hooks/useCategories.js";
import useDebounce from "../hooks/useDebounce.js";
import { useToast } from "../context/ToastContext.jsx";
import { getErrorMessage } from "../utils/format.js";

const LIMIT = 8;

// page trên URL không hợp lệ (page=-3, page=abc) -> 1
function parsePage(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 ? n : 1;
}

export default function ProductListPage() {
  // URL là nguồn dữ liệu duy nhất cho từ khoá, bộ lọc, trang (Mục 4.3.3).
  const [searchParams, setSearchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim();
  const category = searchParams.get("category") ?? "";
  const status = searchParams.get("status") ?? "";
  const page = parsePage(searchParams.get("page"));

  const { categories, categoryNames } = useCategories();
  const { data, total, loading, error, reload } = useProductSearch({
    q,
    category,
    status,
    page,
    limit: LIMIT,
  });
  const showToast = useToast();

  // Ô tìm kiếm có state riêng để gõ mượt; chỉ ghi lên URL sau 500 ms ngừng gõ.
  const [keyword, setKeyword] = useState(searchParams.get("q") ?? "");
  const debouncedKeyword = useDebounce(keyword, 500);

  // Đổi query string, xoá tham số rỗng. resetPage: đổi từ khoá/bộ lọc thì về trang 1.
  function updateParams(changes, { resetPage = true, replace = false } = {}) {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      if (value === "" || value === null || value === undefined)
        next.delete(key);
      else next.set(key, String(value));
    });
    if (resetPage) next.delete("page");
    setSearchParams(next, { replace });
  }

  // Sau khi ngừng gõ: ghi từ khoá lên URL (chỉ khi khác URL hiện tại).
  useEffect(() => {
    const trimmed = debouncedKeyword.trim();
    if (trimmed !== q) updateParams({ q: trimmed });
    // Chỉ chạy khi từ khoá đã debounce đổi; không phụ thuộc q để Back/Forward không bị ghi đè.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedKeyword]);

  // Back/Forward hoặc mở URL: đồng bộ ô tìm kiếm theo URL.
  useEffect(() => {
    setKeyword((current) => (current.trim() === q ? current : q));
  }, [q]);

  const totalPages = Math.max(1, Math.ceil(total / LIMIT));

  // page=999 vượt quá số trang: chuyển về trang cuối (thay mục lịch sử hiện tại).
  useEffect(() => {
    if (!loading && !error && total > 0 && page > totalPages) {
      updateParams({ page: totalPages }, { resetPage: false, replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, error, total, page, totalPages]);

  // Xoá sản phẩm
  const [deleting, setDeleting] = useState(null); // sản phẩm đang chờ xác nhận
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  async function confirmDelete() {
    setBusy(true);
    setActionError("");
    try {
      await api.delete(`/products/${deleting.id}`);
      showToast(`Đã xoá sản phẩm "${deleting.name}"`);
      reload();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setBusy(false);
      setDeleting(null);
    }
  }

  let content;
  if (loading) {
    content = (
      <p className="state" data-testid="loading">
        Đang tải danh sách sản phẩm...
      </p>
    );
  } else if (error) {
    content = (
      <div
        className="state state-error"
        data-testid="error-message"
        role="alert"
      >
        <p>Không tải được danh sách: {error}</p>
        <button
          type="button"
          className="btn"
          data-testid="retry-button"
          onClick={reload}
        >
          Thử lại
        </button>
      </div>
    );
  } else if (data.length === 0) {
    content = (
      <p className="state" data-testid="empty-state">
        Không có sản phẩm nào.
      </p>
    );
  } else {
    content = (
      <>
        <ProductTable
          products={data}
          categoryNames={categoryNames}
          onDelete={setDeleting}
        />
        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={(p) => updateParams({ page: p }, { resetPage: false })}
        />
      </>
    );
  }

  return (
    <>
      <div className="toolbar">
        <h1>Sản phẩm</h1>
        <Link
          to="/products/new"
          className="btn btn-primary"
          data-testid="add-button"
        >
          Thêm sản phẩm
        </Link>
      </div>

      <ProductFilters
        keyword={keyword}
        category={category}
        status={status}
        categories={categories}
        onKeywordChange={setKeyword}
        onFilterChange={(key, value) => updateParams({ [key]: value })}
      />

      {actionError && (
        <p className="form-error" role="alert">
          {actionError}
        </p>
      )}

      {content}

      {deleting && (
        <ConfirmDialog
          title="Xoá sản phẩm?"
          message={`Bạn có chắc muốn xoá "${deleting.name}"? Thao tác này không thể hoàn tác.`}
          busy={busy}
          onConfirm={confirmDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </>
  );
}
