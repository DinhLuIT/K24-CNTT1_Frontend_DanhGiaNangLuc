// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).

import Header from "./components/Header";
import Button from "react-bootstrap/Button";
import Table from "react-bootstrap/Table";

// Xoá đoạn return bên dưới khi bắt đầu làm bài.
export default function App() {
  return (
    <div className="container">
      <Header />

      <main>
        <h1>Sản phẩm</h1>

        <Button className="add-button" variant="danger">
          Thêm sản phẩm
        </Button>
      </main>

      <Table hover size="sm" variant>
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
          <tr>
            <td>Mock</td>
            <td>Mock-SKU</td>
            <td>Mock-Category</td>
            <td>Mock-Price</td>
            <td>Mock-Stock</td>
            <td>Mock-Status</td>
            <td style={{ display: "flex", gap: "10px" }}>
              <Button variant="outline-secondary">Sửa</Button>
              <Button variant="outline-danger">Xóa</Button>
            </td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
