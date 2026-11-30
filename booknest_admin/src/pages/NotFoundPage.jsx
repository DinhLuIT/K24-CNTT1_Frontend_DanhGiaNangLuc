import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="state">
      <h1>Không tìm thấy trang</h1>
      <Link to="/products" className="btn">Về danh sách sản phẩm</Link>
    </div>
  );
}
