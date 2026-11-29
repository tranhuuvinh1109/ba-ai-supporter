import {
  CoverMetadata,
  SectionProgress,
  UrdFormData,
} from '@/types/urd';

export function getDocumentId(cover: CoverMetadata): string {
  const sys = (cover.systemCode || 'SYSTEM').toUpperCase().trim();
  const feat = (cover.featureCode || 'FEATURE').toUpperCase().trim();
  const ver = cover.version?.trim() || '1.0';
  return `${sys}_${feat}.URD.${ver}`;
}

export function getOutputFilename(cover: CoverMetadata): string {
  const sys = (cover.systemCode || 'SYSTEM').toUpperCase().trim();
  const feat = (cover.featureCode || 'FEATURE').toUpperCase().trim();
  const ver = cover.version?.trim() || '1.0';
  return `${sys}_${feat}_URD_v${ver}.docx`;
}

export function generateUrdPrompt(data: UrdFormData): string {
  const { cover, sectionA, sectionB, sectionC, sectionD, sectionE, sectionF } = data;

  const systemName = cover.systemName.trim() || '[TÊN HỆ THỐNG]';
  const systemCode = (cover.systemCode.trim() || 'SYSTEM').toUpperCase();
  const featureName = cover.featureName.trim() || '[TÊN CHỨC NĂNG]';
  const featureCode = (cover.featureCode.trim() || 'FEATURE').toUpperCase();
  const version = cover.version.trim() || '1.0';
  const unit = cover.unit.trim() || 'VNPT-IT-DTC';
  const effectiveDate = cover.effectiveDate.trim() || new Date().toISOString().split('T')[0];

  const docId = getDocumentId(cover);
  const docFilename = getOutputFilename(cover);

  const lines: string[] = [];

  // Opening instruction
  lines.push(
    `Sử dụng skill vnpt-urd-docx để tạo file .docx URD hoàn chỉnh cho chức năng "${featureName}" trên hệ thống ${systemName}.`
  );
  lines.push('');

  // Document Metadata Block
  lines.push('### THÔNG TIN ĐỊNH DANH TÀI LIỆU (TRANG BÌA)');
  lines.push(`- Tên hệ thống: ${systemName}`);
  lines.push(`- Mã hệ thống: ${systemCode}`);
  lines.push(`- Tên chức năng: ${featureName}`);
  lines.push(`- Mã chức năng: ${featureCode}`);
  lines.push(`- Phiên bản tài liệu: ${version}`);
  lines.push(`- Đơn vị chủ trì: ${unit}`);
  lines.push(`- Ngày hiệu lực: ${effectiveDate}`);
  lines.push(`- Mã định danh tài liệu (Document ID): ${docId}`);
  lines.push(`- Tên file quy ước (Output File): ${docFilename}`);
  lines.push('');

  // Section A: TỔNG QUAN
  lines.push('---');
  lines.push('## A. TỔNG QUAN');
  lines.push('');
  lines.push('### I. Mục đích và phạm vi của tài liệu');
  lines.push('1. Mục đích:');
  lines.push(sectionA.objective.trim() || 'Xác định rõ ràng các yêu cầu người dùng (URD) phục vụ đội ngũ phát triển, kiểm thử và nghiệm thu sản phẩm.');
  lines.push('');
  lines.push('2. Phạm vi điều chỉnh:');
  lines.push(sectionA.scope.trim() || 'Phạm vi triển khai trên toàn bộ hệ thống theo quy định hiện hành.');
  lines.push('');

  lines.push('### II. Tài liệu liên quan');
  if (sectionA.relatedDocs.length > 0) {
    lines.push('| STT | Tên tài liệu | Phiên bản / Mã hiệu (hoặc Link Figma) | Ghi chú |');
    lines.push('| :---: | :--- | :--- | :--- |');
    sectionA.relatedDocs.forEach((doc, idx) => {
      lines.push(
        `| ${idx + 1} | ${doc.name.trim() || 'Tài liệu liên quan'} | ${doc.versionOrFigma.trim() || '-'} | ${doc.note.trim() || '-'} |`
      );
    });
  } else {
    lines.push('*Chưa có tài liệu tham chiếu bổ sung.*');
  }
  lines.push('');

  lines.push('### III. Giải thích các thuật ngữ viết tắt');
  if (sectionA.glossary.length > 0) {
    lines.push('| STT | Thuật ngữ / Viết tắt | Giải thích định nghĩa |');
    lines.push('| :---: | :--- | :--- |');
    sectionA.glossary.forEach((item, idx) => {
      lines.push(`| ${idx + 1} | **${item.term.trim() || 'Thuật ngữ'}** | ${item.definition.trim() || '-'} |`);
    });
  } else {
    lines.push('*Không có thuật ngữ chuyên ngành viết tắt cần giải thích.*');
  }
  lines.push('');

  // Section B: TỔNG QUAN HỆ THỐNG
  lines.push('---');
  lines.push('## B. TỔNG QUAN HỆ THỐNG');
  lines.push('');
  lines.push('### I. Mục đích hệ thống');
  lines.push('1. Hiện trạng & Vấn đề cần giải quyết:');
  lines.push(sectionB.currentStatus.trim() || 'Hiện trạng quy trình còn thủ công, cần chuyển đổi số và tự động hóa quy trình.');
  lines.push('');
  lines.push('2. Giải pháp & Giá trị mang lại:');
  lines.push(sectionB.solutionValue.trim() || 'Cung cấp giải pháp số hóa toàn diện, nâng cao năng suất và trải nghiệm khách hàng.');
  lines.push('');

  lines.push('### II. Đối tượng người dùng của hệ thống');
  if (sectionB.actors.length > 0) {
    lines.push('| STT | Tên đối tượng (Actor) | Mô tả vai trò | Phạm vi tương tác với hệ thống |');
    lines.push('| :---: | :--- | :--- | :--- |');
    sectionB.actors.forEach((act, idx) => {
      lines.push(
        `| ${idx + 1} | **${act.name.trim() || 'Đối tượng'}** | ${act.description.trim() || '-'} | ${act.interactionScope.trim() || '-'} |`
      );
    });
  } else {
    lines.push('*Chưa khai báo danh sách tác nhân người dùng.*');
  }
  lines.push('');

  // Section C: QUY TRÌNH NGHIỆP VỤ VÀ PHẠM VI THAY ĐỔI
  lines.push('---');
  lines.push('## C. QUY TRÌNH NGHIỆP VỤ VÀ PHẠM VI THAY ĐỔI');
  lines.push('');
  lines.push('### I. Quy trình nghiệp vụ tổng thể');
  lines.push(
    sectionC.overallWorkflow.trim() ||
      'Quy trình nghiệp vụ thực hiện liên thông giữa người dùng và các phân hệ chức năng tương ứng.'
  );
  lines.push('');

  lines.push('### II. Quy trình nghiệp vụ chi tiết');
  if (sectionC.subsystems.length > 0) {
    sectionC.subsystems.forEach((sub, sIdx) => {
      const subTitle = `${sIdx + 1}. Phân hệ ${sub.name.trim() || 'Chức năng'} (${sub.urdCode.trim() || `URD-${sIdx + 1}`})`;
      lines.push(`#### ${subTitle}`);
      if (sub.subProcesses.length > 0) {
        sub.subProcesses.forEach((proc, pIdx) => {
          const procTitle = proc.name.trim() || `${sIdx + 1}.${pIdx + 1}. Quy trình con`;
          lines.push(`- **${procTitle}**:`);
          lines.push(`  ${proc.description.trim() || 'Mô tả chi tiết luồng xử lý và phân vai thực hiện.'}`);
        });
      } else {
        lines.push('  *(Chưa có quy trình con chi tiết)*');
      }
      lines.push('');
    });
  } else {
    lines.push('*Chưa có danh sách phân hệ nghiệp vụ chi tiết.*');
    lines.push('');
  }

  // Section D: YÊU CẦU CHỨC NĂNG
  lines.push('---');
  lines.push('## D. YÊU CẦU CHỨC NĂNG');
  lines.push('');
  lines.push(`### I. ${featureName.toUpperCase()}`);
  lines.push('');
  lines.push('#### 1. Danh sách các API');
  lines.push('##### 1.1. Danh sách API của hệ thống hiện có:');
  if (sectionD.functional.internalApis.length > 0) {
    lines.push('| STT | Endpoint / Tên API | Method | Mô tả nghiệp vụ |');
    lines.push('| :---: | :--- | :---: | :--- |');
    sectionD.functional.internalApis.forEach((api, idx) => {
      lines.push(
        `| ${idx + 1} | \`${api.endpoint.trim() || '/api/endpoint'}\` | **${api.method}** | ${api.description.trim() || '-'} |`
      );
    });
  } else {
    lines.push('*Không có API nội bộ mới.*');
  }
  lines.push('');

  lines.push('##### 1.2. Danh sách API của hệ thống khác cần cung cấp:');
  if (sectionD.functional.externalApis.length > 0) {
    lines.push('| STT | Tên API | Method | Hệ thống cung cấp | Mô tả Input / Output chính |');
    lines.push('| :---: | :--- | :---: | :--- | :--- |');
    sectionD.functional.externalApis.forEach((api, idx) => {
      lines.push(
        `| ${idx + 1} | \`${api.name.trim() || 'api_name'}\` | **${api.method}** | ${api.providingSystem.trim() || 'Hệ thống ngoài'} | ${api.description.trim() || '-'} |`
      );
    });
  } else {
    lines.push('*Không yêu cầu API từ hệ thống ngoài.*');
  }
  lines.push('');

  lines.push('#### 2. Luồng nghiệp vụ chi tiết');
  if (sectionD.functional.subFunctions.length > 0) {
    sectionD.functional.subFunctions.forEach((fn, fIdx) => {
      const fnTitle = fn.name.trim() || `2.${fIdx + 1}. Chức năng con`;
      lines.push(`##### ${fnTitle}`);
      lines.push(`- **Mục tiêu**: ${fn.objective.trim() || 'Thực hiện nghiệp vụ theo yêu cầu.'}`);
      lines.push('- **Các bước thực hiện & Rẽ nhánh Đúng/Sai**:');
      if (fn.steps.length > 0) {
        fn.steps.forEach((st) => {
          lines.push(`  + **Bước ${st.stepNumber} [${st.actor.trim() || 'Hệ thống'}]**: ${st.action.trim()}`);
        });
      } else {
        lines.push('  + *(Chưa có các bước chi tiết)*');
      }

      if (fn.figmaUrl.trim()) {
        lines.push(`- **Giao diện / Link Figma**: ${fn.figmaUrl.trim()}`);
      }

      lines.push('- **Quy tắc xử lý, Thông báo lỗi nguyên văn & Ngoại lệ**:');
      if (fn.businessRules.trim()) {
        const brLines = fn.businessRules
          .trim()
          .split('\n')
          .map((l) => (l.trim().startsWith('-') || l.trim().startsWith('+') ? `  ${l.trim()}` : `  - ${l.trim()}`))
          .join('\n');
        lines.push(brLines);
      } else {
        lines.push('  - Tuân thủ quy chuẩn kiểm tra tính hợp lệ dữ liệu và thông báo lỗi rõ ràng cho người dùng.');
      }

      if (fn.uiFields?.trim()) {
        lines.push(`- **Các trường dữ liệu giao diện (UI)**: ${fn.uiFields.trim()}`);
      }
      lines.push('');
    });
  } else {
    lines.push('*Chưa có luồng chức năng con chi tiết.*');
    lines.push('');
  }

  // II. MÔ TẢ VỀ BÁO CÁO
  lines.push('### II. MÔ TẢ VỀ BÁO CÁO');
  if (sectionD.report.enabled && sectionD.report.reports.length > 0) {
    sectionD.report.reports.forEach((rep, rIdx) => {
      lines.push(`#### ${rep.groupName.trim() || `${rIdx + 1}. Nhóm báo cáo`}`);
      lines.push(`##### ${rep.name.trim() || `${rIdx + 1}.1. Báo cáo chi tiết`}`);
      lines.push(`- **Mục tiêu & Phạm vi**: ${rep.objective.trim() || 'Theo dõi và thống kê dữ liệu nghiệp vụ.'}`);
      lines.push(`- **Đầu vào báo cáo (Bộ lọc)**: ${rep.filters.trim() || 'Thời gian, Đơn vị, Trạng thái.'}`);
      lines.push(`- **Xử lý dữ liệu**: ${rep.processingLogic.trim() || 'Tổng hợp từ cơ sở dữ liệu giao dịch.'}`);
      lines.push(`- **Đầu ra báo cáo (Các cột & định dạng xuất Excel/PDF)**: ${rep.outputs.trim() || 'Xuất Excel tiêu chuẩn.'}`);
      lines.push('');
    });
  } else {
    lines.push('Không áp dụng cho chức năng này.');
    lines.push('');
  }

  // III. MÔ TẢ TIẾN TRÌNH (JOB/SCHEDULE)
  lines.push('### III. MÔ TẢ TIẾN TRÌNH (JOB/SCHEDULE)');
  if (sectionD.job.enabled && sectionD.job.jobs.length > 0) {
    sectionD.job.jobs.forEach((job, jIdx) => {
      lines.push(`#### ${job.name.trim() || `${jIdx + 1}. Tiến trình tự động`}`);
      lines.push(`- **${jIdx + 1}.1. Mục tiêu, phạm vi**: ${job.objective.trim() || 'Xử lý dữ liệu định kỳ tự động.'}`);
      lines.push(`- **${jIdx + 1}.2. Mô tả chi tiết nghiệp vụ**: ${job.businessLogic.trim() || 'Điều kiện kích hoạt và logic xử lý.'}`);
      lines.push(`- **${jIdx + 1}.3. Tham số cấu hình**: ${job.configParams.trim() || 'Cấu hình lịch chạy (cron), ngưỡng cảnh báo.'}`);
      lines.push('');
    });
  } else {
    lines.push('Không áp dụng cho chức năng này.');
    lines.push('');
  }

  // Section E: YÊU CẦU PHI CHỨC NĂNG
  lines.push('---');
  lines.push('## E. YÊU CẦU PHI CHỨC NĂNG');
  lines.push('');
  if (sectionE.selectedNfrs.length > 0) {
    lines.push('### Danh mục tiêu chuẩn phi chức năng áp dụng:');
    sectionE.selectedNfrs.forEach((nfr) => {
      lines.push(`- [x] ${nfr}`);
    });
    lines.push('');
  }
  if (sectionE.customNfr.trim()) {
    lines.push('### Yêu cầu bổ sung & Tiêu chuẩn tham chiếu:');
    lines.push(sectionE.customNfr.trim());
    lines.push('');
  }

  // Section F: KẾ HOẠCH THỰC HIỆN
  lines.push('---');
  lines.push('## F. KẾ HOẠCH THỰC HIỆN');
  lines.push('');
  lines.push('### I. Kế hoạch triển khai');
  if (sectionF.milestones.length > 0) {
    lines.push('| STT | Nội dung công việc | Đơn vị chủ trì | Đơn vị phối hợp | Kế hoạch dự kiến |');
    lines.push('| :---: | :--- | :--- | :--- | :--- |');
    sectionF.milestones.forEach((m, idx) => {
      lines.push(
        `| ${idx + 1} | ${m.taskName.trim() || 'Nội dung công việc'} | ${m.leadUnit.trim() || '-'} | ${m.coordinatingUnit.trim() || '-'} | ${m.expectedTimeline.trim() || '-'} |`
      );
    });
  } else {
    lines.push('*Chưa có lịch trình các mốc triển khai.*');
  }
  lines.push('');

  if (sectionF.riskManagement.trim()) {
    lines.push('### II. Quản trị rủi ro & Phương án giảm thiểu');
    lines.push(sectionF.riskManagement.trim());
    lines.push('');
  }

  // AI Directives & Output Instructions
  lines.push('---');
  lines.push('## CHỈ THỊ THỰC HIỆN DÀNH CHO AI (VNPT-URD-DOCX SKILL)');
  lines.push('Khi sinh tài liệu Word (.docx), hãy áp dụng nghiêm ngặt các chỉ thị sau:');
  if (sectionF.aiDirectives.proactiveExceptions) {
    lines.push(
      '- [x] **Tự động bổ sung các ngoại lệ chuẩn**: Phân tích kỹ các luồng nghiệp vụ và chủ động bổ sung các rẽ nhánh lỗi biên, timeout kết nối, rớt mạng, lỗi xác thực; nếu còn thông tin thiếu cần xác nhận từ nghiệp vụ, hãy đánh dấu rõ ràng `[Cần xác nhận: <nội dung>]`.'
    );
  }
  if (sectionF.aiDirectives.generateFlowDiagrams) {
    lines.push(
      '- [x] **Vẽ sơ đồ luồng nghiệp vụ tiếng Việt**: Tạo mã sơ đồ Mermaid/luồng trực quan bằng tiếng Việt mô tả trình tự tương tác giữa Khách hàng - Hệ thống - Bên thứ ba để chèn vào mục quy trình tương ứng.'
    );
  }
  if (sectionF.aiDirectives.strictVnptStandard) {
    lines.push(
      `- [x] **Tuân thủ định dạng VNPT-IT-DTC**: Giữ nguyên toàn bộ cấu trúc tiêu đề Mục A → F, căn lề chuẩn, bảng biểu có header màu xanh thương hiệu VNPT, xuất file đúng tên quy ước: \`${docFilename}\`.`
    );
  }
  lines.push('');
  lines.push('Hãy xuất file tài liệu ngay bây giờ theo các yêu cầu trên.');

  return lines.join('\n');
}

