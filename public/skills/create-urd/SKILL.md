---
name: vnpt-urd-docx
description: Tạo tài liệu đặc tả chi tiết yêu cầu người sử dụng (URD) định dạng .docx theo mẫu chuẩn VNPT (Trung tâm Chuyển đổi số VNPT - DTC) từ phác thảo chức năng, mô tả nghiệp vụ hoặc ghi chú yêu cầu. Sử dụng khi người dùng yêu cầu viết URD, tạo file docx URD, đặc tả chức năng theo template VNPT, chuyển phác thảo tính năng thành tài liệu URD hoàn chỉnh, hoặc cập nhật/chuẩn hóa tài liệu URD theo mẫu.
---

# VNPT URD DOCX Generator

Tạo tài liệu `.docx` Đặc tả Chi tiết Yêu cầu Người sử dụng (URD) đúng chuẩn mẫu VNPT-IT-DTC từ bản phác thảo chức năng của người dùng, kế thừa nguyên vẹn trang bìa, logo VNPT, header/footer, hệ thống đánh số tiêu đề (`A.` -> `I.` -> `1.` -> `1.1.` -> `1.1.1.`) và kiểu bảng biểu gốc.

## Khi nào sử dụng

- Người dùng gửi phác thảo chức năng mới (gạch đầu dòng, mô tả ngắn, ghi chú họp hoặc tài liệu nháp) và yêu cầu tạo file `.docx` URD hoàn chỉnh theo mẫu.
- Người dùng yêu cầu chuẩn hóa, bổ sung hoặc chuyển đổi tài liệu đặc tả sang mẫu URD VNPT.
- Người dùng yêu cầu phân tích cấu trúc hoặc lập dàn ý URD theo từng mục của template VNPT.

## Tài nguyên đi kèm trong Skill

Đọc các tệp sau trước khi dựng nội dung hoặc xuất file:

- `references/template_anatomy.md`: Giải mã chi tiết toàn bộ 34 trang của template (Trang bìa, Quá trình thay đổi, Mục lục, Phần A đến F), cấu trúc từng bảng, quy ước định dạng và danh sách lỗi cần tránh.
- `assets/urd_template.docx`: File Word mẫu gốc dùng làm nền để giữ nguyên logo VNPT, header 2x4, số trang footer, hệ thống đánh số tự động và kiểu bảng biểu.

## Quy trình thực hiện

### Bước 1: Tiếp nhận phác thảo và đối chiếu độ đầy đủ

Đọc kỹ phác thảo chức năng của người dùng và đối chiếu với khung chuẩn trong `references/template_anatomy.md`. Xác định đủ 5 nhóm thông tin:

1. Thông tin định danh tài liệu: Tên hệ thống/chức năng, mã tài liệu theo quy ước `<MA_HE_THONG>_<MA_CHUC_NANG>.URD.<PHIEN_BAN>`, phiên bản (mặc định `1.0`), ngày hiệu lực (`DD/MM/YYYY`), đơn vị thực hiện (mặc định `VNPT-IT-DTC`).
2. Bối cảnh và tác nhân (Phần A và B): Mục đích và phạm vi tài liệu, tài liệu liên quan, bảng thuật ngữ viết tắt, bài toán nghiệp vụ cần giải quyết, danh sách đối tượng người dùng (Actor) và phạm vi tương tác.
3. Quy trình nghiệp vụ (Phần C): Bức tranh tổng thể (phân hệ, hệ thống liên kết, tác nhân) và quy trình chi tiết theo từng phân hệ (`URD-x.y`), phân vai rõ ràng giữa Người dùng, Hệ thống và Hệ thống liên kết, thể hiện biến đổi dữ liệu và điều kiện rẽ nhánh.
4. Yêu cầu chức năng (Phần D):
   - Danh sách các API (nếu có): API hiện có (bảng tóm tắt 3 cột và bảng tin mẫu Request/Body/Response) và API hệ thống khác cần cung cấp (mục đích, nghiệp vụ, bảng Input 6 cột, bảng Response Body 5 cột).
   - Luồng nghiệp vụ chi tiết cho từng chức năng con, gồm đủ 5 mục `Heading 5`: Mục tiêu, Sơ đồ chức năng (kèm bảng 3 cột `Bước | Mô tả | Đơn vị thực hiện`), Giao diện (link Figma nếu có và đầu vào chức năng), Mô tả chức năng (quy tắc rẽ nhánh, thông báo lỗi nguyên văn và bảng đặc tả yêu cầu 7 cột có đủ 5 ý), Mô tả các trường (bảng 5 cột đầy đủ kiểu điều khiển và quyền chỉnh sửa).
   - Mô tả về báo cáo (nếu có): Mục tiêu/phạm vi, Đầu vào báo cáo, Xử lý dữ liệu báo cáo, Đầu ra báo cáo.
   - Mô tả tiến trình Job/Schedule (nếu có): Mục tiêu/phạm vi (4 ý chuẩn), Mô tả chi tiết nghiệp vụ, Tham số cấu hình (tuyệt đối không ghi mật khẩu hoặc token thật).
5. Yêu cầu phi chức năng (Phần E) và Kế hoạch thực hiện (Phần F): Tham chiếu bộ yêu cầu phi chức năng, bổ sung yêu cầu hiệu năng/bảo mật/audit đặc thù, bảng kế hoạch 6 cột theo đơn vị, 4 mục quản trị rủi ro và khu vực ký xác nhận.

**Quy tắc xử lý thông tin còn thiếu trong phác thảo:**

