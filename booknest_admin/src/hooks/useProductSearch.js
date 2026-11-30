import { useEffect, useState } from 'react';
import axios from 'axios';
import api from '../api/axiosClient.js';
import { getErrorMessage } from '../utils/format.js';

// Bản sửa của src/ai/useProductSearch_ai.js (Mục 4.3.4c).
// Mỗi lần tham số đổi, effect cũ được dọn dẹp và gọi controller.abort():
// request cũ bị huỷ nên kết quả về muộn không thể ghi đè danh sách của từ khoá mới.
export default function useProductSearch({ q = '', category = '', status = '', page = 1, limit = 8 }) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    // Chỉ gửi tham số có giá trị để URL request gọn.
    const params = { page, limit };
    if (q) params.q = q;
    if (category) params.category = category;
    if (status) params.status = status;

    setLoading(true);
    setError(null);

    api
      .get('/products', { params, signal: controller.signal })
      .then((res) => {
        setData(res.data.data);
        setTotal(res.data.total);
        setLoading(false);
      })
      .catch((err) => {
        if (axios.isCancel(err)) return; // request cũ do chính mình huỷ: bỏ qua
        setError(getErrorMessage(err));
        setLoading(false);
      });

    return () => controller.abort();
  }, [q, category, status, page, limit, reloadKey]);

  const reload = () => setReloadKey((k) => k + 1);

  return { data, total, loading, error, reload };
}
