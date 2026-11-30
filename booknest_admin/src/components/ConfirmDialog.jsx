// Hộp xác nhận tự làm (không dùng window.confirm).
export default function ConfirmDialog({ title, message, busy = false, onConfirm, onCancel }) {
  return (
    <div className="dialog-backdrop">
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title" data-testid="confirm-dialog">
        <h2 id="confirm-title">{title}</h2>
        <p>{message}</p>
        <div className="dialog-actions">
          <button type="button" className="btn" data-testid="confirm-no" onClick={onCancel} disabled={busy}>
            Huỷ
          </button>
          <button type="button" className="btn btn-danger" data-testid="confirm-yes" onClick={onConfirm} disabled={busy}>
            {busy ? 'Đang xoá...' : 'Xoá'}
          </button>
        </div>
      </div>
    </div>
  );
}
