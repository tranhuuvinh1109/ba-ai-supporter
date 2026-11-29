'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Layers,
  Cpu,
  GitBranch,
  Settings,
  ShieldCheck,
  Calendar,
  Compass,
  AlertCircle,
} from 'lucide-react';
import { UrdFormData } from '@/types/urd';

interface TocSidebarProps {
  formData: UrdFormData;
  activeTargetId: string;
  onSelectTarget: (targetId: string) => void;
  onOpenReviewModal?: () => void;
}

interface TocNode {
  id: string;
  targetId: string;
  code: string;
  title: string;
  isFilled: boolean;
  icon?: React.ReactNode;
  children?: TocNode[];
}

export const TocSidebar: React.FC<TocSidebarProps> = ({
  formData,
  activeTargetId,
  onSelectTarget,
  onOpenReviewModal,
}) => {
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [onlyIncomplete, setOnlyIncomplete] = useState<boolean>(false);

  const toggleCollapse = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCollapsedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Dynamic feature name uppercase
  const dynamicFeatureTitle = formData.cover.featureName.trim()
    ? formData.cover.featureName.trim().toUpperCase()
    : 'TÊN CHỨC NĂNG';

  // Build tree nodes reflecting official VNPT URD Table of Contents
  const tocTree: TocNode[] = [
    {
      id: 'toc-cover',
      targetId: 'section-cover',
      code: 'TRANG BÌA',
      title: 'Thông tin định danh tài liệu',
      icon: <FileText className="w-4 h-4 text-sky-600" />,
      isFilled: Boolean(
        formData.cover.systemName &&
          formData.cover.systemCode &&
          formData.cover.featureName &&
          formData.cover.featureCode
      ),
    },
    {
      id: 'toc-a',
      targetId: 'section-a',
      code: 'A',
      title: 'TỔNG QUAN',
      icon: <Layers className="w-4 h-4 text-indigo-500" />,
      isFilled: Boolean(formData.sectionA.objective),
      children: [
        {
          id: 'toc-a-1',
          targetId: 'section-a-1',
          code: 'I',
          title: 'Mục đích & phạm vi tài liệu',
          isFilled: Boolean(formData.sectionA.objective || formData.sectionA.scope),
        },
        {
          id: 'toc-a-2',
          targetId: 'section-a-2',
          code: 'II',
          title: 'Tài liệu liên quan',
          isFilled: formData.sectionA.relatedDocs.length > 0,
        },
        {
          id: 'toc-a-3',
          targetId: 'section-a-3',
          code: 'III',
          title: 'Giải thích thuật ngữ viết tắt',
          isFilled: formData.sectionA.glossary.length > 0,
        },
      ],
    },
    {
      id: 'toc-b',
      targetId: 'section-b',
      code: 'B',
      title: 'TỔNG QUAN HỆ THỐNG',
      icon: <Cpu className="w-4 h-4 text-blue-500" />,
      isFilled: Boolean(formData.sectionB.solutionValue && formData.sectionB.actors.length > 0),
      children: [
        {
          id: 'toc-b-1',
          targetId: 'section-b-1',
          code: 'I',
          title: 'Mục đích hệ thống',
          isFilled: Boolean(formData.sectionB.currentStatus || formData.sectionB.solutionValue),
        },
        {
          id: 'toc-b-2',
          targetId: 'section-b-2',
          code: 'II',
          title: 'Đối tượng người dùng (Actors)',
          isFilled: formData.sectionB.actors.length > 0,
        },
      ],
    },
    {
      id: 'toc-c',
      targetId: 'section-c',
      code: 'C',
      title: 'QUY TRÌNH NGHIỆP VỤ & THAY ĐỔI',
      icon: <GitBranch className="w-4 h-4 text-teal-600" />,
      isFilled: Boolean(formData.sectionC.overallWorkflow && formData.sectionC.subsystems.length > 0),
      children: [
        {
          id: 'toc-c-1',
          targetId: 'section-c-1',
          code: 'I',
          title: 'Quy trình nghiệp vụ tổng thể',
          isFilled: Boolean(formData.sectionC.overallWorkflow),
        },
        {
          id: 'toc-c-2',
          targetId: 'section-c-2',
          code: 'II',
          title: 'Quy trình nghiệp vụ chi tiết',
          isFilled: formData.sectionC.subsystems.length > 0,
        },
      ],
    },
    {
      id: 'toc-d',
      targetId: 'section-d',
      code: 'D',
      title: 'YÊU CẦU CHỨC NĂNG',
      icon: <Settings className="w-4 h-4 text-cyan-600" />,
      isFilled: Boolean(
        formData.sectionD.functional.subFunctions.length > 0 ||
          formData.sectionD.functional.internalApis.length > 0
      ),
      children: [
        {
          id: 'toc-d-1',
          targetId: 'section-d-1',
          code: 'I',
          title: dynamicFeatureTitle,
          isFilled: Boolean(
            formData.sectionD.functional.internalApis.length > 0 ||
              formData.sectionD.functional.subFunctions.length > 0
          ),
          children: [
            {
              id: 'toc-d-1-api',
              targetId: 'section-d-1-apis',
              code: '1',
              title: 'Danh sách các API',
              isFilled: Boolean(
                formData.sectionD.functional.internalApis.length > 0 ||
                  formData.sectionD.functional.externalApis.length > 0
              ),
              children: [
                {
                  id: 'toc-d-1-api-in',
                  targetId: 'section-d-1-apis-internal',
                  code: '1.1',
                  title: 'API của hệ thống hiện có',
                  isFilled: formData.sectionD.functional.internalApis.length > 0,
                },
                {
                  id: 'toc-d-1-api-ex',
                  targetId: 'section-d-1-apis-external',
                  code: '1.2',
                  title: 'API hệ thống khác cung cấp',
                  isFilled: formData.sectionD.functional.externalApis.length > 0,
                },
              ],
            },
            {
              id: 'toc-d-1-workflow',
              targetId: 'section-d-1-subfunctions',
              code: '2',
              title: 'Luồng nghiệp vụ chi tiết',
              isFilled: formData.sectionD.functional.subFunctions.length > 0,
            },
          ],
        },
        {
          id: 'toc-d-2',
          targetId: 'section-d-report',
          code: 'II',
          title: 'Mô tả về Báo cáo',
          isFilled: !formData.sectionD.report.enabled || formData.sectionD.report.reports.length > 0,
        },
        {
          id: 'toc-d-3',
          targetId: 'section-d-job',
          code: 'III',
          title: 'Mô tả Tiến trình (Job/Schedule)',
          isFilled: !formData.sectionD.job.enabled || formData.sectionD.job.jobs.length > 0,
        },
      ],
    },
    {
      id: 'toc-e',
      targetId: 'section-e',
      code: 'E',
      title: 'YÊU CẦU PHI CHỨC NĂNG',
      icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
      isFilled: formData.sectionE.selectedNfrs.length > 0,
    },
    {
      id: 'toc-f',
      targetId: 'section-f',
      code: 'F',
      title: 'KẾ HOẠCH THỰC HIỆN',
      icon: <Calendar className="w-4 h-4 text-amber-600" />,
      isFilled: formData.sectionF.milestones.length > 0,
      children: [
        {
          id: 'toc-f-1',
          targetId: 'section-f-plan',
          code: 'I',
          title: 'Kế hoạch triển khai',
          isFilled: formData.sectionF.milestones.length > 0,
        },
        {
          id: 'toc-f-2',
          targetId: 'section-f-risk',
          code: 'II',
          title: 'Quản trị rủi ro & Chỉ thị AI',
          isFilled: Boolean(formData.sectionF.riskManagement),
        },
      ],
    },
  ];

  // Helper to test if a node or any child is incomplete
  const isNodeOrChildrenIncomplete = (node: TocNode): boolean => {
    if (!node.isFilled) return true;
    if (node.children && node.children.length > 0) {
      return node.children.some((c) => isNodeOrChildrenIncomplete(c));
    }
    return false;
  };

  const renderNode = (node: TocNode, depth: number = 0) => {
    if (onlyIncomplete && !isNodeOrChildrenIncomplete(node)) {
      return null;
    }

    const hasChildren = node.children && node.children.length > 0;
    const isCollapsed = Boolean(collapsedSections[node.id]);
    const isActive =
      activeTargetId === node.targetId ||
      Boolean(node.children?.some((c) => c.targetId === activeTargetId));

    return (
      <div key={node.id} className="select-none">
        <div
          onClick={() => onSelectTarget(node.targetId)}
          className={`group flex items-center justify-between py-1.5 px-2 rounded-lg cursor-pointer transition-all text-xs font-medium ${
            activeTargetId === node.targetId
              ? 'bg-sky-100/90 dark:bg-sky-950/80 text-sky-900 dark:text-sky-200 font-semibold shadow-xs'
              : isActive
              ? 'bg-sky-50/60 dark:bg-sky-950/40 text-slate-800 dark:text-slate-200'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100/70 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100'
          }`}
          style={{ paddingLeft: `${Math.max(8, depth * 14 + 8)}px` }}
        >
          <div className="flex items-center gap-1.5 min-w-0 flex-1 pr-1">
            {hasChildren ? (
              <button
                type="button"
                onClick={(e) => toggleCollapse(node.id, e)}
                className="p-0.5 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 rounded transition-colors shrink-0"
                aria-label="Toggle section"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>
            ) : depth > 0 ? (
              <span className="w-3.5 h-3.5 flex items-center justify-center shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600 group-hover:bg-sky-400 transition-colors" />
              </span>
            ) : null}

            {node.icon && <span className="shrink-0">{node.icon}</span>}

            <span className="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-sky-200/80 dark:group-hover:bg-sky-900/80 group-hover:text-sky-900 dark:group-hover:text-sky-200 transition-colors">
              {node.code}
            </span>

            <span className="truncate" title={node.title}>
              {node.title}
            </span>
          </div>

          <div className="shrink-0 ml-1">
            {node.isFilled ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            ) : (
              <span
                className="w-2 h-2 rounded-full border border-amber-400 bg-amber-100 dark:bg-amber-950/80 inline-block"
                title="Mục này chưa điền hoặc còn thiếu"
              />
            )}
          </div>
        </div>

        {hasChildren && !isCollapsed && (
          <div className="space-y-0.5 mt-0.5 border-l border-slate-200/60 dark:border-slate-800 ml-3">
            {node.children!.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const totalIncompleteRoots = tocTree.filter((n) => isNodeOrChildrenIncomplete(n)).length;

  return (
    <aside className="h-full flex flex-col bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden transition-colors duration-200">
      {/* Top Header */}
      <div className="p-3.5 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/70 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-sky-500/10 dark:bg-sky-500/20 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <Compass className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                Mục lục URD
              </h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Chuẩn VNPT-IT-DTC</p>
            </div>
          </div>

          {onOpenReviewModal && (
            <button
              type="button"
              onClick={onOpenReviewModal}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 dark:text-sky-400 hover:text-sky-900 dark:hover:text-sky-300 hover:underline cursor-pointer"
            >
              <AlertCircle className="w-3 h-3 text-amber-500" />
              Chi tiết thiếu
            </button>
          )}
        </div>

        {/* Filter Toggle: Tất cả vs Chỉ mục còn thiếu */}
        <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800/90 p-0.5 rounded-lg text-[11px]">
          <button
            type="button"
            onClick={() => setOnlyIncomplete(false)}
            className={`flex-1 py-1 px-2 rounded-md font-medium transition text-center ${
              !onlyIncomplete
                ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Tất cả mục
          </button>
          <button
            type="button"
            onClick={() => setOnlyIncomplete(true)}
            className={`flex-1 py-1 px-2 rounded-md font-medium transition text-center flex items-center justify-center gap-1 ${
              onlyIncomplete
                ? 'bg-amber-500 text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <span>Chưa điền</span>
            {totalIncompleteRoots > 0 && (
              <span className={`px-1 py-0.2 rounded-full text-[9px] font-bold ${
                onlyIncomplete ? 'bg-white/30 text-white' : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
              }`}>
                {totalIncompleteRoots}
              </span>
            )}
          </button>
        </div>
      </div>

      <nav aria-label="Mục lục URD" className="flex-1 overflow-y-auto p-2.5 space-y-1 text-slate-700 dark:text-slate-300">
        {tocTree.map((rootNode) => renderNode(rootNode, 0))}
      </nav>

      <div className="p-3 bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-slate-900 dark:to-slate-900 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Tự động đồng bộ AI Prompt</span>
        </div>
      </div>
    </aside>
  );
};
