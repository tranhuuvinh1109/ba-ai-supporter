export interface SkillResource {
  id: string;
  name: string;
  badge: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  skillMdPath: string;
  files: {
    name: string;
    description: string;
    path: string;
    isPrimary?: boolean;
    type: 'markdown' | 'docx';
  }[];
  skillMdContent: string;
}

export const SKILL_CREATE_URD_CONTENT = `---
name: vnpt-urd-docx
description: Tạo tài liệu đặc tả chi tiết yêu cầu người sử dụng (URD) định dạng .docx theo mẫu chuẩn VNPT (Trung tâm Chuyển đổi số VNPT - DTC) từ phác thảo chức năng, mô tả nghiệp vụ hoặc ghi chú yêu cầu. Sử dụng khi người dùng yêu cầu viết URD, tạo file docx URD, đặc tả chức năng theo template VNPT, chuyển phác thảo tính năng thành tài liệu URD hoàn chỉnh, hoặc cập nhật/chuẩn hóa tài liệu URD theo mẫu.
---

# VNPT URD DOCX Generator

Tạo tài liệu \`.docx\` Đặc tả Chi tiết Yêu cầu Người sử dụng (URD) đúng chuẩn mẫu VNPT-IT-DTC từ bản phác thảo chức năng của người dùng, kế thừa nguyên vẹn trang bìa, logo VNPT, header/footer, hệ thống đánh số tiêu đề (\`A.\` -> \`I.\` -> \`1.\` -> \`1.1.\` -> \`1.1.1.\`) và kiểu bảng biểu gốc.

## Khi nào sử dụng

- Người dùng gửi phác thảo chức năng mới (gạch đầu dòng, mô tả ngắn, ghi chú họp hoặc tài liệu nháp) và yêu cầu tạo file \`.docx\` URD hoàn chỉnh theo mẫu.
- Người dùng yêu cầu chuẩn hóa, bổ sung hoặc chuyển đổi tài liệu đặc tả sang mẫu URD VNPT.
- Người dùng yêu cầu phân tích cấu trúc hoặc lập dàn ý URD theo từng mục của template VNPT.

## Tài nguyên đi kèm trong Skill

Đọc các tệp sau trước khi dựng nội dung hoặc xuất file:
- \`references/template_anatomy.md\`: Giải mã chi tiết toàn bộ 34 trang của template (Trang bìa, Quá trình thay đổi, Mục lục, Phần A đến F), cấu trúc từng bảng, quy ước định dạng và danh sách lỗi cần tránh.
- \`assets/urd_template.docx\`: File Word mẫu gốc dùng làm nền để giữ nguyên logo VNPT, header 2x4, số trang footer, hệ thống đánh số tự động và kiểu bảng biểu.

## Quy trình thực hiện

### Bước 1: Tiếp nhận phác thảo và đối chiếu độ đầy đủ
Đọc kỹ phác thảo chức năng của người dùng và đối chiếu với khung chuẩn. Xác định đủ 5 nhóm thông tin:
1. Thông tin định danh tài liệu: Tên hệ thống/chức năng, mã tài liệu quy ước \`<MA_HE_THONG>_<MA_CHUC_NANG>.URD.<PHIEN_BAN>\`, phiên bản (1.0), ngày hiệu lực, đơn vị (VNPT-IT-DTC).
2. Bối cảnh và tác nhân (Phần A và B): Mục đích và phạm vi, tài liệu liên quan, thuật ngữ viết tắt, bài toán cần giải quyết, danh sách Actors và phạm vi tương tác.
3. Quy trình nghiệp vụ (Phần C): Bức tranh tổng thể và quy trình chi tiết theo phân hệ (\`URD-x.y\`), phân vai Người dùng / Hệ thống / Hệ thống liên kết bên ngoài.
4. Yêu cầu chức năng (Phần D):
   - Danh sách API hiện có và API hệ thống khác cần cung cấp.
   - Luồng nghiệp vụ chi tiết cho từng chức năng con (5 mục: Mục tiêu, Sơ đồ chức năng kèm bảng 3 cột, Giao diện/Figma, Mô tả chức năng kèm bảng 7 cột, Mô tả các trường UI 5 cột).
   - Mô tả về báo cáo (Mục tiêu, Đầu vào, Xử lý dữ liệu, Đầu ra) hoặc ghi rõ "Không áp dụng cho chức năng này".
   - Mô tả tiến trình Job/Schedule (Mục tiêu, Mô tả nghiệp vụ, Tham số cấu hình - không lưu mật khẩu thật) hoặc ghi rõ "Không áp dụng".
5. Yêu cầu phi chức năng (Phần E) và Kế hoạch thực hiện (Phần F): Tiêu chuẩn SLA/P95, bảo mật Nghị định 13/2023, phân quyền RBAC, audit log, bảng kế hoạch 6 cột, quản trị rủi ro.

### Bước 2: Dựng nội dung và xuất file .docx kế thừa template gốc
- Giữ nguyên banner logo VNPT ở header trang bìa.
- Header 2x4 và Footer đánh số trang.
- Bảng đặc tả yêu cầu 7 cột có đủ 5 tiểu mục (Phát biểu yêu cầu, Input, Output, Chức năng xử lý, Ngoại lệ).
- Bảng mô tả trường UI 5 cột với kiểu điều khiển chuẩn.
- Tên file đầu ra: \`<MA_HE_THONG>_<MA_CHUC_NANG>_URD_v<PHIEN_BAN>.docx\`.

### Bước 3: Kiểm tra chất lượng trước khi bàn giao
- Xóa sạch chữ mẫu cũ của template gốc (Mai Đặng Duy Cương, ONEAPP_MACN, hướng dẫn nền vàng).
- Tóm tắt các mục hoàn thiện và liệt kê các điểm [Cần xác nhận] để người dùng rà soát.`;

