import ProductRow from './ProductRow.jsx';
import { categoryNames as defaultCategoryNames } from '../data/sample.js';

// categoryNames: { id: tên }. Mặc định lấy từ sample.js (Mục 4.1); trang danh sách truyền bản lấy từ API.
export default function ProductTable({ products, categoryNames = defaultCategoryNames, onDelete }) {
  return (
    <table className="product-table" data-testid="product-table">
      <thead>
        <tr>
          <th>Tên</th>
          <th>SKU</th>
          <th>Danh mục</th>
          <th>Giá</th>
          <th>Tồn kho</th>
          <th>Trạng thái</th>
          <th>Thao tác</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <ProductRow
            key={product.id}
            product={product}
            categoryName={categoryNames[product.category]}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}
