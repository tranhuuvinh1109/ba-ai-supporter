---
name: vnpt-urd-reviewer
description: Rà soát, kiểm định chất lượng (review/QA) tài liệu URD đầu ra (.docx hoặc văn bản) được tạo từ prompt và skill vnpt-urd-docx. Sử dụng khi người dùng yêu cầu review URD, kiểm tra mục lục còn thiếu/chưa điền, đánh giá độ đúng và đủ của nội dung từng phần theo chuẩn VNPT-IT-DTC, và đề xuất chỉnh sửa để người dùng duyệt trước khi cập nhật.
---
# VNPT URD Reviewer

Rà soát toàn diện tài liệu Đặc tả Chi tiết Yêu cầu Người sử dụng (URD) đầu ra theo khung chuẩn VNPT-IT-DTC (Trang bìa, Quá trình thay đổi, Mục lục, Phần A đến F), phát hiện mục thiếu hoặc nội dung chưa đạt và đề xuất chỉnh sửa có kiểm soát (chờ người dùng phê duyệt trước khi áp dụng).

## Khi nào sử dụng

- Người dùng yêu cầu review, kiểm tra, đối chiếu hoặc QA file `.docx` URD hoặc nội dung URD vừa được AI sinh ra.
- Người dùng muốn biết phần nào trong mục lục A đến F còn thiếu, bị bỏ trống hoặc chưa khớp với prompt đầu vào.
- Người dùng muốn nhận danh sách đề xuất chỉnh sửa (suggestions) để tự duyệt trước khi AI cập nhật lại tài liệu.

## Quy trình thực hiện

### Bước 1: Đọc tài liệu URD và đối chiếu đầu vào

- Nếu đầu ra là file `.docx`, đọc toàn bộ nội dung (đoạn văn, bảng biểu, header/footer, danh sách heading) bằng công cụ phù hợp trước khi đánh giá. Nếu là văn bản trong hội thoại, đối chiếu trực tiếp với prompt gốc (nếu có).
- Xác định phạm vi chức năng thực tế để phân biệt mục nào bắt buộc có nội dung và mục nào hợp lệ khi ghi `"Không áp dụng cho chức năng này."` (ví dụ: Báo cáo hoặc Job/Schedule).

### Bước 2: Kiểm tra độ đầy đủ theo Mục lục chuẩn VNPT (Completeness Check)

Rà soát lần lượt từng mục và gán trạng thái: `Đạt`, `Thiếu / Chưa điền`, `Chưa đủ sâu`, hoặc `Không áp dụng`:

- **Trang bìa & Định danh:** Tên chức năng (viết HOA), Mã tài liệu (`<MA_HE_THONG>_<MA_CHUC_NANG>.URD.<PHIEN_BAN>`), Phiên bản, Ngày hiệu lực, Header 2x4, Bảng phê duyệt 4 cấp, Quá trình thay đổi, Mục lục tự động.
- **Phần A - Tổng quan:** `I. Mục đích và phạm vi`, `II. Tài liệu liên quan`, `III. Giải thích thuật ngữ viết tắt`.
- **Phần B - Tổng quan hệ thống:** `I. Mục đích hệ thống`, `II. Đối tượng người dùng của hệ thống` (bảng 4 cột + sơ đồ nếu có).
- **Phần C - Quy trình nghiệp vụ và phạm vi thay đổi:** `I. Quy trình nghiệp vụ tổng thể`, `II. Quy trình nghiệp vụ chi tiết` (phân hệ `URD-x.y` và các quy trình con, phân vai rõ ràng).
- **Phần D - Yêu cầu chức năng:**
  - `I.1. Danh sách API`: API hiện có (bảng 3 cột + bảng tin mẫu Request/Body/Response) và API hệ thống khác cần cung cấp (mục đích, nghiệp vụ, bảng Input 6 cột, bảng Response 5 cột).
  - `I.2. Luồng nghiệp vụ chi tiết`: Đủ 5 mục con cho mỗi chức năng (`Mục tiêu`, `Sơ đồ chức năng` kèm bảng 3 cột `Bước | Mô tả | Đơn vị thực hiện`, `Giao diện`, `Mô tả chức năng`, `Mô tả các trường`).
  - `II. Mô tả về báo cáo`: Đủ 4 mục (`Mục tiêu`, `Đầu vào báo cáo`, `Xử lý dữ liệu báo cáo`, `Đầu ra báo cáo`) hoặc ghi rõ không áp dụng.
  - `III. Mô tả tiến trình (Job/Schedule)`: Đủ 3 mục (`Mục tiêu, phạm vi`, `Mô tả chi tiết nghiệp vụ`, `Tham số cấu hình`) hoặc ghi rõ không áp dụng.
