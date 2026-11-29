# Giải mã cấu trúc Template URD VNPT (`URD_TemURD_daotao (2).docx`)

Tài liệu này mô tả chi tiết từng phần, từng bảng và quy ước định dạng của template URD chuẩn Trung tâm Chuyển đổi số VNPT (DTC).

## 1. Cấu trúc tổng thể trang và Section

- **Khổ giấy:** A4 (`8.27in x 11.69in`).
- **Lề trang:** Trên `0.79in`, Dưới `0.79in`, Trái `1.18in`, Phải `0.79in`.
- **Font mặc định:** `Times New Roman`, cỡ chữ nội dung `13pt` (trong bảng `10pt` - `12pt`), màu chữ `#000000` hoặc `#1F3864`.
- **Kiểu bảng chuẩn:** Tiêu đề bảng nền xanh nhạt `#99CCFF`, chữ in đậm căn giữa, bật lặp tiêu đề khi sang trang (`tblHeader`), không ngắt giữa dòng (`cantSplit`), viền đơn màu xanh `#006699`.
- **Hệ thống 3 Section:**
  - **Section 0 (Trang bìa):** Header chứa bảng banner 1x2 có logo VNPT nền xanh nhạt và dòng chữ `TẬP ĐOÀN BƯU CHÍNH VIỄN THÔNG VIỆT NAM`. Không đánh số trang ở Footer.
  - **Section 1 (Quá trình thay đổi & Mục lục):** Header là bảng 2x4 (`Mã tài liệu`, `Đơn vị`, `Tên tài liệu`, `Phiên bản`) có đường kẻ dưới. Footer đánh số trang canh phải bắt đầu từ `1`.
  - **Section 2 (Nội dung chính A đến F):** Kế thừa nguyên vẹn Header 2x4 và Footer đánh số trang từ Section 1.
- **Hệ thống phân cấp tiêu đề (Multilevel Numbering có sẵn trong style):**
  - `Heading 1` (16pt, Bold, viết HOA): Đánh số `A.`, `B.`, `C.`, `D.`, `E.`, `F.`
  - `Heading 2` (14pt, Bold): Đánh số `I.`, `II.`, `III.`
  - `Heading 3` (13pt, Bold): Đánh số `1.`, `2.`, `3.`
  - `Heading 4` (13pt, Bold): Đánh số `1.1.`, `1.2.`, `2.1.`
  - `Heading 5` (13pt, Bold): Đánh số `1.1.1.`, `2.1.1.`, `2.1.2.`

## 2. Chi tiết từng phần trong tài liệu

### Trang bìa (Cover Page)

- Đơn vị chủ quản: `TRUNG TÂM CHUYỂN ĐỔI SỐ VNPT (DTC)` (14pt, căn giữa).
- Tiêu đề tài liệu (20pt, Bold, căn giữa):
  - `TÀI LIỆU ĐẶC TẢ CHI TIẾT`
  - `YÊU CẦU NGƯỜI SỬ DỤNG`
  - `<TÊN HỆ THỐNG HOẶC CHỨC NĂNG>` (viết HOA).
- **Bảng thông tin định danh (3x2, không viền):**
  - `Mã tài liệu:` `<MA_HE_THONG>_<MA_CHUC_NANG>.URD.<PHIEN_BAN>` (xóa ghi chú màu vàng mẫu).
  - `Phiên bản:` ví dụ `1.0`.
  - `Ngày hiệu lực:` định dạng `DD/MM/YYYY`.
- **Bảng phê duyệt tài liệu (5x5, header xanh):**
  - Cột: `"" | Họ và tên | Chức danh | Ngày, tháng | Ký tên`
  - 4 dòng cố định: `Soạn thảo`, `Xem xét`, `Thẩm định`, `Phê chuẩn`.

### Quá trình thay đổi (Revision History)

- Tiêu đề style `tvs-title-mini`: `QUÁ TRÌNH THAY ĐỔI`.
- **Bảng lịch sử (5 cột):** `Ngày | Phiên bản | Tình trạng | Mô tả | Tác giả`.
- Dòng khởi tạo: `<DD/MM/YYYY> | 1.0 | A | Khởi tạo tài liệu | <Tên tác giả>`.
- Ghi chú chân bảng: `* A: Thêm mới; M: Sửa đổi; D: Xóa`.

### Mục lục (Table of Contents)

