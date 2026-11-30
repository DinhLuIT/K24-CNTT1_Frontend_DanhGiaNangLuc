import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import api from '../api/axiosClient.js';
import ProductForm from '../components/ProductForm.jsx';
import useCategories from '../hooks/useCategories.js';
import { useToast } from '../context/ToastContext.jsx';
import { getErrorMessage } from '../utils/format.js';

export default function ProductEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const showToast = useToast();
  const { categories } = useCategories();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // { notFound, message }

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    api
      .get(`/products/${id}`, { signal: controller.signal })
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setError({ notFound: err.response?.status === 404, message: getErrorMessage(err) });
        setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  async function handleSubmit(values) {
    await api.put(`/products/${id}`, values);
    showToast('Đã cập nhật sản phẩm');
    navigate('/products');
  }

  let content;
  if (loading) {
    content = <p className="state" data-testid="loading">Đang tải sản phẩm...</p>;
  } else if (error) {
    content = (
      <div className="state state-error" data-testid="error-message" role="alert">
        <p>{error.notFound ? 'Không tìm thấy sản phẩm' : error.message}</p>
        <Link to="/products" className="btn">Về danh sách</Link>
      </div>
    );
  } else {
    content = (
      <ProductForm
        initialValues={{ ...product, price: String(product.price), stock: String(product.stock) }}
        categories={categories}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/products')}
      />
    );
  }

  return (
    <>
      <div className="toolbar">
        <h1>Sửa sản phẩm</h1>
      </div>
      {content}
    </>
  );
}
