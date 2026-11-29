'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  FileSearch,
  Copy,
  Check,
  Download,
  Sparkles,
  ArrowLeft,
  FileText,
  ShieldCheck,
  Bot,
  ExternalLink,
  RotateCcw,
  ListChecks,
  AlertTriangle,
  Layers,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const DEFAULT_FILE_NAME = 'ONEAPP_DKWIFI_URD_v1.0.docx';

const SAMPLE_RAW_REQUIREMENTS = `Yêu cầu nghiệp vụ ban đầu:
- Hệ thống: OneApp (Ứng dụng di động VNPT)
- Chức năng: Đăng ký dịch vụ Wi-Fi (Internet cáp quang FiberVNN) trực tuyến cho khách hàng mới toàn quốc.
- Tích hợp:
  + CABMAN: API check_fiber_port kiểm tra hộp cáp quang Splitter và port còn trống theo tọa độ GPS.
  + eKYC Core: Chụp ảnh CCCD 2 mặt và quét sinh trắc học khuôn mặt.
  + ĐHSXKD: Khởi tạo phiếu điều hành thi công thực địa cho kỹ thuật viên.
- Ràng buộc:
  + Khoảng cách kéo cáp tối đa 300m.
  + Bắt buộc ký hợp đồng điện tử qua OTP SMS 6 số có hiệu lực 120s.
  + Quét hủy đơn PENDING_OTP > 48h vào lúc 23:00 hàng ngày và hoàn trả port CABMAN.
  + Báo cáo sản xuất kinh doanh xuất Excel .xlsx.`;

