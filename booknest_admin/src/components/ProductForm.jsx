import { useState } from 'react';
import validateProduct from '../utils/validateProduct.js';
import { getErrorMessage } from '../utils/format.js';

const EMPTY = { name: '', sku: '', category: '', price: '', stock: '', status: 'active' };

// Dùng chung cho thêm (/products/new) và sửa (/products/:id/edit).
// onSubmit(values) trả về Promise; nếu ném lỗi axios thì form hiển thị lỗi của server.
export default function ProductForm({ initialValues, categories, submitLabel = 'Lưu', onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY, ...initialValues });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (saving) return; // chặn bấm liên tiếp

    const found = validateProduct(form);
    setErrors(found);
    setFormError('');
    if (Object.keys(found).length > 0) return; // sai dữ liệu: không gọi API

    setSaving(true);
    try {
      await onSubmit({
        name: form.name.trim(),
        sku: form.sku,
        category: form.category,
        price: Number(form.price),
        stock: Number(form.stock),
        status: form.status,
      });
      // Thành công: trang cha sẽ điều hướng, component bị gỡ nên không setSaving nữa.
    } catch (err) {
      const field = err.response?.data?.field;
      if (field) setErrors({ [field]: getErrorMessage(err) }); // 400/409: lỗi đúng trường, giữ dữ liệu
      else setFormError(getErrorMessage(err));
      setSaving(false);
    }
  }

  const fieldError = (name) =>
    errors[name] && (
      <p className="field-error" data-testid={`field-error-${name}`}>
        {errors[name]}
      </p>
    );

  return (
    <form className="product-form" data-testid="product-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Tên sản phẩm</label>
        <input id="name" name="name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} />
        {fieldError('name')}
      </div>

      <div className="field">
        <label htmlFor="sku">SKU</label>
        <input id="sku" name="sku" placeholder="AB-12345" value={form.sku} onChange={handleChange} aria-invalid={!!errors.sku} />
        {fieldError('sku')}
      </div>

      <div className="field">
        <label htmlFor="category">Danh mục</label>
        <select id="category" name="category" value={form.category} onChange={handleChange} aria-invalid={!!errors.category}>
          <option value="">-- Chọn danh mục --</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        {fieldError('category')}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="price">Giá (đ)</label>
          <input id="price" name="price" type="number" value={form.price} onChange={handleChange} aria-invalid={!!errors.price} />
          {fieldError('price')}
        </div>
        <div className="field">
          <label htmlFor="stock">Tồn kho</label>
          <input id="stock" name="stock" type="number" value={form.stock} onChange={handleChange} aria-invalid={!!errors.stock} />
          {fieldError('stock')}
        </div>
      </div>

      <div className="field">
        <label htmlFor="status">Trạng thái</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option value="active">Đang phát hành</option>
          <option value="inactive">Ngừng phát hành</option>
        </select>
        {fieldError('status')}
      </div>

      {formError && <p className="form-error" role="alert">{formError}</p>}

      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>Huỷ</button>
        <button type="submit" className="btn btn-primary" data-testid="submit-button" disabled={saving}>
          {saving ? 'Đang lưu...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
