'use client';

import React, { useState } from 'react';
import {
  Calendar,
  Plus,
  Trash2,
  ChevronDown,
  ChevronRight,
  Bot,
  CheckSquare,
  Square,
} from 'lucide-react';
import { SectionFPlan, MilestoneItem, AiDirectives } from '@/types/urd';

interface SectionFPlanProps {
  data: SectionFPlan;
  onChange: (updated: SectionFPlan) => void;
}

export const SectionFPlanComponent: React.FC<SectionFPlanProps> = ({
  data,
  onChange,
}) => {
  const [isRiskOpen, setIsRiskOpen] = useState(Boolean(data.riskManagement));

  const updateField = <K extends keyof SectionFPlan>(field: K, value: SectionFPlan[K]) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  // Milestones management
  const addMilestone = () => {
    const newMilestone: MilestoneItem = {
      id: `mile-${Date.now()}`,
      taskName: '',
      leadUnit: 'VNPT-IT-DTC',
      coordinatingUnit: '',
      expectedTimeline: '',
    };
    updateField('milestones', [...data.milestones, newMilestone]);
  };

  const updateMilestone = (id: string, field: keyof MilestoneItem, val: string) => {
    const updated = data.milestones.map((m) =>
      m.id === id ? { ...m, [field]: val } : m
    );
    updateField('milestones', updated);
  };

  const removeMilestone = (id: string) => {
    updateField(
      'milestones',
      data.milestones.filter((m) => m.id !== id)
    );
  };

  // AI Directives management
  const toggleDirective = (key: keyof AiDirectives) => {
    updateField('aiDirectives', {
      ...data.aiDirectives,
      [key]: !data.aiDirectives[key],
    });
  };

  return (
    <section
      id="section-f"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-6 transition-all hover:border-slate-300 dark:hover:border-slate-700"
    >
      {/* Header title badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide uppercase px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800">
                F. KẾ HOẠCH THỰC HIỆN
              </span>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Kế hoạch triển khai & Chỉ thị AI</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Xác định lộ trình các mốc Golive, phân vai các đơn vị phối hợp và thiết lập chỉ lệnh cho trợ lý AI.
            </p>
          </div>
        </div>
      </div>

      {/* Sub-item I: Kế hoạch triển khai */}
      <div id="section-f-plan" className="space-y-4 pt-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              I
            </span>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Kế hoạch triển khai</h3>
            <span className="text-xs text-slate-400">({data.milestones.length} hạng mục)</span>
          </div>

          <button
            type="button"
            onClick={addMilestone}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 px-3 py-1.5 rounded-lg transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm hạng mục
          </button>
        </div>

        {data.milestones.length === 0 ? (
          <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-900/30">
            Chưa có mốc tiến độ nào. Nhấn &quot;Thêm hạng mục&quot; để khai báo các giai đoạn URD, Phát triển, SIT, UAT và Golive.
          </div>
        ) : (
          <div className="space-y-2.5">
            {data.milestones.map((m, idx) => (
              <div
                key={m.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 bg-slate-50/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700 items-center text-xs"
              >
                <div className="md:col-span-1 text-slate-500 dark:text-slate-400 font-semibold text-center hidden md:block">
                  #{idx + 1}
                </div>
                <div className="md:col-span-4">
                  <input
                    type="text"
                    value={m.taskName}
                    onChange={(e) => updateMilestone(m.id, 'taskName', e.target.value)}
                    placeholder="Nội dung công việc (VD: Kiểm thử SIT & UAT...)"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-sky-500 bg-white dark:bg-slate-950"
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="text"
                    value={m.leadUnit}
                    onChange={(e) => updateMilestone(m.id, 'leadUnit', e.target.value)}
                    placeholder="Đơn vị chủ trì"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-sky-500 bg-white dark:bg-slate-950"
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="text"
                    value={m.coordinatingUnit}
                    onChange={(e) => updateMilestone(m.id, 'coordinatingUnit', e.target.value)}
                    placeholder="Đơn vị phối hợp"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-sky-500 bg-white dark:bg-slate-950"
                  />
                </div>
                <div className="md:col-span-2">
                  <input
                    type="text"
                    value={m.expectedTimeline}
                    onChange={(e) => updateMilestone(m.id, 'expectedTimeline', e.target.value)}
                    placeholder="Kế hoạch dự kiến"
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-sky-500 bg-white dark:bg-slate-950"
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeMilestone(m.id)}
                    className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition"
                    title="Xóa hạng mục"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sub-item II: Quản trị rủi ro (Collapsible) */}
      <div id="section-f-risk" className="pt-3 border-t border-slate-100 dark:border-slate-800">
        <div
          onClick={() => setIsRiskOpen(!isRiskOpen)}
          className="flex items-center justify-between p-3 rounded-xl bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-100/70 dark:hover:bg-slate-800 cursor-pointer select-none transition border border-slate-200/60 dark:border-slate-700"
        >
          <div className="flex items-center gap-2">
            <span className="text-slate-500 dark:text-slate-400">
              {isRiskOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              II
            </span>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
              Quản trị rủi ro & Phương án giảm thiểu (Tùy chọn)
            </span>
          </div>

          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            {isRiskOpen ? 'Thu gọn' : 'Nhấn để mở rộng'}
          </span>
        </div>

        {isRiskOpen && (
          <div className="mt-3 pl-0 sm:pl-3">
            <textarea
              rows={3}
              value={data.riskManagement}
              onChange={(e) => updateField('riskManagement', e.target.value)}
              placeholder="VD: Rủi ro nghẽn API kết nối CABMAN vào giờ cao điểm: Thiết lập bộ nhớ đệm (Redis Cache) cho thông tin hạ tầng theo khu vực và cơ chế Retry tự động có kiểm soát Exponential Backoff..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 p-3 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition leading-relaxed"
            />
          </div>
        )}
      </div>

      {/* 3 AI Directive Checkboxes */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
            Chỉ thị quan trọng dành cho AI (Skill vnpt-urd-docx)
          </h4>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {/* Directive 1 */}
          <div
            onClick={() => toggleDirective('proactiveExceptions')}
            className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer select-none transition ${
              data.aiDirectives.proactiveExceptions
                ? 'bg-sky-50/70 dark:bg-sky-950/50 border-sky-300 dark:border-sky-700 text-slate-800 dark:text-slate-100'
                : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <div className="mt-0.5 shrink-0 text-sky-600 dark:text-sky-400">
              {data.aiDirectives.proactiveExceptions ? (
                <CheckSquare className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              )}
            </div>
            <div className="text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                Tự động bổ sung các ngoại lệ chuẩn và đánh dấu [Cần xác nhận: ...] với thông tin còn thiếu.
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                AI sẽ phân tích luồng và tự động sinh các nhánh xử lý ngoại lệ (mất kết nối, lỗi timeout, sai mật khẩu) chuẩn nghiệp vụ VNPT.
              </p>
            </div>
          </div>

          {/* Directive 2 */}
          <div
            onClick={() => toggleDirective('generateFlowDiagrams')}
            className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer select-none transition ${
              data.aiDirectives.generateFlowDiagrams
                ? 'bg-sky-50/70 dark:bg-sky-950/50 border-sky-300 dark:border-sky-700 text-slate-800 dark:text-slate-100'
                : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <div className="mt-0.5 shrink-0 text-sky-600 dark:text-sky-400">
              {data.aiDirectives.generateFlowDiagrams ? (
                <CheckSquare className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              )}
            </div>
            <div className="text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                Vẽ sơ đồ luồng nghiệp vụ tiếng Việt chèn vào tài liệu.
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Tạo mã sơ đồ tuần tự (Sequence Diagram) và sơ đồ luồng (Flowchart) mô tả trực quan các tương tác giữa Khách hàng - Hệ thống.
              </p>
            </div>
          </div>

          {/* Directive 3 */}
          <div
            onClick={() => toggleDirective('strictVnptStandard')}
            className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer select-none transition ${
              data.aiDirectives.strictVnptStandard
                ? 'bg-sky-50/70 dark:bg-sky-950/50 border-sky-300 dark:border-sky-700 text-slate-800 dark:text-slate-100'
                : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <div className="mt-0.5 shrink-0 text-sky-600 dark:text-sky-400">
              {data.aiDirectives.strictVnptStandard ? (
                <CheckSquare className="w-4 h-4 text-sky-600 dark:text-sky-400" />
              ) : (
                <Square className="w-4 h-4 text-slate-400 dark:text-slate-500" />
              )}
            </div>
            <div className="text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-100">
                Xuất file .docx giữ nguyên định dạng mẫu VNPT-IT-DTC và tên file quy ước.
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Bảo toàn cấu trúc tiêu đề Mục A → F, kiểu chữ tiêu chuẩn, bảng biểu màu xanh VNPT và quy ước đặt tên file chuẩn hóa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
