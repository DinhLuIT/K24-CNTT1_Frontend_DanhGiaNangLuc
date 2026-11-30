const priceFormatter = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });

// 135000 -> "135.000 ₫"
export function formatPrice(value) {
  return priceFormatter.format(value);
}

export const STATUS_LABELS = {
  active: 'Đang phát hành',
  inactive: 'Ngừng phát hành',
};

// Lấy message lỗi từ server, nếu không có thì dùng message của axios.
export function getErrorMessage(err) {
  return err.response?.data?.message ?? err.message ?? 'Có lỗi xảy ra';
}
