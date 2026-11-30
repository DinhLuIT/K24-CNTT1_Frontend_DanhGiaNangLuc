import Button from "react-bootstrap/Button";
import Badge from "react-bootstrap/Badge";

export default function ProductRow({ product }) {
  const formatVND = (amount) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);
  };

  return (
    <tr key={product.id}>
      <td>{product.name}</td>
      <td>{product.sku}</td>
      <td>{product.category}</td>
      <td>{formatVND(product.price)}</td>
      <td>
        {product.stock === 0 ? (
          <div className="text-danger">Hết sách</div>
        ) : (
          product.stock
        )}
      </td>
      <td>
        {product.status === "active" ? (
          <Badge pill bg="success">
            Đang phát hành
          </Badge>
        ) : (
          <Badge pill bg="danger">
            Ngưng phát hành
          </Badge>
        )}
      </td>
      <td style={{ display: "flex", gap: "10px" }}>
        <Button variant="outline-secondary">Sửa</Button>
        <Button variant="outline-danger">Xóa</Button>
      </td>
    </tr>
  );
}
