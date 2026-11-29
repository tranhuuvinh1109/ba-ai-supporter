'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  RotateCcw,
  FileCode2,
  Compass,
  Edit3,
  Eye,
  EyeOff,
  ClipboardCheck,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

export type MobileTab = 'toc' | 'form' | 'preview';

interface HeaderProps {
  completionPercentage: number;
  completedSections: number;
  totalSections: number;
  lastSavedAt: string | null;
  missingRequiredCount: number;
  showPromptPreview: boolean;
  onTogglePromptPreview: () => void;
  onOpenReviewModal: () => void;
  onLoadSample: () => void;
  onOpenResetModal: () => void;
  activeMobileTab: MobileTab;
  onChangeMobileTab: (tab: MobileTab) => void;
}

export const Header: React.FC<HeaderProps> = ({
  completionPercentage,
  completedSections,
  totalSections,
  lastSavedAt,
  missingRequiredCount,
  showPromptPreview,
  onTogglePromptPreview,
  onOpenReviewModal,
  onLoadSample,
  onOpenResetModal,
  activeMobileTab,
  onChangeMobileTab,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors duration-200">
      <div className="max-w-[1720px] mx-auto px-3 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-4">
          {/* Logo & Title */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group hover:opacity-95 transition"
            title="Về Trang chủ VNPT URD AI Studio"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20 shrink-0 group-hover:scale-105 transition">
              <FileCode2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-sky-600 dark:group-hover:text-sky-400 transition">
                  VNPT URD Prompt Builder
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800 uppercase">
                  Mục A → F
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="hidden sm:inline">Chuẩn VNPT-IT-DTC</span>
                <span className="hidden md:inline font-medium text-slate-400 dark:text-slate-500">• VennTran</span>
                {lastSavedAt && (
                  <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium text-[11px]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>Đã lưu nháp ({lastSavedAt})</span>
                  </span>
                )}
              </div>
            </div>
          </Link>

          {/* Progress Tracker (Desktop & Tablet) */}
          <div className="hidden lg:flex flex-col items-center max-w-xs w-full px-4">
            <div className="w-full flex justify-between items-center text-xs mb-1.5">
              <span className="font-medium text-slate-600 dark:text-slate-300">Tiến độ URD:</span>
              <span className="font-bold text-sky-600 dark:text-sky-400">
                {completionPercentage}% ({completedSections}/{totalSections} mục)
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-200/60 dark:border-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  completionPercentage >= 90
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500'
                    : 'bg-gradient-to-r from-sky-500 to-indigo-500'
                }`}
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Toggle Prompt Preview Button */}
            <button
              type="button"
              onClick={onTogglePromptPreview}
              className={`inline-flex items-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl transition shadow-xs cursor-pointer border ${
                showPromptPreview
                  ? 'bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border-sky-200/80 dark:border-sky-800 hover:bg-sky-100/90'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
              title={showPromptPreview ? 'Ẩn khung xem trước Prompt' : 'Hiện khung xem trước Prompt'}
            >
              {showPromptPreview ? (
                <>
                  <EyeOff className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  <span className="hidden md:inline">Ẩn Prompt</span>
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  <span className="hidden md:inline">Xem Prompt</span>
                </>
              )}
            </button>

            {/* Review / Audit Completeness Button */}
            <button
              type="button"
              onClick={onOpenReviewModal}
              className={`inline-flex items-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl transition shadow-xs cursor-pointer border ${
                missingRequiredCount > 0
                  ? 'bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100/90 text-amber-900 dark:text-amber-200 border-amber-300 dark:border-amber-700 ring-2 ring-amber-500/10'
                  : 'bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100/90 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-700 ring-2 ring-emerald-500/10'
              }`}
              title="Kiểm tra xem phần nào còn thiếu hoặc chưa điền"
            >
              <ClipboardCheck className="w-4 h-4 text-sky-700 dark:text-sky-400 shrink-0" />
              <span className="hidden md:inline">Kiểm tra URD</span>
              <span className="md:hidden">Kiểm tra</span>

              {missingRequiredCount > 0 ? (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-600 text-white">
                  <AlertCircle className="w-3 h-3" />
                  {missingRequiredCount} thiếu
                </span>
              ) : (
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-600 text-white">
                  <CheckCircle2 className="w-3 h-3" />
                  Chuẩn
                </span>
              )}
            </button>

            {/* Load Sample Button */}
            <button
              type="button"
              onClick={onLoadSample}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3.5 sm:py-2 text-xs sm:text-sm font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100/90 dark:hover:bg-sky-900/60 border border-sky-200/80 dark:border-sky-800 rounded-xl transition shadow-xs cursor-pointer"
              title="Tải bộ dữ liệu mẫu Đăng ký Wi-Fi FiberVNN trên OneApp"
            >
              <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400 animate-pulse shrink-0" />
              <span className="hidden sm:inline">Dùng dữ liệu mẫu</span>
              <span className="sm:hidden">Mẫu</span>
            </button>

            {/* Reset Form Button */}
            <button
              type="button"
              onClick={onOpenResetModal}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-xl transition shadow-xs cursor-pointer"
              title="Xóa form và bắt đầu lại từ đầu"
            >
              <RotateCcw className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="hidden sm:inline">Làm mới</span>
            </button>

            {/* Light / Dark Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile & Tablet View Switcher (3 Tabs: Mục lục | Nhập liệu | Xem Prompt) */}
        <div className="flex xl:hidden items-center justify-between py-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex rounded-xl bg-slate-100/90 dark:bg-slate-800/90 p-1 w-full max-w-md mx-auto gap-1">
            <button
              type="button"
              onClick={() => onChangeMobileTab('toc')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 text-xs font-semibold rounded-lg transition ${
                activeMobileTab === 'toc'
                  ? 'bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Mục lục
            </button>

            <button
              type="button"
              onClick={() => onChangeMobileTab('form')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 text-xs font-semibold rounded-lg transition ${
                activeMobileTab === 'form'
                  ? 'bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              Nhập liệu
            </button>

            <button
              type="button"
              onClick={() => onChangeMobileTab('preview')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2.5 text-xs font-semibold rounded-lg transition ${
                activeMobileTab === 'preview'
                  ? 'bg-white dark:bg-slate-700 text-sky-700 dark:text-sky-300 shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Xem Prompt ({completionPercentage}%)
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