- Nếu phác thảo đã nêu rõ nghiệp vụ cốt lõi nhưng thiếu chi tiết kỹ thuật phụ (như mã tài liệu, thuật ngữ, các ngoại lệ chuẩn như hết phiên/lỗi mạng/thiếu dữ liệu, hoặc trường UI hiển nhiên), chủ động triển khai đầy đủ theo chuẩn BA chuyên nghiệp và đánh dấu các điểm cần chốt thêm bằng `[Cần xác nhận: ...]`.
- Nếu phác thảo quá sơ sài (chỉ có tên chức năng mà không rõ luồng nghiệp vụ hoặc đối tượng sử dụng), hỏi người dùng 3 đến 5 câu hỏi cụ thể trước khi xuất file.
- Không bịa đặt link Figma, mật khẩu, token hoặc họ tên người ký nếu người dùng không cung cấp. Để trống ô ký tên hoặc ghi `[Chưa cung cấp]`.

### Bước 2: Dựng nội dung và xuất file `.docx` kế thừa template gốc

Ưu tiên dựng file `.docx` trực tiếp trên nền `assets/urd_template.docx` (nếu môi trường hỗ trợ xử lý file `.docx`) theo các quy tắc định dạng sau:

- **Trang bìa (Section 0):** Giữ nguyên banner logo VNPT ở header. Cập nhật tên chức năng (viết HOA, 20pt, in đậm), bảng định danh 3x2 (xóa dòng ghi chú nền vàng mẫu) và bảng phê duyệt 4 cấp (`Soạn thảo`, `Xem xét`, `Thẩm định`, `Phê chuẩn`).
- **Header và Footer (Section 1 và 2):** Cập nhật bảng header 2x4 (`Mã tài liệu`, `Đơn vị`, `Tên tài liệu`, `Phiên bản`) và giữ nguyên đánh số trang ở footer.
- **Quá trình thay đổi và Mục lục:** Ghi dòng khởi tạo phiên bản mới vào bảng lịch sử thay đổi. Xóa toàn bộ các dòng mục lục lưu tạm cũ của template và giữ trường TOC tự động của Word (bật cờ cập nhật trường khi mở file để Word tự làm mới số trang).
- **Nội dung chính (Phần A đến F):** Xóa toàn bộ phần nội dung mẫu cũ từ `A. TỔNG QUAN` trở về cuối và xây dựng mới toàn bộ bằng đúng hệ thống style của template (`Heading 1` đến `Heading 5`, font `Times New Roman`, nội dung 13pt, bảng 10pt đến 12pt, tiêu đề bảng nền xanh nhạt `#99CCFF` in đậm căn giữa có lặp lại tiêu đề khi sang trang, viền bảng màu `#006699`, không ngắt giữa dòng bảng).
- **Sơ đồ minh họa:** Nếu môi trường hỗ trợ vẽ sơ đồ (PNG), tạo sơ đồ luồng nghiệp vụ tiếng Việt rõ nét chèn vào mục B.II, C.I, C.II và D.I.x.2. Nếu không, trình bày đầy đủ luồng và nhánh Đúng/Sai trong bảng `Bước | Mô tả | Đơn vị thực hiện`.
- **Tên file đầu ra:** Đặt theo quy ước `<MA_HE_THONG>_<MA_CHUC_NANG>_URD_v<PHIEN_BAN>.docx`.

Nếu môi trường trò chuyện không hỗ trợ xuất trực tiếp file `.docx`, trình bày toàn bộ tài liệu URD hoàn chỉnh theo đúng cấu trúc `A` đến `F` và đầy đủ các bảng biểu chuẩn để người dùng có thể sao chép thẳng vào file mẫu.

### Bước 3: Kiểm tra chất lượng trước khi bàn giao

Trước khi gửi file cho người dùng, rà soát bắt buộc các tiêu chí sau:

1. Không còn sót bất kỳ văn bản mẫu nào của template gốc (như `ONEAPP_MACN`, `DI ĐỘNG TRẢ SAU TOÀN TRÌNH`, `Mai Đặng Duy Cương`, các dòng hướng dẫn tô nền vàng `=> là phần mô tả...`, hoặc mục lục cũ).
2. Mọi bảng đặc tả yêu cầu 7 cột đều có đủ 5 tiểu mục: `1. Phát biểu yêu cầu`, `2. Thông tin đầu vào`, `3. Thông tin đầu ra`, `4. Chức năng xử lý`, `5. Các ngoại lệ`.
3. Mọi trường trong bảng Mô tả các trường 5 cột đều ghi rõ bắt buộc (`Có`/`Không`/`Tùy chọn`), kiểu điều khiển chuẩn (`Textbox`, `Textview`, `Dropdownlist`, `Calendar`, `Checkbox`, `Button`, `Image`) và quyền chỉnh sửa.
4. Các mục không áp dụng (như Báo cáo hoặc Job/Schedule nếu chức năng không có) vẫn giữ đúng tiêu đề mục và ghi `"Không áp dụng cho chức năng này."`.
5. Sửa triệt để các lỗi chính tả có sẵn trong template gốc: dùng `Đầu vào báo cáo`, `Đầu ra báo cáo`, `Mô tả chi tiết nghiệp vụ`, `Response mẫu`, `Dropdownlist`, `Image`.

Sau khi bàn giao file, tóm tắt ngắn gọn các mục đã hoàn thiện và liệt kê các điểm đánh dấu `[Cần xác nhận]` để người dùng rà soát nhanh.