export function calculateCompletionStats(data: UrdFormData): {
  overallPercent: number;
  sections: SectionProgress[];
} {
  const sections: SectionProgress[] = [];

  // Cover
  const coverFields = [
    Boolean(data.cover.systemName.trim()),
    Boolean(data.cover.systemCode.trim()),
    Boolean(data.cover.featureName.trim()),
    Boolean(data.cover.featureCode.trim()),
  ];
  const coverCount = coverFields.filter(Boolean).length;
  const coverPercent = Math.round((coverCount / coverFields.length) * 100);
  sections.push({
    key: 'cover',
    label: 'Thông tin định danh (Trang bìa)',
    code: 'BÌA',
    percent: coverPercent,
    isComplete: coverPercent === 100,
  });

  // Section A
  const aFields = [
    Boolean(data.sectionA.objective.trim()),
    Boolean(data.sectionA.scope.trim()),
    data.sectionA.relatedDocs.length > 0,
    data.sectionA.glossary.length > 0,
  ];
  const aCount = aFields.filter(Boolean).length;
  const aPercent = Math.round((aCount / aFields.length) * 100);
  sections.push({
    key: 'sectionA',
    label: 'Tổng quan',
    code: 'MỤC A',
    percent: aPercent,
    isComplete: aPercent >= 75,
  });

  // Section B
  const bFields = [
    Boolean(data.sectionB.currentStatus.trim()),
    Boolean(data.sectionB.solutionValue.trim()),
    data.sectionB.actors.length > 0,
  ];
  const bCount = bFields.filter(Boolean).length;
  const bPercent = Math.round((bCount / bFields.length) * 100);
  sections.push({
    key: 'sectionB',
    label: 'Tổng quan hệ thống',
    code: 'MỤC B',
    percent: bPercent,
    isComplete: bPercent >= 66,
  });

  // Section C
  const cFields = [
    Boolean(data.sectionC.overallWorkflow.trim()),
    data.sectionC.subsystems.length > 0,
  ];
  const cCount = cFields.filter(Boolean).length;
  const cPercent = Math.round((cCount / cFields.length) * 100);
  sections.push({
    key: 'sectionC',
    label: 'Quy trình nghiệp vụ',
    code: 'MỤC C',
    percent: cPercent,
    isComplete: cPercent === 100,
  });

  // Section D
  const dApisCount =
    data.sectionD.functional.internalApis.length +
    data.sectionD.functional.externalApis.length;
  const dFunctionsCount = data.sectionD.functional.subFunctions.length;
  const dReportOk = !data.sectionD.report.enabled || data.sectionD.report.reports.length > 0;
  const dJobOk = !data.sectionD.job.enabled || data.sectionD.job.jobs.length > 0;
  const dFields = [dApisCount > 0, dFunctionsCount > 0, dReportOk, dJobOk];
  const dCount = dFields.filter(Boolean).length;
  const dPercent = Math.round((dCount / dFields.length) * 100);
  sections.push({
    key: 'sectionD',
    label: 'Yêu cầu chức năng',
    code: 'MỤC D',
    percent: dPercent,
    isComplete: dPercent >= 75,
  });

  // Section E
  const eFields = [
    data.sectionE.selectedNfrs.length > 0,
    Boolean(data.sectionE.customNfr.trim()),
  ];
  const eCount = eFields.filter(Boolean).length;
  const ePercent = Math.round((eCount / eFields.length) * 100);
  sections.push({
    key: 'sectionE',
    label: 'Yêu cầu phi chức năng',
    code: 'MỤC E',
    percent: ePercent,
    isComplete: ePercent >= 50,
  });

  // Section F
  const fFields = [
    data.sectionF.milestones.length > 0,
    Boolean(data.sectionF.riskManagement.trim()),
    Boolean(
      data.sectionF.aiDirectives.proactiveExceptions ||
        data.sectionF.aiDirectives.generateFlowDiagrams ||
        data.sectionF.aiDirectives.strictVnptStandard
    ),
  ];
  const fCount = fFields.filter(Boolean).length;
  const fPercent = Math.round((fCount / fFields.length) * 100);
  sections.push({
    key: 'sectionF',
    label: 'Kế hoạch thực hiện',
    code: 'MỤC F',
    percent: fPercent,
    isComplete: fPercent >= 66,
  });

  // Overall weighted percentage
  const total = sections.reduce((acc, s) => acc + s.percent, 0);
  const overallPercent = Math.round(total / sections.length);

  return {
    overallPercent,
    sections,
  };
}
