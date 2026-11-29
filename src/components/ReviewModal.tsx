'use client';

import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Filter,
  Sparkles,
} from 'lucide-react';
import { UrdAuditResult } from '@/utils/reviewAuditor';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  auditResult: UrdAuditResult;
  onNavigateToTarget: (targetId: string) => void;
}

type FilterType = 'all' | 'missing' | 'required_missing' | 'completed';

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  auditResult,
  onNavigateToTarget,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('missing');

  if (!isOpen) return null;

  const handleJumpTo = (targetId: string) => {
    onClose();
    onNavigateToTarget(targetId);
  };

  const firstMissingIssue = auditResult.missingIssues[0];

  // Filter issues
  const filteredIssues = auditResult.allIssues.filter((issue) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'missing') return !issue.isCompleted;
    if (activeFilter === 'required_missing') return !issue.isCompleted && issue.severity === 'required';
    if (activeFilter === 'completed') return issue.isCompleted;
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-200 transition-colors duration-200">
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-sky-50 via-indigo-50/40 to-white dark:from-slate-900 dark:via-slate-900 dark:to-slate-900 border-b border-slate-200/80 dark:border-slate-800 shrink-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                    Kiểm tra mức độ hoàn thiện URD
                  </h3>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800">
                    Audit Review
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Rà soát toàn diện các trường còn thiếu hoặc cần bổ sung theo chuẩn Mục A → F
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Readiness Score Summary Card */}
          <div className="mt-4 p-3.5 rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center font-bold text-sm shrink-0 shadow-xs ${
                  auditResult.overallScore >= 90
                    ? 'bg-emerald-500 text-white'
                    : auditResult.overallScore >= 60
                    ? 'bg-amber-500 text-white'
                    : 'bg-rose-500 text-white'
                }`}
              >
                <span>{auditResult.overallScore}%</span>
                <span className="text-[9px] uppercase font-normal tracking-tight opacity-90">Điểm</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ${
                      auditResult.statusBadge.color === 'emerald'
                        ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                        : auditResult.statusBadge.color === 'amber'
                        ? 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                        : 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                    }`}
                  >
                    {auditResult.statusBadge.label}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {auditResult.statusBadge.description}
                </p>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="flex items-center gap-2 text-xs border-t sm:border-t-0 sm:border-l border-slate-100 dark:border-slate-700 pt-2 sm:pt-0 sm:pl-4 shrink-0">
              <div className="text-center px-2">
                <div className="font-bold text-rose-600 dark:text-rose-400 text-sm">
                  {auditResult.missingRequired}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Bắt buộc thiếu</div>
              </div>
              <div className="text-center px-2 border-l border-slate-100 dark:border-slate-700">
                <div className="font-bold text-amber-600 dark:text-amber-400 text-sm">
                  {auditResult.missingRecommended}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Khuyến nghị</div>
              </div>
              <div className="text-center px-2 border-l border-slate-100 dark:border-slate-700">
                <div className="font-bold text-emerald-600 dark:text-emerald-400 text-sm">
                  {auditResult.completedChecks}/{auditResult.totalChecks}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400">Đã điền</div>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <span className="text-slate-400 dark:text-slate-500 flex items-center gap-1 text-[11px] mr-1 shrink-0">
              <Filter className="w-3 h-3" />
              Lọc:
            </span>

            <button
              type="button"
              onClick={() => setActiveFilter('missing')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition shrink-0 ${
                activeFilter === 'missing'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              Chưa điền ({auditResult.missingIssues.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('required_missing')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition shrink-0 ${
                activeFilter === 'required_missing'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              Bắt buộc thiếu ({auditResult.missingRequired})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition shrink-0 ${
                activeFilter === 'all'
                  ? 'bg-slate-800 dark:bg-slate-700 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              Tất cả các mục ({auditResult.totalChecks})
            </button>

            <button
              type="button"
              onClick={() => setActiveFilter('completed')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition shrink-0 ${
                activeFilter === 'completed'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
              }`}
            >
              Đã hoàn thành ({auditResult.completedChecks})
            </button>
          </div>
        </div>

        {/* Scrollable Issue List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 bg-slate-50/60 dark:bg-slate-950/60">
          {filteredIssues.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                Không có mục nào trong bộ lọc này!
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {activeFilter === 'missing' || activeFilter === 'required_missing'
                  ? 'Tuyệt vời! Bạn đã hoàn thành tất cả các mục yêu cầu theo tiêu chuẩn VNPT URD.'
                  : 'Chưa có dữ liệu cho bộ lọc này.'}
              </p>
            </div>
          ) : (
            filteredIssues.map((issue) => {
              const isMissing = !issue.isCompleted;
              const isReq = issue.severity === 'required';

              return (
                <div
                  key={issue.id}
                  className={`p-3.5 sm:p-4 rounded-xl border transition-all ${
                    isMissing
                      ? isReq
                        ? 'bg-white dark:bg-slate-900 border-rose-200/90 dark:border-rose-900/60 hover:border-rose-300 dark:hover:border-rose-700 shadow-xs'
                        : 'bg-white dark:bg-slate-900 border-amber-200/90 dark:border-amber-900/60 hover:border-amber-300 dark:hover:border-amber-700 shadow-xs'
                      : 'bg-slate-50/80 dark:bg-slate-800/40 border-slate-200/70 dark:border-slate-800 opacity-90'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="mt-0.5 shrink-0">
                        {issue.isCompleted ? (
                          <div className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                        ) : isReq ? (
                          <div className="w-5 h-5 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                            <AlertCircle className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                            <AlertTriangle className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>

                      <div className="space-y-1 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                            {issue.sectionCode}
                          </span>
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                            {issue.fieldLabel}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                              issue.isCompleted
                                ? 'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                                : isReq
                                ? 'bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                                : 'bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                            }`}
                          >
                            {issue.isCompleted
                              ? 'Đã điền'
                              : isReq
                              ? 'Bắt buộc'
                              : 'Khuyến nghị'}
                          </span>
                        </div>

                        <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {issue.description}
                        </div>

                        {issue.suggestion && (
                          <div className="text-[11px] text-slate-400 dark:text-slate-500 italic">
                            💡 Gợi ý: {issue.suggestion}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Action button: Đi tới mục này */}
                    <button
                      type="button"
                      onClick={() => handleJumpTo(issue.targetId)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition self-end sm:self-center shrink-0 cursor-pointer bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800"
                    >
                      <span>Đi tới mục này</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-500" />
            <span>Mục bắt buộc cần được điền đầy đủ để AI sinh tài liệu không bị gián đoạn.</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200/80 dark:hover:bg-slate-700 rounded-xl transition cursor-pointer"
            >
              Đóng
            </button>

            {firstMissingIssue && (
              <button
                type="button"
                onClick={() => handleJumpTo(firstMissingIssue.targetId)}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 active:bg-sky-800 rounded-xl transition shadow-xs cursor-pointer"
              >
                <span>Điền mục còn thiếu ({firstMissingIssue.sectionCode})</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
