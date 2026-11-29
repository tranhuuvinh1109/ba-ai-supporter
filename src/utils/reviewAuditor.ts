import { UrdFormData } from '@/types/urd';

export type AuditSeverity = 'required' | 'recommended';

export interface AuditIssue {
  id: string;
  sectionKey: keyof UrdFormData | 'cover';
  sectionCode: string; // e.g. 'BÌA', 'A.I', 'B.II', 'D.I.2'
  sectionTitle: string;
  targetId: string; // DOM element ID to scroll to
  fieldLabel: string;
  description: string;
  suggestion: string;
  severity: AuditSeverity;
  isCompleted: boolean;
}

export interface SectionAuditSummary {
  sectionKey: keyof UrdFormData | 'cover';
  code: string;
  title: string;
  targetId: string;
  totalChecks: number;
  completedChecks: number;
  requiredMissingCount: number;
  recommendedMissingCount: number;
  percent: number;
  isComplete: boolean;
  issues: AuditIssue[];
}

export interface UrdAuditResult {
  overallScore: number; // 0 - 100
  totalChecks: number;
  completedChecks: number;
  totalRequired: number;
  missingRequired: number;
  totalRecommended: number;
  missingRecommended: number;
  isReadyForAi: boolean;
  statusBadge: {
    label: string;
    color: 'emerald' | 'amber' | 'rose';
    description: string;
  };
  sections: SectionAuditSummary[];
  allIssues: AuditIssue[];
  missingIssues: AuditIssue[];
}

