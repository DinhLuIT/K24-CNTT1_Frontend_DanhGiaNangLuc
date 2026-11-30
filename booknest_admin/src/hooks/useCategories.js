import { useEffect, useState } from 'react';
import axios from 'axios';
import api from '../api/axiosClient.js';
import { getErrorMessage } from '../utils/format.js';

// Tải danh mục từ GET /api/categories -> [{ id, name }].
export default function useCategories() {
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    api
      .get('/categories', { signal: controller.signal })
      .then((res) => setCategories(res.data))
      .catch((err) => {
        if (!axios.isCancel(err)) setError(getErrorMessage(err));
      });
    return () => controller.abort();
  }, []);

  // { novel: 'Văn học', ... } để tra tên danh mục theo id.
  const categoryNames = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  return { categories, categoryNames, error };
}
