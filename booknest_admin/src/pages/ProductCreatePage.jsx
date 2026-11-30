import { useNavigate } from 'react-router-dom';
import api from '../api/axiosClient.js';
import ProductForm from '../components/ProductForm.jsx';
import useCategories from '../hooks/useCategories.js';
import { useToast } from '../context/ToastContext.jsx';

export default function ProductCreatePage() {
  const navigate = useNavigate();
  const showToast = useToast();
  const { categories } = useCategories();

  async function handleSubmit(values) {
    await api.post('/products', values); // lỗi 400/409 được ProductForm xử lý
    showToast('Đã thêm sản phẩm');
    navigate('/products');
  }

  return (
    <>
      <div className="toolbar">
        <h1>Thêm sản phẩm</h1>
      </div>
      <ProductForm categories={categories} onSubmit={handleSubmit} onCancel={() => navigate('/products')} />
    </>
  );
}