- Tiêu đề: `MỤC LỤC`.
- Xóa các dòng mục lục lưu tạm cũ từ template mẫu, giữ trường TOC tự động `TOC \o "1-4" \h \z \u` và bật `w:updateFields` để Word cập nhật số trang khi mở.

### A. TỔNG QUAN (`Heading 1`)

- **A.I. Mục đích và phạm vi của tài liệu (`Heading 2`):** Gạch đầu dòng nêu mục đích xây dựng tài liệu và phạm vi điều chỉnh (phục vụ BA, lập trình viên, kiểm thử, vận hành).
- **A.II. Tài liệu liên quan (`Heading 2`):** Danh sách tài liệu tham chiếu (Figma, API doc, quy định nghiệp vụ). Nếu chưa có ghi "Không có".
- **A.III. Giải thích các thuật ngữ viết tắt (`Heading 2`):** Bảng 3 cột `STT | Thuật ngữ, từ viết tắt | Giải thích` (độ rộng gợi ý: `0.55in | 1.85in | 3.85in`).

### B. TỔNG QUAN HỆ THỐNG (`Heading 1`)

- **B.I. Mục đích hệ thống (`Heading 2`):** Gạch đầu dòng trình bày Hiện trạng -> Vấn đề cần giải quyết -> Giải pháp -> Giá trị mang lại.
- **B.II. Đối tượng người dùng của hệ thống (`Heading 2`):** Sơ đồ đối tượng (nếu có) + Bảng 4 cột `STT | Tên đối tượng | Mô tả | Tương tác với hệ thống` (độ rộng gợi ý: `0.5in | 1.25in | 1.75in | 2.75in`).

### C. QUY TRÌNH NGHIỆP VỤ VÀ PHẠM VI THAY ĐỔI (`Heading 1`)

- **C.I. Quy trình nghiệp vụ tổng thể (`Heading 2`):** Toàn cảnh bức tranh nghiệp vụ (các phân hệ chức năng, hệ thống liên kết, tác nhân tham gia), kèm sơ đồ tổng thể nếu có. Đánh mã `URD-x.y` nếu có nhiều phân hệ.
- **C.II. Quy trình nghiệp vụ chi tiết (`Heading 2`):**
  - Mỗi phân hệ là một `Heading 3` (ví dụ `Phân hệ Quản lý ... (URD-1.1)`), nêu tóm tắt chức năng và đối tượng sử dụng.
  - Mỗi luồng nghiệp vụ con là một `Heading 4`, phân vai rõ ràng (`Người dùng / Hệ thống / Hệ thống liên kết`), thể hiện biến đổi dữ liệu và điều kiện rẽ nhánh, kèm sơ đồ nếu có.

### D. YÊU CẦU CHỨC NĂNG (`Heading 1`)

#### D.I. <TÊN PHÂN HỆ / CHỨC NĂNG CHÍNH> (`Heading 2`)

1. **Danh sách các API (`Heading 3`)** (nếu chức năng có tích hợp API):
   - **Danh sách API hiện có (`Heading 4`)**: Mỗi API là một `Heading 5` gồm:
     - Bảng 3 cột `TT | Tên API | Mô tả` (3 dòng: Tên API, Method, Response).
     - `Bảng tin mẫu` (2 cột): `Request mẫu`, `Body mẫu`, `Response mẫu` (JSON).
   - **Danh sách API của hệ thống khác cần cung cấp (`Heading 4`)**: Mỗi API là một `Heading 5` gồm:
     - Gạch đầu dòng: `Mục đích`, `Nghiệp vụ API`, `Tên API`, `URL`, `Request Method`.
     - `Input` (bảng 6 cột): `STT | Tên thuộc tính | Kiểu dữ liệu | Bắt buộc | Độ dài | Mô tả`.
     - `Response Body` (bảng 5 cột): `STT | Tên thuộc tính | Kiểu dữ liệu | Bắt buộc | Mô tả` (nêu rõ `error_code` và các trường `data.*`).