export default function ReviewDocsPage() {
  const [fileName, setFileName] = useState<string>(DEFAULT_FILE_NAME);
  const [rawRequirements, setRawRequirements] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  // Generate the review prompt
  const reviewPrompt = useMemo(() => {
    const fileTarget = fileName.trim() || '<Tên_file_URD.docx>';
    const reqText = rawRequirements.trim() || '<Dán prompt hoặc mô tả nghiệp vụ gốc vào đây>';

    return `Sử dụng skill vnpt-urd-reviewer để rà soát và kiểm định chất lượng tài liệu URD đính kèm: \`${fileTarget}\`.

Hãy thực hiện các kiểm tra sau:
1. Kiểm tra độ đầy đủ theo toàn bộ Mục lục chuẩn VNPT-IT-DTC (Trang bìa, Quá trình thay đổi, Mục lục, Phần A đến F) — chỉ rõ mục nào còn thiếu, bị bỏ trống hoặc chưa đủ sâu.
2. Đối chiếu nội dung từng phần với yêu cầu gốc bên dưới xem đã đúng và đủ nghiệp vụ, luồng rẽ nhánh Đúng/Sai, thông báo lỗi nguyên văn, API, báo cáo và tiến trình Job chưa.
3. Kiểm tra chất lượng kỹ thuật: bảng đặc tả yêu cầu 7 cột (đủ 5 tiểu mục), bảng mô tả trường UI 5 cột, vệ sinh chữ mẫu template, lỗi chính tả chuẩn hóa và bảo mật (không lộ mật khẩu/token).
4. Lập bảng Đề xuất chỉnh sửa đánh mã (S1, S2, S3...) kèm nội dung đề xuất cụ thể và mức độ ưu tiên.

Lưu ý: Chỉ dừng ở bước báo cáo review và chờ tôi duyệt các mã đề xuất, CHƯA tự ý sửa hoặc xuất lại file \`.docx\`.

---
Yêu cầu / Prompt gốc ban đầu (nếu có):
${reqText}`;
  }, [fileName, rawRequirements]);

  // Statistics
  const stats = useMemo(() => {
    const characters = reviewPrompt.length;
    const words = reviewPrompt.trim() ? reviewPrompt.trim().split(/\s+/).length : 0;
    const lines = reviewPrompt.split('\n').length;
    return { characters, words, lines };
  }, [reviewPrompt]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reviewPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = reviewPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const cleanFileName = fileName.replace(/\.docx$/i, '').trim() || 'URD_DOC';
    const blob = new Blob([reviewPrompt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Prompt_Review_${cleanFileName}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleLoadSample = () => {
    setFileName('ONEAPP_DKWIFI_URD_v1.0.docx');
    setRawRequirements(SAMPLE_RAW_REQUIREMENTS);
  };

  const handleReset = () => {
    setFileName('');
    setRawRequirements('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex flex-col font-sans text-slate-800 dark:text-slate-100 antialiased selection:bg-sky-100 selection:text-sky-900 dark:selection:bg-sky-900 dark:selection:text-sky-100 transition-colors duration-200">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Logo & Breadcrumb */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-sky-600 via-indigo-600 to-blue-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 shrink-0 hover:scale-105 transition"
              title="Về Trang chủ"
            >
              <FileSearch className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  VNPT URD Quality Reviewer
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 uppercase">
                  Audit AI
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Thẩm định & Kiểm định chất lượng tài liệu URD chuẩn VNPT-IT-DTC
              </p>
            </div>
          </div>

          {/* Right Actions & Navigation */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/create-docs"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition shadow-xs"
            >
              <span className="hidden sm:inline">← Soạn URD mới</span>
              <span className="sm:hidden">Soạn URD</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Trang chủ</span>
            </Link>

            {/* Light / Dark Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Sub-banner with Skill details */}
      <div className="border-b border-slate-200/60 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Link href="/" className="hover:text-sky-700 dark:hover:text-sky-300 transition">
              Trang chủ
            </Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">Review & Thẩm định URD</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 text-[11px] font-medium">
              <Bot className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Skill tương ứng:</span>
              <code className="font-bold font-mono text-indigo-950 dark:text-indigo-200 bg-indigo-100/90 dark:bg-slate-900 px-1.5 py-0.5 rounded border border-indigo-200/60 dark:border-indigo-800">
                vnpt-urd-reviewer
              </code>
              <Link
                href="/#guide"
                title="Xem hướng dẫn và tải skill vnpt-urd-reviewer"
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200 transition"
              >
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <span className="text-[11px] text-slate-500 dark:text-slate-400 hidden md:inline">
              Tác giả: <strong className="text-slate-700 dark:text-slate-200">VennTran</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Intro Hero Section */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-4 transition-colors duration-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/60 dark:border-indigo-800 px-2.5 py-1 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                Kiểm định chất lượng URD tự động bằng AI
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Sinh Prompt Review & Thẩm định File Word URD
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                Sau khi có file <code className="text-sky-700 dark:text-sky-300 font-semibold font-mono">.docx</code> URD từ skill <code className="text-sky-700 dark:text-sky-300 font-semibold font-mono">vnpt-urd-docx</code>, hãy sử dụng prompt chuẩn này kết hợp skill <code className="text-indigo-700 dark:text-indigo-300 font-semibold font-mono">vnpt-urd-reviewer</code> để rà soát lỗi cấu trúc, tính toàn vẹn nghiệp vụ và nhận bảng đề xuất chỉnh sửa (S1, S2...).
              </p>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={handleLoadSample}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/70 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 border border-indigo-200 dark:border-indigo-800 rounded-xl transition shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Nạp dữ liệu mẫu</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition shadow-xs cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                <span>Xóa trắng</span>
              </button>
            </div>
          </div>
        </div>

        {/* Two Columns: Input Form (Left) & Generated Prompt Box (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Input Settings (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-5 space-y-4 transition-colors duration-200">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <FileText className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  1. Tên file URD cần thẩm định
                </h3>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Tên file tài liệu Word (.docx) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="VD: ONEAPP_DKWIFI_URD_v1.0.docx"
                  className="w-full text-xs sm:text-sm font-mono rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Đảm bảo tên file trùng khớp với file đính kèm trong session trò chuyện cùng AI.
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-5 space-y-4 transition-colors duration-200">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  2. Yêu cầu / Prompt gốc ban đầu (Tùy chọn)
                </h3>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Nội dung yêu cầu nghiệp vụ / prompt gốc
                </label>
                <textarea
                  rows={9}
                  value={rawRequirements}
                  onChange={(e) => setRawRequirements(e.target.value)}
                  placeholder="Dán prompt ban đầu hoặc tóm tắt yêu cầu nghiệp vụ gốc vào đây để AI đối chiếu xem file docx đã phản ánh đầy đủ chưa..."
                  className="w-full text-xs rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition leading-relaxed font-mono"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Nếu không có, prompt vẫn tự động yêu cầu AI kiểm tra tính hợp lệ toàn diện theo chuẩn Mục lục VNPT.
                </p>
              </div>
            </div>

            {/* 4 Pillars Guide Card */}
            <div className="bg-gradient-to-br from-indigo-50/50 via-sky-50/40 to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 rounded-2xl border border-indigo-200/70 dark:border-slate-800 p-5 space-y-3 transition-colors duration-200">
              <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300 flex items-center gap-1.5">
                <ListChecks className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                4 Trọng tâm kiểm định của Skill
              </h4>
              <ul className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-800">
                    1
                  </span>
                  <span><strong>Độ đầy đủ:</strong> Soát toàn bộ Trang bìa, Quá trình thay đổi, Mục lục, Phần A đến F.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-800">
                    2
                  </span>
                  <span><strong>Tính đúng nghiệp vụ:</strong> Luồng Đúng/Sai, thông báo lỗi nguyên văn, API, Báo cáo & Job.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-800">
                    3
                  </span>
                  <span><strong>Kỹ thuật & An toàn:</strong> Bảng 7 cột, bảng UI 5 cột, xóa văn bản mẫu, không lộ token.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-800">
                    4
                  </span>
                  <span><strong>Đề xuất có mã S1, S2...:</strong> Chờ bạn duyệt mã trước khi tiến hành chỉnh sửa.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Prompt Output Box (7 cols) */}
          <div className="lg:col-span-7 space-y-4 sticky top-24">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-indigo-200/90 dark:border-indigo-900/70 shadow-md shadow-indigo-500/5 dark:shadow-slate-950/40 overflow-hidden flex flex-col transition-colors duration-200">
              {/* Header Box */}
              <div className="p-4 bg-gradient-to-r from-indigo-50/90 dark:from-indigo-950/50 via-sky-50/40 dark:via-slate-900 to-white dark:to-slate-900 border-b border-indigo-100 dark:border-indigo-900/50 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-600 text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      Nội dung Prompt Review hoàn chỉnh
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Bấm sao chép và gửi trực tiếp kèm file URD cho AI
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    {stats.words} từ
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    {stats.characters} ký tự
                  </span>
                </div>
              </div>

              {/* Action Buttons Top Bar */}
              <div className="p-3 bg-slate-50/90 dark:bg-slate-800/90 border-b border-slate-200/80 dark:border-slate-700/80 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition shadow-xs cursor-pointer ${
                    copied
                      ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                      : 'bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white shadow-indigo-500/20'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Đã sao chép Prompt Review!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao chép Prompt Review</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition shadow-xs cursor-pointer"
                  title="Tải prompt dưới dạng file .txt"
                >
                  <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  <span>Tải .txt</span>
                </button>
              </div>

              {/* Prompt Text Viewer */}
              <div className="p-5 bg-slate-50/70 dark:bg-slate-950 font-mono text-xs text-slate-800 dark:text-slate-200 leading-relaxed max-h-[520px] overflow-y-auto select-all">
                <pre className="whitespace-pre-wrap break-words font-mono font-normal">
                  {reviewPrompt}
                </pre>
              </div>

              {/* Bottom Instruction Footer */}
              <div className="p-3.5 bg-indigo-50/50 dark:bg-indigo-950/40 border-t border-indigo-100 dark:border-indigo-900/50 text-xs text-indigo-900 dark:text-indigo-300 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>
                    Đính kèm file <code className="font-mono font-bold text-indigo-950 dark:text-indigo-200 bg-indigo-100/80 dark:bg-slate-800 px-1 py-0.5 rounded">{fileName || '<Tên_file_URD.docx>'}</code> cùng prompt này khi chat với AI.
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 font-mono">
                  {stats.lines} dòng
                </span>
              </div>
            </div>

            {/* Safety reminder */}
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong>Lưu ý quan trọng:</strong> Prompt này yêu cầu AI{' '}
                <em>chỉ báo cáo kết quả review và chờ duyệt các mã đề xuất</em>, tuyệt đối không tự ý viết lại file cho đến khi bạn xác nhận từng mã S1, S2...
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-slate-200/80 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 text-center text-xs text-slate-500 dark:text-slate-400 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            VNPT URD Quality Reviewer • Chuẩn tài liệu VNPT-IT-DTC
          </div>
          <div>
            Tác giả: <strong className="text-slate-800 dark:text-white font-bold">VennTran</strong>
          </div>
        </div>
      </footer>
    </div>
  );
}
