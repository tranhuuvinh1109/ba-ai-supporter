'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Download,
  Copy,
  Check,
  FileCode2,
  FileText,
  FileSearch,
  Sparkles,
  Eye,
  X,
  HelpCircle,
} from 'lucide-react';
import {
  SKILL_RESOURCES,
  AI_PLATFORM_GUIDES,
  SkillResource,
  AiPlatformGuide,
} from '@/data/skillGuides';

interface UserGuideSectionProps {
  onShowToast?: (title: string, message?: string, type?: 'success' | 'info') => void;
}

export const UserGuideSection: React.FC<UserGuideSectionProps> = ({ onShowToast }) => {
  const [selectedPlatform, setSelectedPlatform] = useState<'gemini' | 'chatgpt' | 'grok' | 'claude'>('gemini');
  const [previewingSkill, setPreviewingSkill] = useState<SkillResource | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeGuide: AiPlatformGuide =
    AI_PLATFORM_GUIDES.find((g) => g.id === selectedPlatform) || AI_PLATFORM_GUIDES[0];

  const handleCopyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(label);
      if (onShowToast) {
        onShowToast('Đã sao chép thành công!', `Đã sao chép nội dung ${label} vào bộ nhớ tạm.`, 'success');
      }
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(label);
      if (onShowToast) {
        onShowToast('Đã sao chép thành công!', `Đã sao chép nội dung ${label} vào bộ nhớ tạm.`, 'success');
      }
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  return (
    <section id="guide" className="space-y-12 max-w-6xl mx-auto pt-8 border-t border-slate-200/80 dark:border-slate-800 scroll-mt-24">
      {/* 1. Header of Guide Section */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 border border-sky-200/60 dark:border-sky-800 uppercase tracking-wider">
          <HelpCircle className="w-3.5 h-3.5 text-sky-500" />
          Cẩm nang Hướng dẫn Sử dụng
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Cách Tích hợp Skills & Thực thi URD trên Gemini, ChatGPT, Grok
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Tạo tài liệu Word URD chuẩn VNPT hoặc thẩm định chất lượng chỉ qua 4 bước: Nạp Skill vào AI → Tạo Prompt trên web → Dán cho AI → Nhận file <code className="font-mono text-sky-600 dark:text-sky-400 font-semibold">.docx</code> hoàn chỉnh!
        </p>
      </div>

      {/* 2. End-to-End Visual Workflow Timeline (4 Steps) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Step 1 */}
        <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs hover:border-sky-300 dark:hover:border-sky-700 transition">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 font-bold flex items-center justify-center text-xs shadow-xs border border-sky-200/60 dark:border-sky-800">
              01
            </span>
            <span className="text-[11px] font-semibold text-slate-400">Chuẩn bị</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Lấy Skill & File Mẫu
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Tải <code className="text-sky-600 dark:text-sky-400 font-mono">SKILL.md</code> và file Word mẫu <code className="text-sky-600 dark:text-sky-400 font-mono">urd_template.docx</code> ở kho tài nguyên bên dưới.
          </p>
        </div>

        {/* Step 2 */}
        <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs hover:border-blue-300 dark:hover:border-blue-700 transition">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-xs shadow-xs border border-blue-200/60 dark:border-blue-800">
              02
            </span>
            <span className="text-[11px] font-semibold text-slate-400">Cài đặt</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Nạp Skill vào AI
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Dán nội dung SKILL.md vào Instructions của <strong>Gemini Gems</strong>, <strong>Custom GPT</strong> hoặc đính kèm trực tiếp trong chat <strong>Grok</strong>.
          </p>
        </div>

        {/* Step 3 */}
        <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-700 transition">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold flex items-center justify-center text-xs shadow-xs border border-indigo-200/60 dark:border-indigo-800">
              03
            </span>
            <span className="text-[11px] font-semibold text-slate-400">Prompt</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Tạo & Copy Prompt
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Vào <Link href="/create-docs" className="text-indigo-600 dark:text-indigo-400 font-medium underline">/create-docs</Link> hoặc <Link href="/review-docs" className="text-indigo-600 dark:text-indigo-400 font-medium underline">/review-docs</Link>, điền thông tin và bấm <strong>Sao chép Prompt</strong>.
          </p>
        </div>

        {/* Step 4 */}
        <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs hover:border-emerald-300 dark:hover:border-emerald-700 transition">
          <div className="flex items-center justify-between">
            <span className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center text-xs shadow-xs border border-emerald-200/60 dark:border-emerald-800">
              04
            </span>
            <span className="text-[11px] font-semibold text-slate-400">Kết quả</span>
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            AI Thực thi & Bàn giao
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Dán prompt vào AI. AI tự điền vào file Word mẫu hoặc thẩm định danh sách đề xuất sửa đổi mã <strong>S1, S2...</strong>!
          </p>
        </div>
      </div>

      {/* 3. Skill Resources Repository (Cards to Download & Preview) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Kho Tài nguyên AI Skills VNPT (Sẵn sàng tải về)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Các gói tài nguyên nằm trực tiếp trong thư mục <code className="font-mono text-slate-700 dark:text-slate-300 font-semibold">public/skills/</code> của hệ thống
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SKILL_RESOURCES.map((skill) => (
            <div
              key={skill.id}
              className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-5 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header badge & title */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-50 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800">
                      {skill.badge}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{skill.title}</span>
                    </h4>
                    <code className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400 bg-sky-50 dark:bg-slate-800 px-2 py-0.5 rounded border border-sky-200 dark:border-slate-700 inline-block">
                      {skill.name}
                    </code>
                  </div>

                  <div className="w-10 h-10 rounded-2xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    {skill.id === 'vnpt-urd-docx' ? (
                      <FileCode2 className="w-5 h-5" />
                    ) : (
                      <FileSearch className="w-5 h-5" />
                    )}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {skill.shortDesc}
                </p>

                {/* File list */}
                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Các tệp cấu thành trong skill:
                  </div>
                  <div className="space-y-1.5">
                    {skill.files.map((file) => (
                      <div
                        key={file.name}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {file.type === 'docx' ? (
                            <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                          ) : (
                            <FileCode2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <span className="font-mono font-bold text-slate-800 dark:text-slate-200 truncate block">
                              {file.name}
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate block">
                              {file.description}
                            </span>
                          </div>
                        </div>

                        <a
                          href={file.path}
                          download={file.name}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200 dark:border-sky-800 shrink-0 transition"
                        >
                          <Download className="w-3 h-3" />
                          <span>Tải</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="pt-4 flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => handleCopyText(skill.skillMdContent, `Skill ${skill.name}`)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 active:scale-95 transition"
                >
                  {copiedId === `Skill ${skill.name}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600 dark:text-emerald-400">Đã chép Chỉ dẫn!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép Chỉ dẫn SKILL.md</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewingSkill(skill)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 transition"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem nội dung</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Platform-Specific Setup Guide (Interactive Tabs) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 border border-sky-200/60 dark:border-sky-800 px-2 py-0.5 rounded">
              Hướng dẫn từng nền tảng
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Chọn Trợ lý AI của bạn để xem cách nạp Skill:
            </h3>
          </div>

          {/* Platform Tabs */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setSelectedPlatform('gemini')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedPlatform === 'gemini'
                  ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs ring-1 ring-sky-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Google Gemini</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedPlatform('chatgpt')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedPlatform === 'chatgpt'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs ring-1 ring-emerald-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>ChatGPT (OpenAI)</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedPlatform('grok')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedPlatform === 'grok'
                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs ring-1 ring-indigo-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>xAI Grok</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedPlatform('claude')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedPlatform === 'claude'
                  ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs ring-1 ring-amber-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Claude & Agents</span>
            </button>
          </div>
        </div>

        {/* Selected Guide Details */}
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700">
            <div>
              <div className="flex items-center gap-2.5">
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  Hướng dẫn cấu hình cho {activeGuide.name}
                </h4>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800">
                  {activeGuide.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {activeGuide.description}
              </p>
            </div>
          </div>

          {/* Steps List */}
          <div className="space-y-3.5">
            {activeGuide.steps.map((st, sIdx) => (
              <div
                key={st.title}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-white dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 transition hover:border-slate-300 dark:hover:border-slate-600"
              >
                <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-xs mt-0.5">
                  {sIdx + 1}
                </div>
                <div className="flex-1 space-y-1 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white text-sm">
                    {st.title}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {st.details}
                  </p>
                  {st.highlight && (
                    <div className="mt-2 p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/50 border border-amber-200/70 dark:border-amber-800 text-amber-900 dark:text-amber-200 font-medium leading-relaxed">
                      💡 {st.highlight}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pro-tip callout */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-50/80 via-indigo-50/50 to-white dark:from-slate-800/70 dark:via-slate-800/50 dark:to-slate-800/30 border border-sky-200/80 dark:border-slate-700 flex items-start gap-3 text-xs">
            <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <span className="font-bold text-slate-900 dark:text-white">
                Mẹo chuyên gia (Pro Tip cho {activeGuide.name}):
              </span>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeGuide.proTip}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Modal to Preview Skill Content */}
      {previewingSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-50 via-indigo-50/40 to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                  <FileCode2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Nội dung tệp SKILL.md ({previewingSkill.name})
                    </h3>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Toàn bộ hướng dẫn và quy tắc định dạng VNPT được AI đọc để thực thi
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyText(previewingSkill.skillMdContent, `Skill ${previewingSkill.name}`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 active:scale-95 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Sao chép toàn bộ</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewingSkill(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Markdown Body */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-1 font-mono text-xs text-slate-800 dark:text-slate-200 bg-slate-50/50 dark:bg-slate-950/70 whitespace-pre-wrap leading-relaxed select-text">
              {previewingSkill.skillMdContent}
            </div>

            {/* Footer */}
            <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 shrink-0">
              <span>Đường dẫn tệp: <code className="font-mono">{previewingSkill.skillMdPath}</code></span>
              <button
                type="button"
                onClick={() => setPreviewingSkill(null)}
                className="px-4 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition font-medium"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
