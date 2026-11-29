'use client';

import React, { useState } from 'react';
import {
  GitBranch,
  Plus,
  Trash2,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { SectionCWorkflow, SubsystemItem, SubProcessItem } from '@/types/urd';

interface SectionCWorkflowProps {
  data: SectionCWorkflow;
  onChange: (updated: SectionCWorkflow) => void;
}

export const SectionCWorkflowComponent: React.FC<SectionCWorkflowProps> = ({
  data,
  onChange,
}) => {
  const [collapsedSubsystems, setCollapsedSubsystems] = useState<Record<string, boolean>>({});

  const toggleSubsystem = (id: string) => {
    setCollapsedSubsystems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateField = <K extends keyof SectionCWorkflow>(
    field: K,
    value: SectionCWorkflow[K]
  ) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  // Subsystems management
  const addSubsystem = () => {
    const nextIdx = data.subsystems.length + 1;
    const newSubsys: SubsystemItem = {
      id: `subsys-${Date.now()}`,
      name: '',
      urdCode: `URD-1.${nextIdx}`,
      subProcesses: [
        {
          id: `proc-${Date.now()}-1`,
          name: `1.${nextIdx}. Quy trình con`,
          description: '',
        },
      ],
    };
    updateField('subsystems', [...data.subsystems, newSubsys]);
  };

  const updateSubsystem = (id: string, field: keyof SubsystemItem, val: unknown) => {
    const updated = data.subsystems.map((s) =>
      s.id === id ? { ...s, [field]: val } : s
    );
    updateField('subsystems', updated);
  };

  const removeSubsystem = (id: string) => {
    updateField(
      'subsystems',
      data.subsystems.filter((s) => s.id !== id)
    );
  };

  // Sub-process management inside a subsystem
  const addSubProcess = (subsysId: string) => {
    const subsys = data.subsystems.find((s) => s.id === subsysId);
    if (!subsys) return;

    const nextProcIdx = subsys.subProcesses.length + 1;
    const newProc: SubProcessItem = {
      id: `proc-${Date.now()}`,
      name: `Quy trình con ${nextProcIdx}`,
      description: '',
    };

    updateSubsystem(subsysId, 'subProcesses', [...subsys.subProcesses, newProc]);
  };

  const updateSubProcess = (
    subsysId: string,
    procId: string,
    field: keyof SubProcessItem,
    val: string
  ) => {
    const subsys = data.subsystems.find((s) => s.id === subsysId);
    if (!subsys) return;

    const updatedProcs = subsys.subProcesses.map((p) =>
      p.id === procId ? { ...p, [field]: val } : p
    );
    updateSubsystem(subsysId, 'subProcesses', updatedProcs);
  };

  const removeSubProcess = (subsysId: string, procId: string) => {
    const subsys = data.subsystems.find((s) => s.id === subsysId);
    if (!subsys) return;

    updateSubsystem(
      subsysId,
      'subProcesses',
      subsys.subProcesses.filter((p) => p.id !== procId)
    );
  };

  return (
    <section
      id="section-c"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-6 transition-all hover:border-slate-300 dark:hover:border-slate-700"
    >
      {/* Header title badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500/10 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide uppercase px-2 py-0.5 rounded-md bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800">
                C. QUY TRÌNH NGHIỆP VỤ & THAY ĐỔI
              </span>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">
                Quy trình nghiệp vụ & Phạm vi thay đổi
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Phân tích quy trình tổng thể từ đầu đến cuối và bóc tách các phân hệ, quy trình con liên quan.
            </p>
          </div>
        </div>
      </div>

      {/* Sub-item I: Quy trình nghiệp vụ tổng thể */}
      <div id="section-c-1" className="space-y-4 pt-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            I
          </span>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Quy trình nghiệp vụ tổng thể
          </h3>
        </div>

        <div className="pl-0 sm:pl-3">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Mô tả luồng tổng thể, các phân hệ và các hệ thống tích hợp liên thông
          </label>
          <textarea
            rows={4}
            value={data.overallWorkflow}
            onChange={(e) => updateField('overallWorkflow', e.target.value)}
            placeholder="VD: Luồng nghiệp vụ tổng thể gồm 5 giai đoạn liên hoàn: (1) Khách hàng chọn gói cước và nhập địa chỉ; (2) OneApp gọi API CABMAN kiểm tra độ phủ hạ tầng; (3) Khách hàng eKYC; (4) Ký hợp đồng OTP; (5) Đồng bộ sang ĐHSXKD điều hành thi công..."
            className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition leading-relaxed"
          />
        </div>
      </div>

      {/* Sub-item II: Quy trình nghiệp vụ chi tiết */}
      <div id="section-c-2" className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              II
            </span>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Quy trình nghiệp vụ chi tiết (Theo phân hệ)
            </h3>
            <span className="text-xs text-slate-400">({data.subsystems.length} phân hệ)</span>
          </div>

          <button
            type="button"
            onClick={addSubsystem}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 px-3 py-1.5 rounded-lg transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm phân hệ
          </button>
        </div>

        {data.subsystems.length === 0 ? (
          <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 bg-slate-50/50 dark:bg-slate-800/40">
            Chưa có phân hệ nào. Nhấn &quot;Thêm phân hệ&quot; để khai báo các phân hệ nghiệp vụ (VD: Phân hệ Tiếp nhận & Khảo sát URD-1.1, Phân hệ Ký số hợp đồng URD-1.2...).
          </div>
        ) : (
          <div className="space-y-4">
            {data.subsystems.map((subsys, sIdx) => {
              const isCollapsed = Boolean(collapsedSubsystems[subsys.id]);
              return (
                <div
                  key={subsys.id}
                  className="rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/60 dark:bg-slate-800/40 overflow-hidden transition"
                >
                  {/* Subsystem Accordion Bar */}
                  <div
                    onClick={() => toggleSubsystem(subsys.id)}
                    className="flex items-center justify-between p-3.5 bg-slate-100/70 dark:bg-slate-800/80 cursor-pointer select-none hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-2">
                      <button
                        type="button"
                        className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 p-0.5"
                      >
                        {isCollapsed ? (
                          <ChevronRight className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800 shrink-0">
                        Phân hệ {sIdx + 1}
                      </span>
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {subsys.name || 'Chưa đặt tên phân hệ'}
                      </span>
                      {subsys.urdCode && (
                        <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shrink-0">
                          {subsys.urdCode}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSubsystem(subsys.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition shrink-0"
                      title="Xóa phân hệ"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Subsystem Body */}
                  {!isCollapsed && (
                    <div className="p-4 space-y-4 bg-white dark:bg-slate-900/60 border-t border-slate-200/70 dark:border-slate-700/80">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="md:col-span-2">
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Tên phân hệ nghiệp vụ <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={subsys.name}
                            onChange={(e) => updateSubsystem(subsys.id, 'name', e.target.value)}
                            placeholder="VD: Phân hệ Tiếp nhận & Khảo sát hạ tầng cáp"
                            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Mã URD phân hệ
                          </label>
                          <input
                            type="text"
                            value={subsys.urdCode}
                            onChange={(e) => updateSubsystem(subsys.id, 'urdCode', e.target.value)}
                            placeholder="VD: URD-1.1, URD-1.2..."
                            className="w-full font-mono rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                          />
                        </div>
                      </div>

                      {/* Sub-processes list */}
                      <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                            Các quy trình con thuộc phân hệ ({subsys.subProcesses.length})
                          </span>
                          <button
                            type="button"
                            onClick={() => addSubProcess(subsys.id)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 hover:underline"
                          >
                            <Plus className="w-3 h-3" />
                            Thêm quy trình con
                          </button>
                        </div>

                        {subsys.subProcesses.length === 0 ? (
                          <div className="p-3 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/40 rounded-lg">
                            Chưa có quy trình con. Nhấn &quot;Thêm quy trình con&quot; để bổ sung.
                          </div>
                        ) : (
                          <div className="space-y-2.5">
                            {subsys.subProcesses.map((proc, pIdx) => (
                              <div
                                key={proc.id}
                                className="p-3 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/50 dark:bg-slate-800/50 space-y-2 text-xs"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-1.5 flex-1">
                                    <span className="text-[11px] font-bold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/70 px-1.5 py-0.5 rounded border border-teal-200/60 dark:border-teal-800 shrink-0">
                                      {sIdx + 1}.{pIdx + 1}
                                    </span>
                                    <input
                                      type="text"
                                      value={proc.name}
                                      onChange={(e) =>
                                        updateSubProcess(subsys.id, proc.id, 'name', e.target.value)
                                      }
                                      placeholder="Tên quy trình con (VD: 1.1. Tra cứu và định vị địa chỉ...)"
                                      className="w-full font-medium rounded-md border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                                    />
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => removeSubProcess(subsys.id, proc.id)}
                                    className="p-1 text-slate-400 dark:text-slate-500 hover:text-rose-500 rounded transition shrink-0"
                                    title="Xóa quy trình con"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <div>
                                  <textarea
                                    rows={2}
                                    value={proc.description}
                                    onChange={(e) =>
                                      updateSubProcess(
                                        subsys.id,
                                        proc.id,
                                        'description',
                                        e.target.value
                                      )
                                    }
                                    placeholder="Mô tả chi tiết luồng xử lý & phân vai (Người dùng / Hệ thống / Hệ thống liên kết bên ngoài)..."
                                    className="w-full rounded-md border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500 bg-white dark:bg-slate-950 leading-relaxed"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