export const SKILL_REVIEW_URD_CONTENT = `---
name: vnpt-urd-reviewer
description: Rà soát, kiểm định chất lượng (review/QA) tài liệu URD đầu ra (.docx hoặc văn bản) được tạo từ prompt và skill vnpt-urd-docx. Sử dụng khi người dùng yêu cầu review URD, kiểm tra mục lục còn thiếu/chưa điền, đánh giá độ đúng và đủ của nội dung từng phần theo chuẩn VNPT-IT-DTC, và đề xuất chỉnh sửa để người dùng duyệt trước khi cập nhật.
---

# VNPT URD Reviewer

Rà soát toàn diện tài liệu Đặc tả Chi tiết Yêu cầu Người sử dụng (URD) đầu ra theo khung chuẩn VNPT-IT-DTC (Trang bìa, Quá trình thay đổi, Mục lục, Phần A đến F), phát hiện mục thiếu hoặc nội dung chưa đạt và đề xuất chỉnh sửa có kiểm soát (chờ người dùng phê duyệt trước khi áp dụng).

## Khi nào sử dụng

- Người dùng yêu cầu review, kiểm tra, đối chiếu hoặc QA file .docx URD hoặc nội dung URD vừa được AI sinh ra.
- Người dùng muốn biết phần nào trong mục lục A đến F còn thiếu, bị bỏ trống hoặc chưa khớp với prompt đầu vào.
- Người dùng muốn nhận danh sách đề xuất chỉnh sửa (suggestions) để tự duyệt trước khi AI cập nhật lại tài liệu.

## Quy trình thực hiện

### Bước 1: Đọc tài liệu URD và đối chiếu đầu vào
- Đọc toàn bộ nội dung tài liệu URD đầu ra, đối chiếu trực tiếp với yêu cầu gốc / prompt khởi tạo.
- Xác định phạm vi chức năng thực tế để phân biệt mục bắt buộc có nội dung và mục hợp lệ khi ghi "Không áp dụng cho chức năng này." (ví dụ: Báo cáo hoặc Job).

### Bước 2: Kiểm tra độ đầy đủ theo Mục lục chuẩn VNPT (Completeness Check)
Rà soát lần lượt từng mục và gán trạng thái: Đạt, Thiếu / Chưa điền, Chưa đủ sâu, hoặc Không áp dụng:
- Trang bìa & Định danh tài liệu.
- Phần A: Mục đích, tài liệu liên quan, giải thích thuật ngữ.
- Phần B: Mục đích hệ thống, đối tượng người dùng (Actors).
- Phần C: Quy trình nghiệp vụ tổng thể, quy trình chi tiết theo phân hệ (URD-x.y).
- Phần D: API hiện có & API cần cung cấp, Luồng nghiệp vụ chi tiết (đủ 5 mục), Báo cáo, Tiến trình nền (Job).
- Phần E: Tiêu chuẩn phi chức năng NFR (SLA, NĐ 13/2023, RBAC, Audit).
- Phần F: Kế hoạch triển khai, Quản trị rủi ro, Phê duyệt.

### Bước 3: Kiểm định chất lượng nội dung và lỗi kỹ thuật (Quality Audit)
- Bảng đặc tả 7 cột: Đủ 5 tiểu mục trong chức năng xử lý.
- Bảng trường UI 5 cột: Ghi rõ bắt buộc, kiểu điều khiển chuẩn và quyền chỉnh sửa.
- Vệ sinh template và an toàn thông tin: Không sót chữ mẫu cũ, không lộ password/token thật.

### Bước 4: Trình bày Báo cáo Review và Đề xuất chỉnh sửa (Chờ người dùng duyệt)
1. Tổng quan kết quả rà soát: Tỷ lệ hoàn thiện, các điểm đạt và lỗi nghiêm trọng (nếu có).
2. Bảng kiểm tra theo Mục lục (A đến F): Mục | Trạng thái | Nhận xét nhanh | Thiếu sót.
3. Bảng Đề xuất chỉnh sửa (Suggestions): Mã (S1, S2, S3...) | Vị trí mục | Vấn đề phát hiện | Đề xuất chỉnh sửa cụ thể | Mức độ ưu tiên.

QUY TẮC BẮT BUỘC:
- Tuyệt đối KHÔNG tự ý sửa file .docx hoặc sinh lại tài liệu ngay trong lượt review đầu tiên.
- Luôn kết thúc báo cáo bằng câu hỏi yêu cầu người dùng duyệt các mã đề xuất (ví dụ: "Duyệt tất cả" hoặc "Duyệt S1, S3; bỏ S2").`;

