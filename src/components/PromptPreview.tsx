'use client';

import React, { useState, useMemo } from 'react';
import {
  Copy,
  Check,
  Download,
  Sparkles,
  FileText,
  Bot,
  AlertTriangle,
  ArrowRight,
  PanelRightClose,
} from 'lucide-react';
import { UrdFormData } from '@/types/urd';
import { generateUrdPrompt, getOutputFilename } from '@/utils/promptGenerator';

interface PromptPreviewProps {
  formData: UrdFormData;
  missingRequiredCount?: number;
  onOpenReviewModal?: () => void;
  onClose?: () => void;
  onCopySuccess: () => void;
}

export const PromptPreview: React.FC<PromptPreviewProps> = ({
  formData,
  missingRequiredCount = 0,
  onOpenReviewModal,
  onClose,
  onCopySuccess,
}) => {
  const [copied, setCopied] = useState(false);

  // Real-time generated prompt
  const generatedPrompt = useMemo(() => {
    return generateUrdPrompt(formData);
  }, [formData]);

  // Statistics
  const stats = useMemo(() => {
    const characters = generatedPrompt.length;
    const words = generatedPrompt.trim()
      ? generatedPrompt.trim().split(/\s+/).length
      : 0;
    const lines = generatedPrompt.split('\n').length;
    return { characters, words, lines };
  }, [generatedPrompt]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      onCopySuccess();
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = generatedPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onCopySuccess();
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const sys = (formData.cover.systemCode.trim() || 'SYS').toUpperCase();
    const feat = (formData.cover.featureCode.trim() || 'FEAT').toUpperCase();
    const filename = `${sys}_${feat}_URD_prompt.txt`;

    const blob = new Blob([generatedPrompt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const outputDocxName = getOutputFilename(formData.cover);

  return (
    <aside className="bg-white dark:bg-slate-900 rounded-2xl border border-sky-200/90 dark:border-sky-900/60 shadow-md shadow-sky-500/5 dark:shadow-slate-950/40 flex flex-col h-full overflow-hidden transition-all duration-300">
      {/* Top Header & Toolbar */}
      <div className="p-4 bg-gradient-to-r from-sky-50/90 dark:from-sky-950/50 via-indigo-50/40 dark:via-slate-900 to-white dark:to-slate-900 border-b border-sky-100 dark:border-slate-800 flex flex-col gap-3 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Live Prompt Preview
                </h3>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Tự động sinh prompt theo cấu trúc Mục A → F
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Counter Badges */}
            <div className="hidden sm:flex items-center gap-1.5 text-[11px]">
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                {stats.words.toLocaleString()} từ
              </span>
              <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium">
                {stats.characters.toLocaleString()} ký tự
              </span>
            </div>

            {/* Toggle Close Button */}
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                title="Thu gọn / Ẩn khung Prompt"
              >
                <PanelRightClose className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl transition shadow-xs cursor-pointer ${
              copied
                ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                : 'bg-sky-600 hover:bg-sky-700 text-white shadow-sky-500/20 active:bg-sky-800'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Đã sao chép Prompt!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Sao chép Prompt</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 active:bg-slate-100 dark:active:bg-slate-600 border border-slate-200 dark:border-slate-700 rounded-xl transition shadow-xs cursor-pointer"
            title="Tải prompt dưới dạng file .txt"
          >
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span className="hidden sm:inline">Tải .txt</span>
          </button>
        </div>
      </div>

      {/* Target docx info pill */}
      <div className="px-4 py-2 bg-sky-50/60 dark:bg-sky-950/50 border-b border-sky-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-sky-800 dark:text-sky-300 shrink-0">
        <div className="flex items-center gap-1.5 truncate">
          <FileText className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0" />
          <span className="truncate">
            File đích: <strong className="font-mono text-sky-900 dark:text-sky-200">{outputDocxName}</strong>
          </span>
        </div>
        <span className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 font-mono text-[10px] shrink-0 ml-1">
          vnpt-urd-docx
        </span>
      </div>

      {/* Review alert banner if missing required fields */}
      {missingRequiredCount > 0 && onOpenReviewModal && (
        <div
          onClick={onOpenReviewModal}
          className="px-4 py-2 bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100/80 dark:hover:bg-amber-900/60 border-b border-amber-200/80 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-200 flex items-center justify-between cursor-pointer transition select-none shrink-0"
        >
          <div className="flex items-center gap-2 truncate">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="truncate">
              Còn <strong>{missingRequiredCount} mục bắt buộc</strong> chưa điền
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 dark:text-sky-400 shrink-0">
            Kiểm tra ngay
            <ArrowRight className="w-3 h-3" />
          </span>
        </div>
      )}

      {/* Document-style Live Prompt Text Display */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-50/90 dark:bg-slate-950 font-mono text-xs leading-relaxed text-slate-800 dark:text-slate-200 select-text">
        <pre className="whitespace-pre-wrap break-words font-mono font-normal">
          {generatedPrompt}
        </pre>
      </div>

      {/* Bottom Footer Help */}
      <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between shrink-0">
        <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
          <Bot className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
          Dán prompt vào AI kích hoạt skill <code className="text-sky-700 dark:text-sky-400 font-semibold">vnpt-urd-docx</code>
        </span>
        <span className="text-[10px] text-slate-400 dark:text-slate-500">
          {stats.lines} dòng
        </span>
      </div>
    </aside>
  );
};