2. **Luồng nghiệp vụ <Tên luồng> (`Heading 3`)**:
   - Mỗi chức năng/màn hình con là một `Heading 4`, gồm đủ **5 mục con (`Heading 5`)**:
     - **Mục tiêu:** Mục đích và phạm vi sử dụng của chức năng con.
     - **Sơ đồ chức năng:** Sơ đồ luồng xử lý (nếu có) + bảng 3 cột `Bước | Mô tả | Đơn vị thực hiện` (độ rộng gợi ý: `0.85in | 4.2in | 1.2in`). Nêu rõ điều kiện rẽ nhánh Đúng/Sai và thông báo lỗi.
     - **Giao diện:** Link Figma (nếu có), mô tả điểm đầu vào chức năng và ảnh mockup (nếu có).
     - **Mô tả chức năng:**
       - Diễn giải chi tiết điều kiện kiểm tra, thông báo lỗi nguyên văn (popup/toast) và hành vi các nút bấm chính.
       - **Bảng đặc tả yêu cầu 7 cột:** `STT | Mã yêu cầu | Tên yêu cầu | Mô tả | Mức độ ưu tiên | Mức độ quan trọng | Đối tượng liên quan` (độ rộng gợi ý: `0.4 | 0.7 | 0.9 | 2.3 | 0.55 | 0.6 | 0.8 in`). Cột `Mô tả` bắt buộc đủ 5 tiểu mục: `1. Phát biểu yêu cầu`, `2. Thông tin đầu vào`, `3. Thông tin đầu ra`, `4. Chức năng xử lý`, `5. Các ngoại lệ`.
     - **Mô tả các trường:**
       - **Bảng 5 cột:** `TT | Thông tin | Bắt buộc (Có/Không) | Kiểu điều khiển | Mô tả` (độ rộng gợi ý: `0.45 | 1.15 | 0.85 | 1.05 | 2.75 in`). Ghi rõ quyền chỉnh sửa (`Được chỉnh sửa`/`Không được chỉnh sửa`), điều kiện hiển thị, giá trị mặc định, validate và sự kiện click.

#### D.II. MÔ TẢ VỀ BÁO CÁO (`Heading 2`)

- Nếu không có báo cáo: ghi `Không áp dụng cho chức năng này.`
- Nếu có: Nhóm báo cáo (`Heading 3`) -> Báo cáo cụ thể (`Heading 4`) -> 4 mục `Heading 5`: `Mục tiêu` (gồm Mục tiêu và Phạm vi), `Đầu vào báo cáo`, `Xử lý dữ liệu báo cáo`, `Đầu ra báo cáo`.

#### D.III. MÔ TẢ TIẾN TRÌNH (JOB/SCHEDULE) (`Heading 2`)

- Nếu không có tiến trình: ghi `Không áp dụng cho chức năng này.`
- Nếu có: Tên Job (`Heading 3`) -> 3 mục `Heading 4`:
  - `Mục tiêu, phạm vi` (gồm 4 ý phạm vi chuẩn: Tiếp nhận yêu cầu, Tự động kiểm tra điều kiện hợp lệ, Thực thi yêu cầu, Cảnh báo/giám sát).
  - `Mô tả chi tiết nghiệp vụ`.
  - `Tham số cấu hình` (tài khoản/kết nối không ghi token hoặc mật khẩu thật, địa chỉ hạ tầng K8s/VM, tần suất chạy).

### E. YÊU CẦU PHI CHỨC NĂNG (`Heading 1`)

- Tham chiếu tài liệu yêu cầu phi chức năng chung (`File: <MA_HE_THONG>_Yêu cầu phi chức năng`) và liệt kê thêm các yêu cầu phi chức năng đặc thù (hiệu năng, bảo mật dữ liệu cá nhân, phân quyền, ghi log audit).

### F. KẾ HOẠCH THỰC HIỆN (`Heading 1`)

- **F.I. Kế hoạch (`Heading 2`):** Bảng 6 cột `Mục | Nội dung | VNPT IT TT-DTC | VNPT VNP Ban KTNV | VNPT VNP Ban KHCN | Kế hoạch dự kiến` (có thể tùy chỉnh tên 3 cột đơn vị theo thực tế dự án).
- **F.II. Quản trị rủi ro đối với hệ thống (`Heading 2`):** 4 dòng chuẩn: `Nhận diện rủi ro`, `Xếp hạng rủi ro`, `Phân tích rủi ro`, `Xây dựng kế hoạch hành động để xử lý rủi ro`.
- **F.III. Biên bản này được lập thành 02 bản mỗi bên giữ 1 bản có giá trị như nhau (`Heading 2`):** Tiêu đề căn giữa in đậm `XÁC NHẬN CỦA CÁC ĐƠN VỊ LIÊN QUAN` và bảng ký chia 2 nhóm `Đơn vị đề xuất yêu cầu` và `Đơn vị xử lý yêu cầu` (để trống họ tên nếu chưa cung cấp).