export function auditUrdCompleteness(data: UrdFormData): UrdAuditResult {
  const allIssues: AuditIssue[] = [];

  // ==========================================
  // 1. TRANG BÌA
  // ==========================================
  allIssues.push({
    id: 'cover-sys-name',
    sectionKey: 'cover',
    sectionCode: 'TRANG BÌA',
    sectionTitle: 'Thông tin định danh tài liệu',
    targetId: 'section-cover',
    fieldLabel: 'Tên hệ thống',
    description: 'Chưa nhập tên hệ thống phần mềm',
    suggestion: 'Ví dụ: OneApp, ĐHSXKD, VNPT Money...',
    severity: 'required',
    isCompleted: Boolean(data.cover.systemName.trim()),
  });

  allIssues.push({
    id: 'cover-sys-code',
    sectionKey: 'cover',
    sectionCode: 'TRANG BÌA',
    sectionTitle: 'Thông tin định danh tài liệu',
    targetId: 'section-cover',
    fieldLabel: 'Mã hệ thống',
    description: 'Chưa nhập mã hệ thống (viết hoa không dấu)',
    suggestion: 'Ví dụ: ONEAPP, DHSXKD...',
    severity: 'required',
    isCompleted: Boolean(data.cover.systemCode.trim()),
  });

  allIssues.push({
    id: 'cover-feat-name',
    sectionKey: 'cover',
    sectionCode: 'TRANG BÌA',
    sectionTitle: 'Thông tin định danh tài liệu',
    targetId: 'section-cover',
    fieldLabel: 'Tên chức năng nghiệp vụ',
    description: 'Chưa nhập tên đầy đủ của chức năng nghiệp vụ',
    suggestion: 'Ví dụ: Đăng ký dịch vụ Wi-Fi (FiberVNN) cho khách hàng mới...',
    severity: 'required',
    isCompleted: Boolean(data.cover.featureName.trim()),
  });

  allIssues.push({
    id: 'cover-feat-code',
    sectionKey: 'cover',
    sectionCode: 'TRANG BÌA',
    sectionTitle: 'Thông tin định danh tài liệu',
    targetId: 'section-cover',
    fieldLabel: 'Mã chức năng',
    description: 'Chưa nhập mã viết tắt của chức năng',
    suggestion: 'Ví dụ: DKWIFI, EKYC_AUTH, PAY_BILL...',
    severity: 'required',
    isCompleted: Boolean(data.cover.featureCode.trim()),
  });

  allIssues.push({
    id: 'cover-version-unit',
    sectionKey: 'cover',
    sectionCode: 'TRANG BÌA',
    sectionTitle: 'Thông tin định danh tài liệu',
    targetId: 'section-cover',
    fieldLabel: 'Phiên bản & Đơn vị chủ trì',
    description: 'Chưa có phiên bản hoặc đơn vị chủ trì soạn thảo',
    suggestion: 'Ví dụ: Phiên bản 1.0, đơn vị VNPT-IT-DTC',
    severity: 'recommended',
    isCompleted: Boolean(data.cover.version.trim() && data.cover.unit.trim()),
  });

  // ==========================================
  // 2. MỤC A: TỔNG QUAN
  // ==========================================
  allIssues.push({
    id: 'sec-a-objective',
    sectionKey: 'sectionA',
    sectionCode: 'A.I',
    sectionTitle: 'A. Tổng quan tài liệu',
    targetId: 'section-a-1',
    fieldLabel: 'Mục đích tài liệu',
    description: 'Chưa có nội dung mục đích soạn thảo tài liệu URD',
    suggestion: 'Mô tả rõ tài liệu phục vụ ai, giải quyết mục tiêu gì.',
    severity: 'required',
    isCompleted: Boolean(data.sectionA.objective.trim()),
  });

  allIssues.push({
    id: 'sec-a-scope',
    sectionKey: 'sectionA',
    sectionCode: 'A.I',
    sectionTitle: 'A. Tổng quan tài liệu',
    targetId: 'section-a-1',
    fieldLabel: 'Phạm vi điều chỉnh',
    description: 'Chưa mô tả phạm vi áp dụng (hệ điều hành, địa bàn 63 tỉnh/thành...)',
    suggestion: 'Nêu rõ nền tảng triển khai (OneApp Android/iOS, địa bàn toàn quốc...).',
    severity: 'recommended',
    isCompleted: Boolean(data.sectionA.scope.trim()),
  });

  allIssues.push({
    id: 'sec-a-related-docs',
    sectionKey: 'sectionA',
    sectionCode: 'A.II',
    sectionTitle: 'A. Tổng quan tài liệu',
    targetId: 'section-a-2',
    fieldLabel: 'Tài liệu liên quan & Link Figma',
    description: 'Chưa có tài liệu tham chiếu hoặc link quy chuẩn thiết kế',
    suggestion: 'Bổ sung tài liệu đặc tả API, quyết định quy trình hoặc link Figma UI/UX.',
    severity: 'recommended',
    isCompleted: data.sectionA.relatedDocs.length > 0,
  });

  allIssues.push({
    id: 'sec-a-glossary',
    sectionKey: 'sectionA',
    sectionCode: 'A.III',
    sectionTitle: 'A. Tổng quan tài liệu',
    targetId: 'section-a-3',
    fieldLabel: 'Thuật ngữ viết tắt',
    description: 'Chưa có bảng giải thích các thuật ngữ chuyên ngành',
    suggestion: 'Khai báo các từ viết tắt như CABMAN, ĐHSXKD, eKYC, OTP...',
    severity: 'recommended',
    isCompleted: data.sectionA.glossary.length > 0,
  });

  // ==========================================
  // 3. MỤC B: TỔNG QUAN HỆ THỐNG
  // ==========================================
  allIssues.push({
    id: 'sec-b-status',
    sectionKey: 'sectionB',
    sectionCode: 'B.I',
    sectionTitle: 'B. Tổng quan hệ thống',
    targetId: 'section-b-1',
    fieldLabel: 'Hiện trạng & Vấn đề cần giải quyết',
    description: 'Chưa nêu bối cảnh hiện trạng khó khăn, bất cập của quy trình cũ',
    suggestion: 'Mô tả quy trình cũ thủ công, tốn thời gian ra sao.',
    severity: 'recommended',
    isCompleted: Boolean(data.sectionB.currentStatus.trim()),
  });

  allIssues.push({
    id: 'sec-b-solution',
    sectionKey: 'sectionB',
    sectionCode: 'B.I',
    sectionTitle: 'B. Tổng quan hệ thống',
    targetId: 'section-b-1',
    fieldLabel: 'Giải pháp & Giá trị mang lại',
    description: 'Chưa mô tả giải pháp số hóa và giá trị mang lại',
    suggestion: 'Nêu bật tính năng tự động hóa 100%, giảm thời gian xử lý xuống vài phút.',
    severity: 'required',
    isCompleted: Boolean(data.sectionB.solutionValue.trim()),
  });

  allIssues.push({
    id: 'sec-b-actors',
    sectionKey: 'sectionB',
    sectionCode: 'B.II',
    sectionTitle: 'B. Tổng quan hệ thống',
    targetId: 'section-b-2',
    fieldLabel: 'Đối tượng người dùng (Actors)',
    description: 'Chưa khai báo danh sách tác nhân tương tác với hệ thống',
    suggestion: 'Thêm ít nhất 1 tác nhân (Khách hàng, NV Tiếp thị, Kỹ thuật viên...).',
    severity: 'required',
    isCompleted: data.sectionB.actors.some((a) => Boolean(a.name.trim())),
  });

  // ==========================================
  // 4. MỤC C: QUY TRÌNH NGHIỆP VỤ & THAY ĐỔI
  // ==========================================
  allIssues.push({
    id: 'sec-c-overall',
    sectionKey: 'sectionC',
    sectionCode: 'C.I',
    sectionTitle: 'C. Quy trình nghiệp vụ & Thay đổi',
    targetId: 'section-c-1',
    fieldLabel: 'Quy trình nghiệp vụ tổng thể',
    description: 'Chưa mô tả luồng quy trình tổng thể từ đầu đến cuối',
    suggestion: 'Tóm lược các giai đoạn chính (Tiếp nhận -> Khảo sát -> eKYC -> Ký hợp đồng -> Thi công).',
    severity: 'required',
    isCompleted: Boolean(data.sectionC.overallWorkflow.trim()),
  });

  allIssues.push({
    id: 'sec-c-subsystems',
    sectionKey: 'sectionC',
    sectionCode: 'C.II',
    sectionTitle: 'C. Quy trình nghiệp vụ & Thay đổi',
    targetId: 'section-c-2',
    fieldLabel: 'Phân hệ & Quy trình con chi tiết',
    description: 'Chưa có phân hệ nghiệp vụ hoặc quy trình con chi tiết',
    suggestion: 'Thêm ít nhất 1 phân hệ kèm mã URD (VD: Phân hệ Tiếp nhận URD-1.1).',
    severity: 'required',
    isCompleted:
      data.sectionC.subsystems.length > 0 &&
      data.sectionC.subsystems.some((s) => Boolean(s.name.trim()) && s.subProcesses.length > 0),
  });

  // ==========================================
  // 5. MỤC D: YÊU CẦU CHỨC NĂNG
  // ==========================================
  const hasApis =
    data.sectionD.functional.internalApis.length > 0 ||
    data.sectionD.functional.externalApis.length > 0;
  allIssues.push({
    id: 'sec-d-apis',
    sectionKey: 'sectionD',
    sectionCode: 'D.I.1',
    sectionTitle: 'D. Yêu cầu chức năng',
    targetId: 'section-d-1-apis',
    fieldLabel: 'Danh sách API tích hợp',
    description: 'Chưa khai báo API nội bộ hoặc API hệ thống ngoài (CABMAN, ĐHSXKD, eKYC...)',
    suggestion: 'Khai báo các API liên quan để AI sinh tài liệu đặc tả kỹ thuật chuẩn.',
    severity: 'recommended',
    isCompleted: hasApis,
  });

  const hasSubFunctions = data.sectionD.functional.subFunctions.some(
    (f) => Boolean(f.name.trim()) && f.steps.length > 0
  );
  allIssues.push({
    id: 'sec-d-subfunctions',
    sectionKey: 'sectionD',
    sectionCode: 'D.I.2',
    sectionTitle: 'D. Yêu cầu chức năng',
    targetId: 'section-d-1-subfunctions',
    fieldLabel: 'Luồng chức năng con & Các bước thực hiện',
    description: 'Chưa có chức năng con chi tiết hoặc chưa khai báo các bước thực hiện',
    suggestion: 'Thêm ít nhất 1 chức năng con với các bước tuần tự (Bước 1, Bước 2...).',
    severity: 'required',
    isCompleted: hasSubFunctions,
  });

  const hasRules = data.sectionD.functional.subFunctions.some((f) =>
    Boolean(f.businessRules.trim())
  );
  allIssues.push({
    id: 'sec-d-rules',
    sectionKey: 'sectionD',
    sectionCode: 'D.I.2',
    sectionTitle: 'D. Yêu cầu chức năng',
    targetId: 'section-d-1-subfunctions',
    fieldLabel: 'Quy tắc xử lý & Thông báo lỗi nguyên văn',
    description: 'Chưa có quy tắc nghiệp vụ hoặc thông báo lỗi nguyên văn cho chức năng con',
    suggestion: 'Nêu rõ thông báo lỗi nguyên văn khi rẽ nhánh sai (VD: "Khu vực chưa có hạ tầng cáp...").',
    severity: 'required',
    isCompleted: hasRules,
  });

  // Check Report if enabled
  if (data.sectionD.report.enabled) {
    allIssues.push({
      id: 'sec-d-report-items',
      sectionKey: 'sectionD',
      sectionCode: 'D.II',
      sectionTitle: 'D. Yêu cầu chức năng (Báo cáo)',
      targetId: 'section-d-report',
      fieldLabel: 'Nội dung báo cáo chi tiết',
      description: 'Đã bật tính năng báo cáo nhưng chưa thêm báo cáo nào',
      suggestion: 'Thêm ít nhất 1 báo cáo với mục tiêu, bộ lọc và các cột dữ liệu.',
      severity: 'required',
      isCompleted: data.sectionD.report.reports.length > 0,
    });
  }

  // Check Job if enabled
  if (data.sectionD.job.enabled) {
    allIssues.push({
      id: 'sec-d-job-items',
      sectionKey: 'sectionD',
      sectionCode: 'D.III',
      sectionTitle: 'D. Yêu cầu chức năng (Job chạy nền)',
      targetId: 'section-d-job',
      fieldLabel: 'Nội dung tiến trình nền (Job)',
      description: 'Đã bật tiến trình chạy ngầm nhưng chưa thêm Job nào',
      suggestion: 'Thêm ít nhất 1 Job với mục tiêu, logic quét và cấu hình cron.',
      severity: 'required',
      isCompleted: data.sectionD.job.jobs.length > 0,
    });
  }

  // ==========================================
  // 6. MỤC E: YÊU CẦU PHI CHỨC NĂNG
  // ==========================================
  allIssues.push({
    id: 'sec-e-nfrs',
    sectionKey: 'sectionE',
    sectionCode: 'E',
    sectionTitle: 'E. Yêu cầu phi chức năng',
    targetId: 'section-e',
    fieldLabel: 'Tiêu chuẩn phi chức năng (NFR)',
    description: 'Chưa chọn tiêu chuẩn phi chức năng (SLA, NĐ 13/2023, RBAC...)',
    suggestion: 'Nhấn chọn ít nhất 1 tiêu chuẩn phi chức năng phù hợp.',
    severity: 'required',
    isCompleted: data.sectionE.selectedNfrs.length > 0,
  });

  allIssues.push({
    id: 'sec-e-custom',
    sectionKey: 'sectionE',
    sectionCode: 'E',
    sectionTitle: 'E. Yêu cầu phi chức năng',
    targetId: 'section-e',
    fieldLabel: 'Tiêu chuẩn kỹ thuật tham chiếu bổ sung',
    description: 'Chưa có tiêu chuẩn tham chiếu bổ sung (ONEAPP_Yêu cầu phi chức năng...)',
    suggestion: 'Bổ sung mã tiêu chuẩn tham chiếu kiến trúc của dự án.',
    severity: 'recommended',
    isCompleted: Boolean(data.sectionE.customNfr.trim()),
  });

  // ==========================================
  // 7. MỤC F: KẾ HOẠCH THỰC HIỆN
  // ==========================================
  allIssues.push({
    id: 'sec-f-milestones',
    sectionKey: 'sectionF',
    sectionCode: 'F.I',
    sectionTitle: 'F. Kế hoạch thực hiện',
    targetId: 'section-f-plan',
    fieldLabel: 'Kế hoạch triển khai & Golive',
    description: 'Chưa khai báo các mốc tiến độ thực hiện (URD, Dev, SIT, UAT, Golive)',
    suggestion: 'Thêm ít nhất 1 mốc công việc cùng đơn vị chủ trì và dự kiến hoàn thành.',
    severity: 'required',
    isCompleted: data.sectionF.milestones.length > 0,
  });

  allIssues.push({
    id: 'sec-f-risk',
    sectionKey: 'sectionF',
    sectionCode: 'F.II',
    sectionTitle: 'F. Kế hoạch thực hiện',
    targetId: 'section-f-risk',
    fieldLabel: 'Quản trị rủi ro & Phương án giảm thiểu',
    description: 'Chưa nêu các rủi ro kỹ thuật hoặc vận hành có thể phát sinh',
    suggestion: 'Khai báo rủi ro (VD: nghẽn kết nối, tỷ lệ eKYC thất bại) và giải pháp xử lý.',
    severity: 'recommended',
    isCompleted: Boolean(data.sectionF.riskManagement.trim()),
  });

  allIssues.push({
    id: 'sec-f-ai-directives',
    sectionKey: 'sectionF',
    sectionCode: 'F',
    sectionTitle: 'F. Kế hoạch thực hiện (Chỉ thị AI)',
    targetId: 'section-f-risk',
    fieldLabel: 'Chỉ thị sinh tài liệu AI',
    description: 'Chưa kích hoạt chỉ thị tự động bổ sung ngoại lệ hoặc sơ đồ luồng',
    suggestion: 'Tích chọn các chỉ thị AI để vnpt-urd-docx tạo file word chất lượng cao.',
    severity: 'recommended',
    isCompleted: Boolean(
      data.sectionF.aiDirectives.proactiveExceptions ||
        data.sectionF.aiDirectives.generateFlowDiagrams ||
        data.sectionF.aiDirectives.strictVnptStandard
    ),
  });

  // ==========================================
  // SUMMARY CALCULATIONS
  // ==========================================
  const totalChecks = allIssues.length;
  const completedChecks = allIssues.filter((i) => i.isCompleted).length;
  const missingIssues = allIssues.filter((i) => !i.isCompleted);

  const requiredIssues = allIssues.filter((i) => i.severity === 'required');
  const missingRequired = requiredIssues.filter((i) => !i.isCompleted).length;
  const totalRequired = requiredIssues.length;

  const recommendedIssues = allIssues.filter((i) => i.severity === 'recommended');
  const missingRecommended = recommendedIssues.filter((i) => !i.isCompleted).length;
  const totalRecommended = recommendedIssues.length;

  // Weight required 75%, recommended 25%
  const reqPercent = totalRequired > 0 ? (totalRequired - missingRequired) / totalRequired : 1;
  const recPercent = totalRecommended > 0 ? (totalRecommended - missingRecommended) / totalRecommended : 1;
  const overallScore = Math.round((reqPercent * 75 + recPercent * 25));

  const isReadyForAi = missingRequired === 0;

  let statusBadge: UrdAuditResult['statusBadge'];
  if (missingRequired === 0 && missingRecommended === 0) {
    statusBadge = {
      label: 'Hoàn thiện 100% - Rất xuất sắc',
      color: 'emerald',
      description: 'Mọi thông tin từ Mục A → F đã được điền trọn vẹn, sẵn sàng sinh file Word .docx.',
    };
  } else if (missingRequired === 0) {
    statusBadge = {
      label: 'Đủ điều kiện sinh Prompt',
      color: 'emerald',
      description: 'Đã điền đủ các mục bắt buộc. Có thể bổ sung thêm các mục khuyến nghị để tài liệu chi tiết hơn.',
    };
  } else if (missingRequired <= 3) {
    statusBadge = {
      label: `Thiếu ${missingRequired} mục quan trọng`,
      color: 'amber',
      description: 'Cần bổ sung một số thông tin cốt lõi trước khi gửi prompt cho AI sinh tài liệu.',
    };
  } else {
    statusBadge = {
      label: `Chưa hoàn thiện (${missingRequired} mục bắt buộc thiếu)`,
      color: 'rose',
      description: 'Vui lòng điền thêm thông tin định danh và luồng nghiệp vụ để AI có đủ dữ liệu.',
    };
  }

  // Group by sections
  const sectionKeys: Array<{ key: keyof UrdFormData | 'cover'; code: string; title: string; targetId: string }> = [
    { key: 'cover', code: 'TRANG BÌA', title: 'Thông tin định danh', targetId: 'section-cover' },
    { key: 'sectionA', code: 'MỤC A', title: 'Tổng quan tài liệu', targetId: 'section-a' },
    { key: 'sectionB', code: 'MỤC B', title: 'Tổng quan hệ thống', targetId: 'section-b' },
    { key: 'sectionC', code: 'MỤC C', title: 'Quy trình nghiệp vụ & Thay đổi', targetId: 'section-c' },
    { key: 'sectionD', code: 'MỤC D', title: 'Yêu cầu chức năng', targetId: 'section-d' },
    { key: 'sectionE', code: 'MỤC E', title: 'Yêu cầu phi chức năng', targetId: 'section-e' },
    { key: 'sectionF', code: 'MỤC F', title: 'Kế hoạch thực hiện & Chỉ thị AI', targetId: 'section-f' },
  ];

  const sections: SectionAuditSummary[] = sectionKeys.map((sec) => {
    const secIssues = allIssues.filter((i) => i.sectionKey === sec.key);
    const total = secIssues.length;
    const completed = secIssues.filter((i) => i.isCompleted).length;
    const reqMissing = secIssues.filter((i) => i.severity === 'required' && !i.isCompleted).length;
    const recMissing = secIssues.filter((i) => i.severity === 'recommended' && !i.isCompleted).length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 100;

    return {
      sectionKey: sec.key,
      code: sec.code,
      title: sec.title,
      targetId: sec.targetId,
      totalChecks: total,
      completedChecks: completed,
      requiredMissingCount: reqMissing,
      recommendedMissingCount: recMissing,
      percent: pct,
      isComplete: reqMissing === 0,
      issues: secIssues,
    };
  });

  return {
    overallScore,
    totalChecks,
    completedChecks,
    totalRequired,
    missingRequired,
    totalRecommended,
    missingRecommended,
    isReadyForAi,
    statusBadge,
    sections,
    allIssues,
    missingIssues,
  };
}
