'use client';

import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import Link from 'next/link';
import { Eye, ArrowLeft, ExternalLink, Bot } from 'lucide-react';
import { Header, MobileTab } from '@/components/Header';
import { TocSidebar } from '@/components/TocSidebar';
import { PromptPreview } from '@/components/PromptPreview';
import { ResetConfirmModal } from '@/components/ResetConfirmModal';
import { ReviewModal } from '@/components/ReviewModal';
import { Toast, ToastMessage } from '@/components/Toast';
import {
  CoverMeta,
  SectionAOverviewComponent,
  SectionBSystemComponent,
  SectionCWorkflowComponent,
  SectionDFunctionalComponent,
  SectionENfrComponent,
  SectionFPlanComponent,
} from '@/components/sections';
import { EMPTY_FORM, SAMPLE_FORM_DATA } from '@/data/sampleData';
import { UrdFormData } from '@/types/urd';
import { calculateCompletionStats } from '@/utils/promptGenerator';
import { auditUrdCompleteness } from '@/utils/reviewAuditor';

const LOCAL_STORAGE_KEY = 'vnpt_urd_prompt_builder_v2';
const PREVIEW_VISIBILITY_KEY = 'vnpt_urd_show_preview_v2';

export default function CreateDocsPage() {
  const [formData, setFormData] = useState<UrdFormData>(EMPTY_FORM);
  const [isLoaded, setIsLoaded] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const [activeTargetId, setActiveTargetId] = useState<string>('section-cover');
  const [activeMobileTab, setActiveMobileTab] = useState<MobileTab>('form');
  const [showPromptPreview, setShowPromptPreview] = useState<boolean>(true);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const centerScrollContainerRef = useRef<HTMLDivElement>(null);

  // Helper to add toast notifications
  const addToast = useCallback(
    (type: 'success' | 'info' | 'warning', title: string, message?: string) => {
      const id = `toast-${Date.now()}-${Math.random()}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    },
    []
  );

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Safe client-side local storage loading to avoid SSR hydration mismatches
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setFormData((prev) => ({
            ...prev,
            ...parsed,
            cover: { ...prev.cover, ...(parsed.cover || {}) },
            sectionA: { ...prev.sectionA, ...(parsed.sectionA || {}) },
            sectionB: { ...prev.sectionB, ...(parsed.sectionB || {}) },
            sectionC: { ...prev.sectionC, ...(parsed.sectionC || {}) },
            sectionD: {
              ...prev.sectionD,
              functional: {
                ...prev.sectionD.functional,
                ...(parsed.sectionD?.functional || {}),
              },
              report: {
                ...prev.sectionD.report,
                ...(parsed.sectionD?.report || {}),
              },
              job: {
                ...prev.sectionD.job,
                ...(parsed.sectionD?.job || {}),
              },
            },
            sectionE: { ...prev.sectionE, ...(parsed.sectionE || {}) },
            sectionF: {
              ...prev.sectionF,
              ...(parsed.sectionF || {}),
              aiDirectives: {
                ...prev.sectionF.aiDirectives,
                ...(parsed.sectionF?.aiDirectives || {}),
              },
            },
          }));
          setLastSavedAt('vừa xong');
        }
      }

      const savedPreviewPref = localStorage.getItem(PREVIEW_VISIBILITY_KEY);
      if (savedPreviewPref !== null) {
        setShowPromptPreview(savedPreviewPref === 'true');
      }
    } catch {
      // Ignore read errors
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Safe client-side local storage auto-saving
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(formData));
      const now = new Date();
      const timeStr = now.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setLastSavedAt(timeStr);
    } catch {
      // Ignore write errors
    }
  }, [formData, isLoaded]);

  // Persist preview visibility preference
  const handleTogglePromptPreview = () => {
    if (window.innerWidth < 1280) {
      // On mobile/tablet, toggle between 'preview' and 'form'
      setActiveMobileTab((prev) => (prev === 'preview' ? 'form' : 'preview'));
    } else {
      setShowPromptPreview((prev) => {
        const nextVal = !prev;
        try {
          localStorage.setItem(PREVIEW_VISIBILITY_KEY, String(nextVal));
        } catch {
          // Ignore
        }
        return nextVal;
      });
    }
  };

  // Completion stats
  const completionStats = useMemo(() => {
    return calculateCompletionStats(formData);
  }, [formData]);

  const completedSectionsCount = useMemo(() => {
    return completionStats.sections.filter((s) => s.isComplete).length;
  }, [completionStats]);

  // Comprehensive Completeness & Audit Review Result
  const auditResult = useMemo(() => {
    return auditUrdCompleteness(formData);
  }, [formData]);

  // Handler for selecting TOC target
  const handleSelectTarget = (targetId: string) => {
    setActiveTargetId(targetId);

    // If on mobile/tablet and not in form view, switch to form view
    if (activeMobileTab !== 'form') {
      setActiveMobileTab('form');
    }

    // Smooth scroll to the target element
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Briefly flash element outline to guide BA's eye
        element.classList.add('ring-2', 'ring-sky-500', 'ring-offset-2');
        setTimeout(() => {
          element.classList.remove('ring-2', 'ring-sky-500', 'ring-offset-2');
        }, 1800);
      }
    }, 100);
  };

  // Observe active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = [
        'section-cover',
        'section-a',
        'section-a-1',
        'section-a-2',
        'section-a-3',
        'section-b',
        'section-b-1',
        'section-b-2',
        'section-c',
        'section-c-1',
        'section-c-2',
        'section-d',
        'section-d-1',
        'section-d-1-apis',
        'section-d-1-apis-internal',
        'section-d-1-apis-external',
        'section-d-1-subfunctions',
        'section-d-report',
        'section-d-job',
        'section-e',
        'section-f',
        'section-f-plan',
        'section-f-risk',
      ];

      const scrollPos = window.scrollY + 160;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (scrollPos >= top) {
            setActiveTargetId(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Load sample dataset
  const handleLoadSample = () => {
    setFormData(JSON.parse(JSON.stringify(SAMPLE_FORM_DATA)));
    addToast(
      'success',
      'Đã nạp dữ liệu mẫu thành công!',
      'Mẫu URD: Đăng ký dịch vụ Wi-Fi (FiberVNN) trên OneApp đã được điền từ Mục A → F.'
    );
  };

  // Reset form
  const handleResetForm = () => {
    setFormData(JSON.parse(JSON.stringify(EMPTY_FORM)));
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setLastSavedAt(null);
    addToast(
      'info',
      'Đã làm mới biểu mẫu',
      'Tất cả các trường đã được đặt về giá trị mặc định.'
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/40 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex flex-col font-sans text-slate-800 dark:text-slate-100 antialiased selection:bg-sky-100 selection:text-sky-900 dark:selection:bg-sky-900 dark:selection:text-sky-100 transition-colors duration-200">
      {/* Sticky Topbar Header */}
      <Header
        completionPercentage={completionStats.overallPercent}
        completedSections={completedSectionsCount}
        totalSections={completionStats.sections.length}
        lastSavedAt={lastSavedAt}
        missingRequiredCount={auditResult.missingRequired}
        showPromptPreview={showPromptPreview}
        onTogglePromptPreview={handleTogglePromptPreview}
        onOpenReviewModal={() => setIsReviewModalOpen(true)}
        onLoadSample={handleLoadSample}
        onOpenResetModal={() => setIsResetModalOpen(true)}
        activeMobileTab={activeMobileTab}
        onChangeMobileTab={setActiveMobileTab}
      />

      {/* Breadcrumb Navigation & Skill Banner */}
      <div className="border-b border-slate-200/60 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 backdrop-blur-xs transition-colors duration-200">
        <div className="max-w-[1720px] mx-auto px-3 sm:px-6 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-sky-700 dark:hover:text-sky-300 transition font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Trang chủ</span>
            </Link>
            <span className="text-slate-300 dark:text-slate-700">/</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">Tạo URD mới (Mục A → F)</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Skill placeholder */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-50 dark:bg-sky-950/70 border border-sky-200/80 dark:border-sky-800 text-sky-800 dark:text-sky-200 text-[11px] font-medium">
              <Bot className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>Skill tương ứng:</span>
              <code className="font-bold font-mono text-sky-900 dark:text-sky-200 bg-sky-100/80 dark:bg-slate-900 px-1 rounded">
                vnpt-urd-docx
              </code>
              <a
                href="#skill-link-placeholder"
                title="Đính link skill sau"
                className="text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-200 transition"
              >
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <Link
              href="/review-docs"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400 hover:text-sky-700 dark:hover:text-sky-300 transition ml-1"
            >
              <span>Chuyển sang Review URD →</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Responsive Workspace */}
      <main className="flex-1 max-w-[1720px] w-full mx-auto px-3 sm:px-6 py-4 sm:py-6">
        <div
          className={`grid grid-cols-1 gap-5 items-start ${
            showPromptPreview
              ? 'xl:grid-cols-[22%_minmax(0,1fr)_34%]'
              : 'xl:grid-cols-[22%_minmax(0,1fr)]'
          }`}
        >
          {/* ============================================================ */}
          {/* Pane 1: Left Interactive TOC Tree (22% Desktop)             */}
          {/* ============================================================ */}
          <div
            className={`xl:block sticky top-24 max-h-[calc(100vh-7.5rem)] ${
              activeMobileTab === 'toc' ? 'block' : 'hidden xl:block'
            }`}
          >
            <div className="h-[calc(100vh-7.5rem)]">
              <TocSidebar
                formData={formData}
                activeTargetId={activeTargetId}
                onSelectTarget={handleSelectTarget}
                onOpenReviewModal={() => setIsReviewModalOpen(true)}
              />
            </div>
          </div>

          {/* ============================================================ */}
          {/* Pane 2: Center Form Editor (Expands to 78% when preview is off) */}
          {/* ============================================================ */}
          <div
            ref={centerScrollContainerRef}
            className={`xl:block space-y-6 ${
              activeMobileTab === 'form' ? 'block' : 'hidden xl:block'
            }`}
          >
            {/* Top Card: Thông tin định danh tài liệu (Trang bìa) */}
            <CoverMeta
              data={formData.cover}
              onChange={(cover) => setFormData((prev) => ({ ...prev, cover }))}
            />

            {/* A. TỔNG QUAN */}
            <SectionAOverviewComponent
              data={formData.sectionA}
              onChange={(sectionA) => setFormData((prev) => ({ ...prev, sectionA }))}
            />

            {/* B. TỔNG QUAN HỆ THỐNG */}
            <SectionBSystemComponent
              data={formData.sectionB}
              onChange={(sectionB) => setFormData((prev) => ({ ...prev, sectionB }))}
            />

            {/* C. QUY TRÌNH NGHIỆP VỤ VÀ PHẠM VI THAY ĐỔI */}
            <SectionCWorkflowComponent
              data={formData.sectionC}
              onChange={(sectionC) => setFormData((prev) => ({ ...prev, sectionC }))}
            />

            {/* D. YÊU CẦU CHỨC NĂNG */}
            <SectionDFunctionalComponent
              data={formData.sectionD}
              featureName={formData.cover.featureName}
              onChange={(sectionD) => setFormData((prev) => ({ ...prev, sectionD }))}
            />

            {/* E. YÊU CẦU PHI CHỨC NĂNG */}
            <SectionENfrComponent
              data={formData.sectionE}
              onChange={(sectionE) => setFormData((prev) => ({ ...prev, sectionE }))}
            />

            {/* F. KẾ HOẠCH THỰC HIỆN */}
            <SectionFPlanComponent
              data={formData.sectionF}
              onChange={(sectionF) => setFormData((prev) => ({ ...prev, sectionF }))}
            />

            {/* Bottom Form Completion Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 text-white shadow-lg shadow-sky-500/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <h4 className="font-bold text-base">Hoàn thành soạn thảo URD?</h4>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/20 text-white">
                    {auditResult.overallScore}% Sẵn sàng
                  </span>
                </div>
                <p className="text-xs text-sky-100 max-w-md">
                  {auditResult.missingRequired > 0
                    ? `Hiện còn ${auditResult.missingRequired} mục bắt buộc chưa điền. Hãy nhấn "Kiểm tra URD" để rà soát chi tiết.`
                    : 'Tất cả các mục bắt buộc đã được điền đầy đủ theo chuẩn Mục A → F, sẵn sàng sinh tài liệu.'}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-xs transition border border-white/30 cursor-pointer"
                >
                  Rà soát ({auditResult.missingIssues.length} chưa điền)
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (window.innerWidth < 1280) {
                      setActiveMobileTab('preview');
                    } else {
                      setShowPromptPreview(true);
                      setTimeout(() => {
                        const el = document.getElementById('preview-pane');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 50);
                    }
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white text-sky-700 font-bold text-xs hover:bg-sky-50 transition shadow-md cursor-pointer"
                >
                  Xem Prompt →
                </button>
              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* Pane 3: Right Live Prompt Preview Panel (Toggleable)         */}
          {/* ============================================================ */}
          {showPromptPreview && (
            <div
              id="preview-pane"
              className={`xl:block sticky top-24 max-h-[calc(100vh-7.5rem)] animate-in fade-in zoom-in-95 duration-200 ${
                activeMobileTab === 'preview' ? 'block' : 'hidden xl:block'
              }`}
            >
              <div className="h-[calc(100vh-7.5rem)]">
                <PromptPreview
                  formData={formData}
                  missingRequiredCount={auditResult.missingRequired}
                  onOpenReviewModal={() => setIsReviewModalOpen(true)}
                  onClose={() => setShowPromptPreview(false)}
                  onCopySuccess={() =>
                    addToast(
                      'success',
                      'Đã sao chép Prompt!',
                      'Bạn có thể dán ngay vào Claude, GPT hoặc Antigravity với kỹ năng vnpt-urd-docx.'
                    )
                  }
                />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Floating Re-Open Button when Preview is Hidden on Desktop */}
      {!showPromptPreview && (
        <button
          type="button"
          onClick={() => setShowPromptPreview(true)}
          className="fixed right-6 bottom-8 z-30 hidden xl:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-sky-600 hover:bg-sky-700 text-white shadow-xl shadow-sky-600/30 transition-all font-semibold text-xs cursor-pointer animate-in fade-in slide-in-from-right-4 hover:scale-105"
          title="Mở khung xem trước Prompt"
        >
          <Eye className="w-4 h-4" />
          <span>Mở xem Prompt</span>
        </button>
      )}

      {/* Review & Completeness Audit Modal */}
      <ReviewModal
        isOpen={isReviewModalOpen}
        onClose={() => setIsReviewModalOpen(false)}
        auditResult={auditResult}
        onNavigateToTarget={handleSelectTarget}
      />

      {/* Reset Confirmation Modal */}
      <ResetConfirmModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleResetForm}
      />

      {/* Toast Notification Container */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