export const SKILL_RESOURCES: SkillResource[] = [
  {
    id: 'vnpt-urd-docx',
    name: 'vnpt-urd-docx',
    badge: 'Skill Soạn thảo & Tạo URD',
    title: 'Tạo Tài liệu URD Chuẩn Word (.docx)',
    shortDesc: 'Dành cho AI Agent để sinh file Word .docx kế thừa 100% mẫu VNPT-IT-DTC từ cấu trúc Mục A → F.',
    fullDesc: 'Skill này cung cấp các hướng dẫn chi tiết, tiêu chuẩn bảng biểu 7 cột, bảng UI 5 cột và file Word mẫu gốc urd_template.docx để AI tự động điền nội dung, xử lý rẽ nhánh và xuất ra file Word hoàn chỉnh không có lỗi format.',
    skillMdPath: '/skills/create-urd/SKILL.md',
    files: [
      {
        name: 'SKILL.md',
        description: 'Chỉ dẫn hệ thống (System Prompt) cho AI để nắm toàn bộ quy tắc viết URD chuẩn VNPT',
        path: '/skills/create-urd/SKILL.md',
        isPrimary: true,
        type: 'markdown',
      },
      {
        name: 'urd_template.docx',
        description: 'File Word mẫu gốc VNPT (giữ nguyên Logo, Header 2x4, Footer số trang, Styles bảng)',
        path: '/skills/create-urd/urd_template.docx',
        type: 'docx',
      },
      {
        name: 'template_anatomy.md',
        description: 'Tài liệu phân tích chi tiết cấu trúc 34 trang của template VNPT và các lỗi cần tránh',
        path: '/skills/create-urd/template_anatomy.md',
        type: 'markdown',
      },
    ],
    skillMdContent: SKILL_CREATE_URD_CONTENT,
  },
  {
    id: 'vnpt-urd-reviewer',
    name: 'vnpt-urd-reviewer',
    badge: 'Skill Thẩm định & QA',
    title: 'Rà soát & Kiểm định Chất lượng URD',
    shortDesc: 'Dành cho AI Agent để thẩm định file URD .docx hoặc bản nháp theo Mục lục chuẩn và lập bảng mã đề xuất S1, S2...',
    fullDesc: 'Skill này hướng dẫn AI đóng vai Chuyên gia QA / Thẩm định tài liệu URD VNPT. AI sẽ kiểm tra tính đầy đủ từng mục A → F, đối chiếu yêu cầu gốc, phát hiện lỗi kỹ thuật và lập bảng gợi ý sửa đổi mà KHÔNG tự ý sửa file khi chưa có lệnh duyệt.',
    skillMdPath: '/skills/review-urd/SKILL.md',
    files: [
      {
        name: 'SKILL.md',
        description: 'Chỉ dẫn hệ thống cho AI thực hiện 4 bước rà soát, đánh mã đề xuất S1, S2... và tuân thủ Human-in-the-Loop',
        path: '/skills/review-urd/SKILL.md',
        isPrimary: true,
        type: 'markdown',
      },
    ],
    skillMdContent: SKILL_REVIEW_URD_CONTENT,
  },
];