- **Phần E - Yêu cầu phi chức năng:** Tham chiếu bộ tiêu chuẩn chung và bổ sung yêu cầu đặc thù (hiệu năng, bảo mật, phân quyền, audit log).
- **Phần F - Kế hoạch thực hiện:** `I. Kế hoạch` (bảng 6 cột theo đơn vị), `II. Quản trị rủi ro` (4 ý chuẩn), `III. Biên bản và khu vực ký xác nhận`.

### Bước 3: Kiểm định chất lượng nội dung và lỗi kỹ thuật (Quality Audit)

Kiểm tra các tiêu chí nghiệp vụ và định dạng cốt lõi:

- **Độ khớp với prompt gốc:** Mọi tác nhân, bước nghiệp vụ, điều kiện rẽ nhánh Đúng/Sai, thông báo lỗi nguyên văn, API, báo cáo và Job trong prompt gốc đều đã được đưa vào đúng vị trí.
- **Bảng đặc tả yêu cầu (7 cột):** Mỗi yêu cầu phải có đủ 5 tiểu mục (`1. Phát biểu yêu cầu`, `2. Thông tin đầu vào`, `3. Thông tin đầu ra`, `4. Chức năng xử lý`, `5. Các ngoại lệ`).
- **Bảng mô tả các trường UI (5 cột):** Ghi rõ bắt buộc (`Có`/`Không`/`Tùy chọn`), kiểu điều khiển chuẩn (`Textbox`, `Textview`, `Dropdownlist`, `Calendar`, `Checkbox`, `Button`, `Image`) và quyền chỉnh sửa.
- **Vệ sinh template và bảo mật:** Không sót chữ mẫu cũ, không sót lỗi chính tả chuẩn hóa (`Đầu vào báo cáo`, `Đầu ra báo cáo`, `Mô tả chi tiết nghiệp vụ`, `Response mẫu`, `Dropdownlist`, `Image`), không bịa link Figma/tên người ký, không chứa mật khẩu/token thật.
- **Điểm mở cần chốt:** Liệt kê toàn bộ các mục đang đánh dấu `[Cần xác nhận: ...]` hoặc còn bỏ trống để người dùng nắm rõ.

### Bước 4: Trình bày Báo cáo Review và Đề xuất chỉnh sửa (Chờ người dùng duyệt)

Xuất báo cáo review ngắn gọn, trực quan gồm 3 phần:

1. **Tổng quan kết quả rà soát:** Tỷ lệ hoàn thiện, các mục đạt chuẩn và các lỗi nghiêm trọng (nếu có).
2. **Bảng kiểm tra theo Mục lục (A đến F):** 4 cột `Mục | Trạng thái | Nhận xét nhanh | Thiếu sót`.
3. **Danh sách Đề xuất chỉnh sửa (Suggestions):** Đánh mã tuần tự (`S1`, `S2`, `S3`...) dưới dạng bảng `Mã | Vị trí mục | Vấn đề phát hiện | Đề xuất chỉnh sửa cụ thể | Mức độ (Cao/Trung bình/Thấp)`.

**Quy tắc bắt buộc (Human-in-the-Loop):**

- Tuyệt đối **không tự ý sửa file `.docx` hoặc sinh lại tài liệu** ngay trong lượt review đầu tiên.
- Luôn kết thúc báo cáo bằng câu hỏi rõ ràng để người dùng duyệt các đề xuất (ví dụ: yêu cầu người dùng phản hồi `Duyệt tất cả`, hoặc chọn theo mã như `Duyệt S1, S3; bỏ S2; sửa S4 thành ...`).
- Chỉ sau khi người dùng xác nhận các đề xuất được duyệt, mới tiến hành cập nhật tài liệu URD theo đúng phạm vi đã chốt.

## Lưu ý tránh sai sót

- Không đưa ra nhận xét chung chung như "nội dung còn sơ sài"; luôn chỉ rõ thiếu trường nào, thiếu nhánh rẽ nào hoặc thiếu cột nào và viết sẵn nội dung đề xuất thay thế.
- Tách bạch rõ giữa **lỗi AI tạo thiếu/sai** (cần đề xuất sửa ngay) và **thông tin nghiệp vụ người dùng chưa cung cấp** (gom vào mục cần người dùng bổ sung).
