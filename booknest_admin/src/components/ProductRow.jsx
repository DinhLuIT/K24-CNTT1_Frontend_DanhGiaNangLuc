import { Link } from 'react-router-dom';
import { formatPrice, STATUS_LABELS } from '../utils/format.js';

// data-label dùng cho giao diện thẻ trên điện thoại (CSS ::before).
export default function ProductRow({ product, categoryName, onDelete }) {
  return (
    <tr data-testid="product-row">
      <td data-label="Tên" className="cell-name">{product.name}</td>
      <td data-label="SKU">{product.sku}</td>
      <td data-label="Danh mục">{categoryName ?? product.category}</td>
      <td data-label="Giá">{formatPrice(product.price)}</td>
      <td data-label="Tồn kho">
        {product.stock === 0 ? <span className="out-of-stock">Hết sách</span> : product.stock}
      </td>
      <td data-label="Trạng thái">
        <span data-testid="product-status" className={`badge badge-${product.status}`}>
          {STATUS_LABELS[product.status] ?? product.status}
        </span>
      </td>
      <td data-label="Thao tác">
        <div className="actions">
          <Link to={`/products/${product.id}/edit`} className="btn btn-sm" data-testid="edit-button">
            Sửa
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            data-testid="delete-button"
            onClick={() => onDelete?.(product)}
          >
            Xoá
          </button>
        </div>
      </td>
    </tr>
  );
}
