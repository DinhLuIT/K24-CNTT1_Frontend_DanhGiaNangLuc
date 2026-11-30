# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 02
- **Họ tên:** Lu Nhựt Đình
- **Lớp:** HCM-KS24-CNTT1
- **Link repository:** https://github.com/DinhLuIT/K24-CNTT1_Frontend_DanhGiaNangLuc
- **Hệ điều hành (Windows/macOS):** macOS
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):**
- **Phiên bản Node.js (gõ `node -v`):** v24.11.0

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [x] 4.1.1. Bố cục trang
- [x] 4.1.2. Bảng sản phẩm
- [x] 4.1.3. Định dạng dữ liệu
- [x] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin.

- [x] 4.2.1. Tải danh sách
- [x] 4.2.2. Form thêm sản phẩm
- [x] 4.2.3. Gửi form
- [x] 4.2.4. Sửa sản phẩm
- [x] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [x] 4.3.1. Tìm kiếm và lọc
- [x] 4.3.2. Phân trang
- [x] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

<!-- BẢN NHÁP do AI soạn từ kết quả em đã thao tác – em đọc lại, sửa theo lời mình rồi xoá dòng này -->

Các bước thao tác:

```text
1. Trong src/pages/ProductListPage.jsx, tạm đổi import useProductSearch sang src/ai/useProductSearch_ai.js.
2. Cửa sổ 1 chạy: npm run api:cham (từ khoá bắt đầu bằng "tieu" trễ 2,5 giây, từ khoá khác trễ 0,1 giây).
   Cửa sổ 2 chạy: npm run dev, mở http://localhost:5173/products, mở DevTools > tab Network.
3. Gõ "tieu" vào ô tìm kiếm, dừng khoảng 1 giây cho request q=tieu được gửi đi.
4. Trong lúc request q=tieu còn đang chờ, xoá ô tìm kiếm và gõ "tru", rồi đợi vài giây.
```

Kết quả hiển thị:

```text
- Ô tìm kiếm và URL là "tru". Bảng lúc đầu hiện đúng các sách "Truyện tranh ...",
  nhưng khoảng 2 giây sau bị thay bằng các sách "Tiểu thuyết ..." (kết quả của "tieu").
- Tab Network: cả hai request q=tieu và q=tru đều trả 200; request q=tru về trước,
  request q=tieu về sau cùng.
- Danh sách không khớp với từ khoá đang hiển thị trong ô tìm kiếm.
```

Kết quả đúng:

```text
- Bảng chỉ hiển thị sản phẩm khớp từ khoá mới nhất "tru" (các sách "Truyện tranh ...") và giữ nguyên như vậy.
- Request q=tieu đã lỗi thời phải bị huỷ (Network hiện "canceled") hoặc kết quả của nó bị bỏ qua.
- Đổi lại import sang src/hooks/useProductSearch.js và làm lại các bước trên thì đúng như vậy:
  request q=tieu hiện (canceled), bảng giữ danh sách của "tru".
```

#### b) Vì sao hook hiển thị sai

<!-- BẢN NHÁP do AI soạn – em viết lại bằng lời mình rồi xoá dòng này -->

