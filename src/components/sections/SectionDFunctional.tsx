'use client';

import React, { useState } from 'react';
import {
  Settings,
  Plus,
  Trash2,
  ChevronDown,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  FileSpreadsheet,
  Clock,
} from 'lucide-react';
import {
  SectionDFunctional,
  InternalApiItem,
  ExternalApiItem,
  SubFunctionItem,
  FunctionalStepItem,
  ReportItem,
  JobItem,
  HttpMethod,
} from '@/types/urd';
import { Switch } from '@/components/Switch';

interface SectionDFunctionalProps {
  data: SectionDFunctional;
  featureName: string;
  onChange: (updated: SectionDFunctional) => void;
}

const HTTP_METHOD_COLORS: Record<HttpMethod, string> = {
  GET: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  POST: 'bg-sky-100 text-sky-800 border-sky-300',
  PUT: 'bg-amber-100 text-amber-800 border-amber-300',
  DELETE: 'bg-rose-100 text-rose-800 border-rose-300',
  PATCH: 'bg-purple-100 text-purple-800 border-purple-300',
  SOAP: 'bg-indigo-100 text-indigo-800 border-indigo-300',
};

export const SectionDFunctionalComponent: React.FC<SectionDFunctionalProps> = ({
  data,
  featureName,
  onChange,
}) => {
  const [collapsedSubFunctions, setCollapsedSubFunctions] = useState<Record<string, boolean>>({});

  const toggleSubFunction = (id: string) => {
    setCollapsedSubFunctions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const featureTitleUpper = featureName.trim()
    ? featureName.trim().toUpperCase()
    : 'TÊN CHỨC NĂNG';

  // Helper updates
  const updateFunctional = <K extends keyof SectionDFunctional['functional']>(
    field: K,
    val: SectionDFunctional['functional'][K]
  ) => {
    onChange({
      ...data,
      functional: {
        ...data.functional,
        [field]: val,
      },
    });
  };

  const updateReport = <K extends keyof SectionDFunctional['report']>(
    field: K,
    val: SectionDFunctional['report'][K]
  ) => {
    onChange({
      ...data,
      report: {
        ...data.report,
        [field]: val,
      },
    });
  };

  const updateJob = <K extends keyof SectionDFunctional['job']>(
    field: K,
    val: SectionDFunctional['job'][K]
  ) => {
    onChange({
      ...data,
      job: {
        ...data.job,
        [field]: val,
      },
    });
  };

  // 1.1 Internal APIs
  const addInternalApi = () => {
    const newApi: InternalApiItem = {
      id: `api-in-${Date.now()}`,
      endpoint: '/api/v1/',
      method: 'POST',
      description: '',
    };
    updateFunctional('internalApis', [...data.functional.internalApis, newApi]);
  };

  const updateInternalApi = (id: string, field: keyof InternalApiItem, val: string) => {
    const updated = data.functional.internalApis.map((a) =>
      a.id === id ? { ...a, [field]: val } : a
    );
    updateFunctional('internalApis', updated);
  };

  const removeInternalApi = (id: string) => {
    updateFunctional(
      'internalApis',
      data.functional.internalApis.filter((a) => a.id !== id)
    );
  };

  // 1.2 External APIs
  const addExternalApi = () => {
    const newApi: ExternalApiItem = {
      id: `api-ex-${Date.now()}`,
      name: '',
      method: 'POST',
      providingSystem: '',
      description: '',
    };
    updateFunctional('externalApis', [...data.functional.externalApis, newApi]);
  };

  const updateExternalApi = (id: string, field: keyof ExternalApiItem, val: string) => {
    const updated = data.functional.externalApis.map((a) =>
      a.id === id ? { ...a, [field]: val } : a
    );
    updateFunctional('externalApis', updated);
  };

  const removeExternalApi = (id: string) => {
    updateFunctional(
      'externalApis',
      data.functional.externalApis.filter((a) => a.id !== id)
    );
  };

  // 2. Sub-functions
  const addSubFunction = () => {
    const nextIdx = data.functional.subFunctions.length + 1;
    const newFunc: SubFunctionItem = {
      id: `func-${Date.now()}`,
      name: `2.${nextIdx}. Chức năng con ${nextIdx}`,
      objective: '',
      steps: [
        {
          id: `step-${Date.now()}-1`,
          stepNumber: 1,
          actor: 'Khách hàng',
          action: '',
        },
      ],
      figmaUrl: '',
      businessRules: '',
      uiFields: '',
    };
    updateFunctional('subFunctions', [...data.functional.subFunctions, newFunc]);
  };

  const updateSubFunction = (id: string, field: keyof SubFunctionItem, val: unknown) => {
    const updated = data.functional.subFunctions.map((fn) =>
      fn.id === id ? { ...fn, [field]: val } : fn
    );
    updateFunctional('subFunctions', updated);
  };

  const removeSubFunction = (id: string) => {
    updateFunctional(
      'subFunctions',
      data.functional.subFunctions.filter((fn) => fn.id !== id)
    );
  };

  // Sub-function Steps
  const addStep = (funcId: string) => {
    const fn = data.functional.subFunctions.find((f) => f.id === funcId);
    if (!fn) return;

    const nextStepNum = fn.steps.length + 1;
    const newStep: FunctionalStepItem = {
      id: `step-${Date.now()}`,
      stepNumber: nextStepNum,
      actor: 'Hệ thống',
      action: '',
    };
    updateSubFunction(funcId, 'steps', [...fn.steps, newStep]);
  };

  const updateStep = (
    funcId: string,
    stepId: string,
    field: keyof FunctionalStepItem,
    val: unknown
  ) => {
    const fn = data.functional.subFunctions.find((f) => f.id === funcId);
    if (!fn) return;

    const updatedSteps = fn.steps.map((st) =>
      st.id === stepId ? { ...st, [field]: val } : st
    );
    updateSubFunction(funcId, 'steps', updatedSteps);
  };

  const moveStep = (funcId: string, stepIdx: number, direction: 'up' | 'down') => {
    const fn = data.functional.subFunctions.find((f) => f.id === funcId);
    if (!fn) return;

    const targetIdx = direction === 'up' ? stepIdx - 1 : stepIdx + 1;
    if (targetIdx < 0 || targetIdx >= fn.steps.length) return;

    const newSteps = [...fn.steps];
    const temp = newSteps[stepIdx];
    newSteps[stepIdx] = newSteps[targetIdx];
    newSteps[targetIdx] = temp;

    // re-index step numbers
    const reindexed = newSteps.map((s, idx) => ({ ...s, stepNumber: idx + 1 }));
    updateSubFunction(funcId, 'steps', reindexed);
  };

  const removeStep = (funcId: string, stepId: string) => {
    const fn = data.functional.subFunctions.find((f) => f.id === funcId);
    if (!fn) return;

    const filtered = fn.steps.filter((s) => s.id !== stepId);
    const reindexed = filtered.map((s, idx) => ({ ...s, stepNumber: idx + 1 }));
    updateSubFunction(funcId, 'steps', reindexed);
  };

  // Reports
  const addReport = () => {
    const nextIdx = data.report.reports.length + 1;
    const newRep: ReportItem = {
      id: `rep-${Date.now()}`,
      groupName: `1. Nhóm Báo cáo Quản trị`,
      name: `1.${nextIdx}. Báo cáo Chi tiết`,
      objective: '',
      filters: '',
      processingLogic: '',
      outputs: '',
    };
    updateReport('reports', [...data.report.reports, newRep]);
  };

  const updateReportItem = (id: string, field: keyof ReportItem, val: string) => {
    const updated = data.report.reports.map((r) =>
      r.id === id ? { ...r, [field]: val } : r
    );
    updateReport('reports', updated);
  };

  const removeReport = (id: string) => {
    updateReport(
      'reports',
      data.report.reports.filter((r) => r.id !== id)
    );
  };

  // Jobs
  const addJob = () => {
    const nextIdx = data.job.jobs.length + 1;
    const newJob: JobItem = {
      id: `job-${Date.now()}`,
      name: `${nextIdx}. Job Xử lý ngầm`,
      objective: '',
      businessLogic: '',
      configParams: '',
    };
    updateJob('jobs', [...data.job.jobs, newJob]);
  };

  const updateJobItem = (id: string, field: keyof JobItem, val: string) => {
    const updated = data.job.jobs.map((j) =>
      j.id === id ? { ...j, [field]: val } : j
    );
    updateJob('jobs', updated);
  };

  const removeJob = (id: string) => {
    updateJob(
      'jobs',
      data.job.jobs.filter((j) => j.id !== id)
    );
  };

  return (
    <section
      id="section-d"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-8 transition-all hover:border-slate-300 dark:hover:border-slate-700"
    >
      {/* Header title badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide uppercase px-2 py-0.5 rounded-md bg-cyan-100 dark:bg-cyan-950/70 text-cyan-800 dark:text-cyan-300 border border-cyan-200/60 dark:border-cyan-800">
                D. YÊU CẦU CHỨC NĂNG
              </span>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Yêu cầu chức năng</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Đặc tả chi tiết danh sách API, luồng nghiệp vụ tương tác, báo cáo quản trị và các tiến trình chạy nền.
            </p>
          </div>
        </div>
      </div>

      {/* Sub-item I: <TÊN CHỨC NĂNG> (In hoa) */}
      <div id="section-d-1" className="space-y-6">
        <div className="flex items-center gap-2 p-3 bg-cyan-50/70 dark:bg-cyan-950/40 rounded-xl border border-cyan-200/60 dark:border-cyan-800/60">
          <span className="text-xs font-bold px-2 py-0.5 rounded bg-cyan-600 text-white shrink-0">
            D.I
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] uppercase tracking-wider text-cyan-800 dark:text-cyan-300 font-semibold">
              Chức năng chính
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {featureTitleUpper}
            </h3>
          </div>
        </div>

        {/* 1. Danh sách các API */}
        <div id="section-d-1-apis" className="space-y-5 pl-0 sm:pl-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              1
            </span>
            <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">Danh sách các API</h4>
          </div>

          {/* 1.1 API hệ thống hiện có */}
          <div id="section-d-1-apis-internal" className="space-y-3 pl-0 sm:pl-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  1.1. Danh sách API của hệ thống hiện có ({data.functional.internalApis.length})
                </span>
              </div>
              <button
                type="button"
                onClick={addInternalApi}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 px-2.5 py-1 rounded-lg transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm API nội bộ
              </button>
            </div>

            {data.functional.internalApis.length === 0 ? (
              <div className="p-3 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                Chưa có API nội bộ nào. Nhấn &quot;Thêm API nội bộ&quot; để bổ sung endpoint.
              </div>
            ) : (
              <div className="space-y-2">
                {data.functional.internalApis.map((api, idx) => (
                  <div
                    key={api.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 bg-slate-50/90 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80 items-center text-xs"
                  >
                    <div className="md:col-span-1 text-slate-500 dark:text-slate-400 font-semibold text-center hidden md:block">
                      #{idx + 1}
                    </div>
                    <div className="md:col-span-2">
                      <select
                        value={api.method}
                        onChange={(e) =>
                          updateInternalApi(api.id, 'method', e.target.value as HttpMethod)
                        }
                        className={`w-full font-bold text-xs rounded-lg border px-2 py-1.5 focus:outline-none ${
                          HTTP_METHOD_COLORS[api.method] || 'bg-white dark:bg-slate-950 dark:border-slate-700'
                        }`}
                      >
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="DELETE">DELETE</option>
                        <option value="PATCH">PATCH</option>
                      </select>
                    </div>
                    <div className="md:col-span-4">
                      <input
                        type="text"
                        value={api.endpoint}
                        onChange={(e) => updateInternalApi(api.id, 'endpoint', e.target.value)}
                        placeholder="/api/v1/endpoint"
                        className="w-full font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <input
                        type="text"
                        value={api.description}
                        onChange={(e) =>
                          updateInternalApi(api.id, 'description', e.target.value)
                        }
                        placeholder="Mô tả nghiệp vụ của API..."
                        className="w-full text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeInternalApi(api.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 1.2 API hệ thống khác cần cung cấp */}
          <div id="section-d-1-apis-external" className="space-y-3 pl-0 sm:pl-3 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  1.2. Danh sách API của hệ thống khác cần cung cấp ({data.functional.externalApis.length})
                </span>
              </div>
              <button
                type="button"
                onClick={addExternalApi}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 px-2.5 py-1 rounded-lg transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm API tích hợp
              </button>
            </div>

            {data.functional.externalApis.length === 0 ? (
              <div className="p-3 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
                Chưa có API bên ngoài nào. Nhấn &quot;Thêm API tích hợp&quot; nếu cần gọi sang hệ thống CABMAN, ĐHSXKD, eKYC...
              </div>
            ) : (
              <div className="space-y-2">
                {data.functional.externalApis.map((api, idx) => (
                  <div
                    key={api.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 bg-slate-50/90 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700/80 items-center text-xs"
                  >
                    <div className="md:col-span-1 text-slate-500 dark:text-slate-400 font-semibold text-center hidden md:block">
                      #{idx + 1}
                    </div>
                    <div className="md:col-span-2">
                      <select
                        value={api.method}
                        onChange={(e) =>
                          updateExternalApi(api.id, 'method', e.target.value as HttpMethod)
                        }
                        className={`w-full font-bold text-xs rounded-lg border px-2 py-1.5 focus:outline-none ${
                          HTTP_METHOD_COLORS[api.method] || 'bg-white dark:bg-slate-950 dark:border-slate-700'
                        }`}
                      >
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="DELETE">DELETE</option>
                        <option value="SOAP">SOAP</option>
                      </select>
                    </div>
                    <div className="md:col-span-3">
                      <input
                        type="text"
                        value={api.name}
                        onChange={(e) => updateExternalApi(api.id, 'name', e.target.value)}
                        placeholder="Tên API (VD: check_fiber_port)"
                        className="w-full font-mono text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <input
                        type="text"
                        value={api.providingSystem}
                        onChange={(e) =>
                          updateExternalApi(api.id, 'providingSystem', e.target.value)
                        }
                        placeholder="Hệ thống (CABMAN, ĐHSXKD...)"
                        className="w-full font-semibold text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                    <div className="md:col-span-3">
                      <input
                        type="text"
                        value={api.description}
                        onChange={(e) =>
                          updateExternalApi(api.id, 'description', e.target.value)
                        }
                        placeholder="Mô tả Input / Output chính..."
                        className="w-full text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                    <div className="md:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeExternalApi(api.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 2. Luồng nghiệp vụ chi tiết */}
        <div id="section-d-1-subfunctions" className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                2
              </span>
              <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                Luồng nghiệp vụ chi tiết ({data.functional.subFunctions.length} chức năng con)
              </h4>
            </div>

            <button
              type="button"
              onClick={addSubFunction}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900/60 border border-sky-200/80 dark:border-sky-800 px-3 py-1.5 rounded-lg transition"
            >
              <Plus className="w-3.5 h-3.5" />
              Thêm chức năng con
            </button>
          </div>

          {data.functional.subFunctions.length === 0 ? (
            <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-900/30">
              Chưa có chức năng con nào. Nhấn &quot;Thêm chức năng con&quot; để mô tả chi tiết các bước xử lý (VD: 2.1. Khảo sát hạ tầng, 2.2. Định danh eKYC và Ký số...).
            </div>
          ) : (
            <div className="space-y-4">
              {data.functional.subFunctions.map((fn, fIdx) => {
                const isCollapsed = Boolean(collapsedSubFunctions[fn.id]);
                return (
                  <div
                    key={fn.id}
                    className="rounded-xl border border-slate-200/90 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/40 overflow-hidden transition"
                  >
                    {/* Header bar of sub-function */}
                    <div
                      onClick={() => toggleSubFunction(fn.id)}
                      className="flex items-center justify-between p-3.5 bg-slate-100/70 dark:bg-slate-800/70 cursor-pointer select-none hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0 pr-2">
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
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 dark:border dark:border-sky-800 shrink-0">
                          2.{fIdx + 1}
                        </span>
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {fn.name || 'Chưa đặt tên chức năng con'}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeSubFunction(fn.id);
                        }}
                        className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition shrink-0"
                        title="Xóa chức năng con"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Sub-function Body */}
                    {!isCollapsed && (
                      <div className="p-4 space-y-4 bg-white dark:bg-slate-900/60 border-t border-slate-200/70 dark:border-slate-700/80">
                        {/* Name & Objective */}
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                              Tên chức năng con <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={fn.name}
                              onChange={(e) =>
                                updateSubFunction(fn.id, 'name', e.target.value)
                              }
                              placeholder="VD: 2.1. Khảo sát hạ tầng và kiểm tra khả năng lắp đặt"
                              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                              Mục tiêu của chức năng con
                            </label>
                            <textarea
                              rows={2}
                              value={fn.objective}
                              onChange={(e) =>
                                updateSubFunction(fn.id, 'objective', e.target.value)
                              }
                              placeholder="Mô tả mục tiêu người dùng và kết quả mong đợi..."
                              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                            />
                          </div>
                        </div>

                        {/* Steps List */}
                        <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                              Các bước thực hiện & Rẽ nhánh Đúng/Sai ({fn.steps.length})
                            </span>
                            <button
                              type="button"
                              onClick={() => addStep(fn.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 hover:underline"
                            >
                              <Plus className="w-3 h-3" />
                              Thêm bước
                            </button>
                          </div>

                          <div className="space-y-2">
                            {fn.steps.map((st, sIdx) => (
                              <div
                                key={st.id}
                                className="flex items-start gap-2 p-2.5 rounded-lg border border-slate-200/70 dark:border-slate-700/70 bg-slate-50/70 dark:bg-slate-800/40 text-xs"
                              >
                                <span className="text-[11px] font-bold text-sky-800 dark:text-sky-300 bg-sky-100 dark:bg-sky-950/80 dark:border dark:border-sky-800 px-1.5 py-0.5 rounded shrink-0 mt-1">
                                  B{st.stepNumber}
                                </span>

                                <div className="w-32 shrink-0">
                                  <input
                                    type="text"
                                    value={st.actor}
                                    onChange={(e) =>
                                      updateStep(fn.id, st.id, 'actor', e.target.value)
                                    }
                                    placeholder="Đơn vị thực hiện / Actor"
                                    className="w-full rounded-md border border-slate-200 dark:border-slate-700 px-2 py-1 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500 font-medium"
                                  />
                                </div>

                                <div className="flex-1 min-w-0">
                                  <textarea
                                    rows={2}
                                    value={st.action}
                                    onChange={(e) =>
                                      updateStep(fn.id, st.id, 'action', e.target.value)
                                    }
                                    placeholder="Mô tả hành động của bước & điều kiện rẽ nhánh (Nếu... thì...)..."
                                    className="w-full rounded-md border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                                  />
                                </div>

                                <div className="flex flex-col gap-1 shrink-0 pt-0.5">
                                  <button
                                    type="button"
                                    onClick={() => moveStep(fn.id, sIdx, 'up')}
                                    disabled={sIdx === 0}
                                    className="p-1 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-30 rounded transition"
                                    title="Di chuyển lên"
                                  >
                                    <ArrowUp className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => moveStep(fn.id, sIdx, 'down')}
                                    disabled={sIdx === fn.steps.length - 1}
                                    className="p-1 text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 disabled:opacity-30 rounded transition"
                                    title="Di chuyển xuống"
                                  >
                                    <ArrowDown className="w-3 h-3" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeStep(fn.id, st.id)}
                                    className="p-1 text-slate-400 dark:text-slate-500 hover:text-rose-500 rounded transition"
                                    title="Xóa bước"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Figma URL */}
                        <div>
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Giao diện / Link Figma (URL + Mô tả điểm vào màn hình)
                          </label>
                          <input
                            type="text"
                            value={fn.figmaUrl}
                            onChange={(e) =>
                              updateSubFunction(fn.id, 'figmaUrl', e.target.value)
                            }
                            placeholder="VD: https://figma.com/@vnpt/oneapp-wifi-flow#screen-geo-survey"
                            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                          />
                        </div>

                        {/* Business Rules & Exceptions */}
                        <div>
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Quy tắc xử lý, Thông báo lỗi nguyên văn & Ngoại lệ
                          </label>
                          <textarea
                            rows={3}
                            value={fn.businessRules}
                            onChange={(e) =>
                              updateSubFunction(fn.id, 'businessRules', e.target.value)
                            }
                            placeholder="- Độ tuổi đăng ký phải từ đủ 18 tuổi...\n- Thông báo lỗi nguyên văn khi hết hạn OTP: 'Mã xác thực đã hết hiệu lực. Quý khách vui lòng...'"
                            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500 leading-relaxed"
                          />
                        </div>

                        {/* UI Fields */}
                        <div>
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                            Các trường dữ liệu giao diện (UI) (Tùy chọn)
                          </label>
                          <input
                            type="text"
                            value={fn.uiFields || ''}
                            onChange={(e) =>
                              updateSubFunction(fn.id, 'uiFields', e.target.value)
                            }
                            placeholder="VD: Tỉnh/Thành phố, Tọa độ GPS, Số CCCD, Họ tên, SĐT nhận OTP..."
                            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Sub-item II: MÔ TẢ VỀ BÁO CÁO (Toggle Switch) */}
      <div id="section-d-report" className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 dark:border dark:border-emerald-800">
                  II
                </span>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Mô tả về Báo cáo</h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Khai báo danh mục báo cáo quản trị, danh sách cột xuất Excel/PDF nếu chức năng có yêu cầu.
              </p>
            </div>
          </div>

          <Switch
            checked={data.report.enabled}
            onChange={(val) => updateReport('enabled', val)}
            label={data.report.enabled ? 'Có áp dụng báo cáo' : 'Không áp dụng'}
            activeColor="emerald"
          />
        </div>

        {data.report.enabled ? (
          <div className="space-y-4 pl-0 sm:pl-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Danh sách báo cáo ({data.report.reports.length})
              </span>
              <button
                type="button"
                onClick={addReport}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-lg transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm báo cáo
              </button>
            </div>

            {data.report.reports.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-900/30">
                Chưa có báo cáo nào. Bấm &quot;Thêm báo cáo&quot; để bổ sung báo cáo chi tiết.
              </div>
            ) : (
              <div className="space-y-4">
                {data.report.reports.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-4 bg-emerald-50/20 dark:bg-slate-800/60 rounded-xl border border-emerald-200/70 dark:border-emerald-900/50 space-y-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 flex-1 pr-2">
                        <input
                          type="text"
                          value={rep.groupName}
                          onChange={(e) => updateReportItem(rep.id, 'groupName', e.target.value)}
                          placeholder="1. Nhóm Báo cáo Quản trị..."
                          className="font-bold text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                        <input
                          type="text"
                          value={rep.name}
                          onChange={(e) => updateReportItem(rep.id, 'name', e.target.value)}
                          placeholder="1.1. Tên báo cáo chi tiết..."
                          className="font-semibold text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeReport(rep.id)}
                        className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          Mục tiêu & Phạm vi báo cáo
                        </label>
                        <textarea
                          rows={2}
                          value={rep.objective}
                          onChange={(e) => updateReportItem(rep.id, 'objective', e.target.value)}
                          placeholder="Mục tiêu theo dõi và đánh giá hiệu quả..."
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          Đầu vào báo cáo (Bộ lọc dữ liệu)
                        </label>
                        <textarea
                          rows={2}
                          value={rep.filters}
                          onChange={(e) => updateReportItem(rep.id, 'filters', e.target.value)}
                          placeholder="Khoảng thời gian, Tỉnh/Thành, Gói cước, Trạng thái..."
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          Xử lý dữ liệu (Logic tính toán / Nguồn tổng hợp)
                        </label>
                        <textarea
                          rows={2}
                          value={rep.processingLogic}
                          onChange={(e) =>
                            updateReportItem(rep.id, 'processingLogic', e.target.value)
                          }
                          placeholder="Tổng hợp từ bảng orders, tính Lead Time..."
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          Đầu ra báo cáo (Các cột & định dạng Excel/PDF)
                        </label>
                        <textarea
                          rows={2}
                          value={rep.outputs}
                          onChange={(e) => updateReportItem(rep.id, 'outputs', e.target.value)}
                          placeholder="Mã đơn hàng, Tên khách hàng, SĐT, Địa chỉ, Xuất .xlsx..."
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-3 text-xs text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700/80 text-center">
            Mục này đang tắt. Prompt sẽ tự động ghi: <i>&quot;Không áp dụng cho chức năng này.&quot;</i>
          </div>
        )}
      </div>

      {/* Sub-item III: MÔ TẢ TIẾN TRÌNH (JOB/SCHEDULE) (Toggle Switch) */}
      <div id="section-d-job" className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-50/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-700">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 dark:border dark:border-amber-800">
                  III
                </span>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Mô tả Tiến trình (Job/Schedule)
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Khai báo các tác vụ nền định kỳ, quét dữ liệu quá hạn, đồng bộ trạng thái tự động.
              </p>
            </div>
          </div>

          <Switch
            checked={data.job.enabled}
            onChange={(val) => updateJob('enabled', val)}
            label={data.job.enabled ? 'Có áp dụng tiến trình' : 'Không áp dụng'}
            activeColor="amber"
          />
        </div>

        {data.job.enabled ? (
          <div className="space-y-4 pl-0 sm:pl-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Danh sách tiến trình chạy nền ({data.job.jobs.length})
              </span>
              <button
                type="button"
                onClick={addJob}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/70 hover:bg-amber-100 dark:hover:bg-amber-900/60 border border-amber-200 dark:border-amber-800 px-3 py-1.5 rounded-lg transition"
              >
                <Plus className="w-3.5 h-3.5" />
                Thêm tiến trình
              </button>
            </div>

            {data.job.jobs.length === 0 ? (
              <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 dark:text-slate-500 bg-slate-50/50 dark:bg-slate-900/30">
                Chưa có tiến trình nào. Nhấn &quot;Thêm tiến trình&quot; để khai báo cron job định kỳ.
              </div>
            ) : (
              <div className="space-y-4">
                {data.job.jobs.map((job) => (
                  <div
                    key={job.id}
                    className="p-4 bg-amber-50/20 dark:bg-slate-800/60 rounded-xl border border-amber-200/70 dark:border-amber-900/50 space-y-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <input
                        type="text"
                        value={job.name}
                        onChange={(e) => updateJobItem(job.id, 'name', e.target.value)}
                        placeholder="1. Tên Job (VD: Job Quét Hủy Đơn Hàng Quá Hạn...)"
                        className="font-bold text-xs rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 flex-1 mr-2 focus:outline-none focus:ring-1 focus:ring-amber-500"
                      />
                      <button
                        type="button"
                        onClick={() => removeJob(job.id)}
                        className="p-1.5 text-slate-400 dark:text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-2.5">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          1.1. Mục tiêu, phạm vi
                        </label>
                        <textarea
                          rows={2}
                          value={job.objective}
                          onChange={(e) => updateJobItem(job.id, 'objective', e.target.value)}
                          placeholder="Mục tiêu tự động giải phóng tài nguyên hoặc cập nhật trạng thái..."
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          1.2. Mô tả chi tiết nghiệp vụ (Điều kiện quét & Logic xử lý)
                        </label>
                        <textarea
                          rows={3}
                          value={job.businessLogic}
                          onChange={(e) =>
                            updateJobItem(job.id, 'businessLogic', e.target.value)
                          }
                          placeholder="Quét đơn hàng trạng thái PENDING_OTP > 48h, gọi API giải phóng port, ghi log kiểm toán..."
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                            1.3. Tham số cấu hình (Cron, Ngưỡng thời gian, Batch size)
                          </label>
                          <span className="text-[10px] text-amber-700 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-950/70 border border-amber-200/50 dark:border-amber-800 px-2 py-0.5 rounded font-medium">
                            Không lưu mật khẩu / Token thật
                          </span>
                        </div>
                        <textarea
                          rows={3}
                          value={job.configParams}
                          onChange={(e) => updateJobItem(job.id, 'configParams', e.target.value)}
                          placeholder="- Chu kỳ cron: 0 0 23 * * ? (23:00 hàng ngày)\n- Ngưỡng hết hạn: 48h\n- Kích thước lô: 200 bản ghi/lần"
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-amber-500 font-mono"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="p-3 text-xs text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-700/80 text-center">
            Mục này đang tắt. Prompt sẽ tự động ghi: <i>&quot;Không áp dụng cho chức năng này.&quot;</i>
          </div>
        )}
      </div>
    </section>
  );
};
