export default function ProductFilters({ keyword, category, status, categories, onKeywordChange, onFilterChange }) {
  return (
    <div className="filters">
      <div className="field">
        <label htmlFor="search">Tìm kiếm</label>
        <input
          id="search"
          type="search"
          placeholder="Tên hoặc SKU"
          data-testid="search-input"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
        />
      </div>
      <div className="field">
        <label htmlFor="filter-category">Danh mục</label>
        <select
          id="filter-category"
          data-testid="category-filter"
          value={category}
          onChange={(e) => onFilterChange('category', e.target.value)}
        >
          <option value="">Tất cả</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="filter-status">Trạng thái</label>
        <select
          id="filter-status"
          data-testid="status-filter"
          value={status}
          onChange={(e) => onFilterChange('status', e.target.value)}
        >
          <option value="">Tất cả</option>
          <option value="active">Đang phát hành</option>
          <option value="inactive">Ngừng phát hành</option>
        </select>
      </div>
    </div>
  );
}