Mỗi lần từ khoá đổi, `useEffect` trong hook gửi một request mới nhưng không có hàm cleanup để huỷ request cũ (không dùng `AbortController`), cũng không kiểm tra response trả về thuộc từ khoá nào. Vì request "tieu" chậm 2,5 giây còn "tru" chỉ 0,1 giây, response "tieu" về sau cùng và gọi `setData` ghi đè danh sách của "tru": response nào về sau thì thắng (race condition), chứ không phải request mới nhất.

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI                                                                                                     | Đoạn mã hoặc ý AI đưa ra (file)                                                                                                                                                                                                                                                                                                                     | Quyết định (giữ/sửa/loại bỏ) | Lý do                                                                                                                             | Bằng chứng kiểm chứng (chạy thử gì, kết quả)                                                                                                                                                      |
| --- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | (Claude Code, tóm tắt đúng ý câu lệnh đã gửi) "Trang danh sách sản phẩm (React + axios) bị lỗi trắng trang khi chuyển từ dữ liệu mẫu sang gọi API ở Mục 4.2.1. Hãy xác định nguyên nhân và sửa lỗi, tổ chức lại cấu trúc dự án (pages, components, hooks, context, utils) đáp ứng yêu cầu đề, và lập kế hoạch hoàn thành các mục còn lại." | Chỉ ra 2 lỗi: (1) `App.jsx` truyền `products.data` trong khi `getProducts()` đã trả về mảng → `undefined.map` làm trắng trang; (2) em đã sửa `src/api/axiosClient.js` (file không sửa: đổi `baseURL`, thêm `getProducts`). AI khôi phục `axiosClient.js` về bản gốc, chuyển việc gọi API sang hook/page                                             | Giữ                          | Đúng nguyên nhân lỗi; file `axiosClient.js` đề cấm sửa nên phải trả về gốc và gọi `api` từ nơi khác                               | `git status` không còn thay đổi ở `axiosClient.js`; `npm run tu-kiem-tra` đạt 3/3; `npx vite build` thành công; `curl localhost:5173/api/products?page=1&limit=8` qua proxy trả `{ data, total }` |
| 2   | (cùng câu lệnh ở lần 1 – AI đưa ra trong cùng lượt trả lời)                                                                                                          | Hook `src/hooks/useProductSearch.js`: mỗi lần tham số đổi tạo `AbortController` mới, cleanup gọi `controller.abort()`, bỏ qua lỗi `axios.isCancel(err)`, deps chỉ gồm giá trị nguyên thuỷ `q, category, status, page, limit, reloadKey`, trả thêm `reload()` cho nút Thử lại                                                                        | Giữ                          | Sửa đúng lỗi của `useProductSearch_ai.js`: request cũ không bị huỷ nên response về muộn ghi đè danh sách của từ khoá mới          | Chạy API ở chế độ chậm (`--mode cham`, bật nhật ký request của mock), render hook với `q="tieu"` rồi sau 300 ms đổi sang `q="tru"`, chờ 3,5 s. **Hook AI:** nhật ký server có 2 request, cả hai đều trả về (không huỷ); bảng cuối cùng hiện 8 sản phẩm "Tiểu thuyết Hoa Sữa Pro, Tiểu thuyết Đêm Trăng Pro…" (kết quả của "tieu") → **sai**. **Hook đã sửa:** request `q=tieu` có `aborted: true`, request `q=tru` trả về; bảng hiện "Truyện tranh Biển Xanh Pro, Truyện tranh Hiệp Sĩ Tre Pro…" → **đúng** từ khoá mới nhất                                                                  |
| 3   | (cùng câu lệnh ở lần 1 – AI đưa ra trong cùng lượt trả lời)                                                                                                          | `src/pages/ProductListPage.jsx`: đọc `q/category/status/page` từ `useSearchParams` (URL là nguồn dữ liệu), ô tìm kiếm có state riêng + `useDebounce` 500 ms (`src/hooks/useDebounce.js`), đổi từ khoá/bộ lọc thì xoá `page` (về trang 1), `page` không hợp lệ → 1, `page` vượt số trang → trang cuối; `Pagination.jsx` hiển thị "x / y" và khoá nút | Giữ                          | Đáp ứng 4.3.1–4.3.3: chỉ gọi API sau 500 ms ngừng gõ, Back/Forward và mở thẳng URL hiển thị đúng                                  | Kiểm thử render trang thật gọi API mock: gõ "t", "ti", "tie", "tieu" cách nhau 100 ms → server chỉ nhận **1** request `{page:1, limit:8, q:"tieu"}`, URL `?q=tieu`. Gõ 3 dấu cách → request không có `q`, URL rỗng. Mở thẳng `/products?q=truyen&category=comic&status=active&page=2` → ô tìm kiếm "truyen", danh mục "comic", trạng thái "active", `page-current` "2 / 3", 8 dòng đều "Đang phát hành", request gửi đúng 5 tham số. Trang 1 → Sau → `?page=2` "2 / 15"; chọn comic → `?category=comic` "1 / 3" (về trang 1); Sau → "2 / 3"; Back → "1 / 3"; Back → `?page=2` "2 / 15", danh mục "Tất cả"; Forward → comic "1 / 3". `page-prev` khoá ở trang 1. `?page=999` → tự chuyển `?page=15`, "15 / 15", `page-next` khoá; `?page=-3` → "1 / 15"                                                     |
| 4   | (cùng câu lệnh ở lần 1 – AI đưa ra trong cùng lượt trả lời)                                                                                                          | Gỡ `bootstrap`, `react-bootstrap` (`package.json`, `package-lock.json`), viết lại giao diện bằng CSS thuần trong `src/App.css` theo mockup; dưới 768px bảng chuyển thành thẻ bằng `td::before { content: attr(data-label) }`                                                                                                                        | Giữ                          | CSS của bootstrap chưa từng được import nên component react-bootstrap không có style; bỏ thư viện thừa, giao diện bám đúng mockup | `grep -rn bootstrap src` không còn kết quả; `npm run tu-kiem-tra` đạt 3/3, `npx vite build` thành công. Chụp màn hình bằng Chrome headless: 1280px hiển thị bảng 7 cột giống `desktop.png`, giá "38.000 ₫", "Hết sách" màu đỏ, phân trang "1 / 15"; trong iframe rộng 375px, header, nút "Thêm sản phẩm" và các ô lọc nằm gọn, không tràn ngang; dưới 768px mỗi sản phẩm là một thẻ, các ô xếp dọc. ✏️ EM XÁC NHẬN: DevTools 375px khi đã tải xong danh sách → …                                                              |
| 5   | (Claude Code, tóm tắt đúng ý câu lệnh đã gửi) "Em đã tự thao tác tái hiện lỗi của hook AI với `npm run api:cham`. Hãy soạn nháp ý a, b của Mục 4.3.4 từ kết quả đó để em kiểm tra và chỉnh sửa, và soạn bộ câu hỏi vấn đáp kèm trả lời." | Bản nháp ý a (các bước, kết quả hiển thị, kết quả đúng) và ý b (nguyên nhân: không huỷ request cũ, response về sau ghi đè) trong `bai_lam.md` | Sửa | Em đối chiếu với những gì đã thấy trên trang và tab Network khi tự thao tác, rồi viết lại bằng lời của em | Tự thao tác: hook AI → ô ghi "tru" nhưng bảng hiện sách "Tiểu thuyết…", Network thấy `q=tieu` về sau `q=tru`; hook đã sửa → `q=tieu` (canceled), bảng giữ kết quả "tru" |