export interface AiPlatformGuide {
  id: 'gemini' | 'chatgpt' | 'grok' | 'claude';
  name: string;
  badge: string;
  badgeColor: string;
  logoType: string;
  description: string;
  steps: {
    title: string;
    details: string;
    highlight?: string;
  }[];
  proTip: string;
}

export const AI_PLATFORM_GUIDES: AiPlatformGuide[] = [
  {
    id: 'gemini',
    name: 'Google Gemini',
    badge: 'Khuyên dùng với Gemini Advanced / Gems',
    badgeColor: 'sky',
    logoType: 'gemini',
    description: 'Hỗ trợ context window siêu lớn, hiểu rõ định dạng văn bản hành chính Việt Nam và phân tích tài liệu sâu.',
    steps: [
      {
        title: 'Bước 1: Tải bộ Skill về máy',
        details: 'Tải file SKILL.md (và urd_template.docx nếu muốn tạo file Word) từ mục "Kho Tài nguyên Skills" bên dưới.',
      },
      {
        title: 'Bước 2: Tạo Gem hoặc Đính kèm trong Chat',
        details: 'Cách tốt nhất là vào "Gems Manager" -> chọn "New Gem" -> đặt tên "VNPT URD Bot" -> Dán toàn bộ nội dung file SKILL.md vào ô "Instructions". Tải file urd_template.docx lên mục Knowledge.',
        highlight: 'Gợi ý: Nếu không dùng Gem, bạn có thể bấm nút "+" đính kèm file SKILL.md trực tiếp trong cuộc hội thoại chat Gemini!',
      },
      {
        title: 'Bước 3: Tạo & Sao chép Prompt từ Website',
        details: 'Mở trang "/create-docs" hoặc "/review-docs" trên trang web này, điền thông tin nghiệp vụ và bấm "Sao chép Prompt".',
      },
      {
        title: 'Bước 4: Dán vào Gemini và Nhận kết quả',
        details: 'Dán Prompt vào Gemini. Gemini sẽ tự động kích hoạt logic của skill để viết đầy đủ bảng biểu Mục A → F hoặc xuất báo cáo audit review chi tiết.',
      },
    ],
    proTip: 'Gemini 1.5 Pro / Ultra xử lý cực tốt các bảng đặc tả 7 cột phức tạp và rà soát lỗi chính tả chuyên ngành viễn thông.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT (OpenAI)',
    badge: 'Hỗ trợ Custom GPTs & Code Interpreter',
    badgeColor: 'emerald',
    logoType: 'chatgpt',
    description: 'Có khả năng chạy mã Python tự động để chèn dữ liệu trực tiếp vào file Word urd_template.docx và gửi link tải file .docx hoàn chỉnh!',
    steps: [
      {
        title: 'Bước 1: Tải SKILL.md & File Mẫu urd_template.docx',
        details: 'Tải cả 2 file: SKILL.md và urd_template.docx từ kho tài nguyên bên dưới về máy tính của bạn.',
      },
      {
        title: 'Bước 2: Tạo một Custom GPT riêng',
        details: 'Trong ChatGPT, vào "Explore GPTs" -> chọn "+ Create" -> chuyển sang tab "Configure". Đặt tên "VNPT URD Creator". Dán nội dung SKILL.md vào ô "Instructions".',
        highlight: 'QUAN TRỌNG: Tại mục "Knowledge", hãy bấm "Upload files" và tải file urd_template.docx lên. Đảm bảo đã tích chọn "Code Interpreter"!',
      },
      {
        title: 'Bước 3: Sao chép Prompt từ Website',
        details: 'Truy cập "/create-docs" (để tạo URD) hoặc "/review-docs" (để review). Bấm nút "Sao chép Prompt".',
      },
      {
        title: 'Bước 4: Dán vào Custom GPT để xuất file .docx',
        details: 'Dán Prompt vào GPT vừa tạo. Nhờ có Code Interpreter và file mẫu urd_template.docx, ChatGPT sẽ tự động chạy script điền dữ liệu và tạo link tải file .docx trực tiếp trong khung chat.',
      },
    ],
    proTip: 'Với ChatGPT Team/Enterprise hoặc Plus, Custom GPT sẽ được lưu vĩnh viễn trên thanh sidebar để bạn dùng hàng ngày.',
  },
  {
    id: 'grok',
    name: 'xAI Grok',
    badge: 'Grok 2 / Grok 3 AI',
    badgeColor: 'indigo',
    logoType: 'grok',
    description: 'Tốc độ phản hồi cực nhanh, khả năng suy luận logic nghiệp vụ chặt chẽ, hỗ trợ phân tích rẽ nhánh Đúng/Sai xuất sắc.',
    steps: [
      {
        title: 'Bước 1: Sao chép nội dung SKILL.md',
        details: 'Bấm nút "Sao chép nhanh Chỉ dẫn Skill" ở thẻ vnpt-urd-docx hoặc vnpt-urd-reviewer bên dưới.',
      },
      {
        title: 'Bước 2: Đính kèm hoặc Thiết lập System Instructions trong Grok',
        details: 'Mở xAI Grok (grok.com hoặc X app). Bắt đầu hội thoại mới, dán nội dung SKILL.md vào đầu hoặc đính kèm tệp SKILL.md.',
        highlight: 'Cú pháp gửi cho Grok: "Hãy đóng vai trò chuyên gia phân tích nghiệp vụ VNPT tuân thủ chỉ dẫn trong Skill sau: [Dán nội dung SKILL.md]"',
      },
      {
        title: 'Bước 3: Dán Prompt URD đã tạo từ Website',
        details: 'Lấy Prompt đã chuẩn hóa từ công cụ VNPT URD Prompt Builder và dán ngay sau đó.',
      },
      {
        title: 'Bước 4: Grok phân tích và phản hồi',
        details: 'Grok sẽ sinh ra toàn bộ đặc tả chi tiết từ Mục A đến F với cấu trúc bảng biểu chuẩn xác, hoặc lập bảng thẩm định mã S1, S2... rõ ràng.',
      },
    ],
    proTip: 'Grok đặc biệt giỏi trong việc phát hiện các nhánh rẽ ngoại lệ (lỗi OTP, timeout CABMAN, nghẽn mạng) mà người dùng có thể quên điền.',
  },
  {
    id: 'claude',
    name: 'Claude & Coding Agents',
    badge: 'Claude Projects, Cursor, Antigravity',
    badgeColor: 'amber',
    logoType: 'claude',
    description: 'Thực thi native tốt nhất đối với các Agent có công cụ shell/filesystem để xuất file Word trực tiếp ra ổ đĩa của bạn.',
    steps: [
      {
        title: 'Bước 1: Đặt thư mục skills vào Workspace',
        details: 'Tải thư mục skill về và đặt vào dự án của bạn (ví dụ: public/skills/create-urd hoặc ~/.claude/skills).',
      },
      {
        title: 'Bước 2: Cấu hình trong Claude Project',
        details: 'Nếu dùng Claude.ai, tạo một "Project" mới và tải file SKILL.md + urd_template.docx vào mục Project Knowledge.',
      },
      {
        title: 'Bước 3: Gửi Prompt URD kèm Directive',
        details: 'Sao chép prompt từ công cụ web. Prompt đã có sẵn chỉ lệnh: "Sử dụng skill vnpt-urd-docx để tạo tài liệu...".',
      },
      {
        title: 'Bước 4: Nhận tài liệu hoặc file .docx hoàn chỉnh',
        details: 'Claude sẽ bám sát 100% hướng dẫn trong SKILL.md và cấu trúc template_anatomy.md để sinh tài liệu hoàn hảo.',
      },
    ],
    proTip: 'Claude Sonnet 3.5 và Claude 3.7 có khả năng viết văn phong tài liệu kỹ thuật cực kỳ chuẩn chỉ, không bao giờ bịa đặt thông tin.',
  },
];
