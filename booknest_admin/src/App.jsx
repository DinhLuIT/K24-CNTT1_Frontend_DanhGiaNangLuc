// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).

import Header from "./components/Header";
import Button from "react-bootstrap/Button";

// Xoá đoạn return bên dưới khi bắt đầu làm bài.
export default function App() {
  return (
    <>
      <Header />

      <main>
        <h1>Sản phẩm</h1>

        <Button variant="danger">Danger</Button>
      </main>
    </>
  );
}