## Ghi chú (không tính điểm)

- **Từ khoá chỉ có khoảng trắng:** từ khoá được `trim()` trước khi ghi lên URL và gửi API; chuỗi rỗng sau khi trim thì xoá tham số `q` (coi như không tìm kiếm).
- **`page` không hợp lệ (`page=-3`, `page=0`, `page=abc`, `page=1.5`):** hàm `parsePage` trong `ProductListPage.jsx` chỉ nhận số nguyên ≥ 1, còn lại coi là trang 1.
- **`page` vượt quá số trang (`page=999`):** sau khi tải xong, nếu `page > totalPages` thì thay URL (`replace`, không thêm mục lịch sử) bằng trang cuối.
- **Xoá sản phẩm cuối cùng của trang cuối:** danh sách tải lại, trang hiện tại vượt số trang nên tự lùi về trang cuối mới.
- **Back/Forward:** URL là nguồn dữ liệu duy nhất; ô tìm kiếm tự đồng bộ theo `q` trên URL, effect debounce chỉ ghi URL khi từ khoá thật sự đổi nên không ghi đè lịch sử.
- **Bấm lưu nhiều lần:** nút lưu `disabled` khi đang chờ và `handleSubmit` thoát sớm nếu đang lưu → chỉ một request POST/PUT.
- **Sửa sản phẩm không tồn tại (`/products/99999/edit`):** API trả 404 → hiển thị "Không tìm thấy sản phẩm" kèm nút về danh sách.
- **Request cũ khi đổi tham số hoặc rời trang:** huỷ bằng `AbortController`, lỗi huỷ (`axios.isCancel`) được bỏ qua, không ghi state.
