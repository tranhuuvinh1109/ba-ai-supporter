'use client';

import React from 'react';
import { FileText, Sparkles, Building2, Calendar, Hash, Tag, Layers } from 'lucide-react';
import { CoverMetadata } from '@/types/urd';
import { getDocumentId, getOutputFilename } from '@/utils/promptGenerator';

interface CoverMetaProps {
  data: CoverMetadata;
  onChange: (updated: CoverMetadata) => void;
}

export const CoverMeta: React.FC<CoverMetaProps> = ({ data, onChange }) => {
  const updateField = <K extends keyof CoverMetadata>(field: K, value: CoverMetadata[K]) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handleSystemCodeChange = (val: string) => {
    updateField('systemCode', val.toUpperCase().replace(/\s+/g, '_'));
  };

  const handleFeatureCodeChange = (val: string) => {
    updateField('featureCode', val.toUpperCase().replace(/\s+/g, '_'));
  };

  const docId = getDocumentId(data);
  const outputFilename = getOutputFilename(data);

  return (
    <section
      id="section-cover"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-6 transition-all hover:border-slate-300 dark:hover:border-slate-700"
    >
      {/* Header title badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide uppercase px-2 py-0.5 rounded-md bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800">
                TRANG BÌA
              </span>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Thông tin định danh tài liệu</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Thiết lập mã chuẩn hóa cho tài liệu URD theo quy định tài liệu kỹ thuật VNPT-IT-DTC.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 px-2.5 py-1 rounded-full border border-sky-200/60 dark:border-sky-800 font-medium self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-sky-500" />
          Tự động sinh mã
        </span>
      </div>

      {/* Auto-formatted Read-only Blue Banner */}
      <div className="rounded-xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-sky-500/5 dark:from-sky-950/40 dark:via-indigo-950/40 dark:to-sky-950/20 border border-sky-200/70 dark:border-sky-900/60 p-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              Mã định danh tài liệu (Document ID)
            </div>
            <div className="font-mono text-sm sm:text-base font-bold text-sky-900 dark:text-sky-200 tracking-tight select-all">
              {docId}
            </div>
          </div>

          <div className="space-y-1 md:text-right border-t md:border-t-0 border-sky-200/50 dark:border-sky-900/50 pt-2 md:pt-0">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 flex items-center md:justify-end gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Tên file quy ước (Output Filename)
            </div>
            <div className="font-mono text-xs sm:text-sm font-semibold text-indigo-900 dark:text-indigo-200 bg-white/70 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-indigo-200/50 dark:border-indigo-800 inline-block select-all">
              {outputFilename}
            </div>
          </div>
        </div>
      </div>

      {/* Form Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tên hệ thống */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Tên hệ thống <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={data.systemName}
              onChange={(e) => updateField('systemName', e.target.value)}
              placeholder="VD: OneApp, ĐHSXKD, VNPT Money..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Mã hệ thống */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Mã hệ thống (Auto-UPPERCASE) <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={data.systemCode}
              onChange={(e) => handleSystemCodeChange(e.target.value)}
              placeholder="VD: ONEAPP, DHSXKD, MONEY..."
              className="w-full font-mono text-sm rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent uppercase transition"
            />
          </div>
        </div>

        {/* Tên chức năng */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Tên chức năng nghiệp vụ <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={data.featureName}
            onChange={(e) => updateField('featureName', e.target.value)}
            placeholder="VD: Đăng ký dịch vụ Wi-Fi (Internet cáp quang FiberVNN) cho khách hàng mới"
            className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
          />
        </div>

        {/* Mã chức năng */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Mã chức năng (Auto-UPPERCASE) <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <Hash className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              value={data.featureCode}
              onChange={(e) => handleFeatureCodeChange(e.target.value)}
              placeholder="VD: DKWIFI, EKYC_AUTH, PAY_BILL..."
              className="w-full font-mono text-sm rounded-xl border border-slate-200 dark:border-slate-700 pl-9 pr-3.5 py-2.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent uppercase transition"
            />
          </div>
        </div>

        {/* Phiên bản */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Phiên bản tài liệu (Version)
          </label>
          <input
            type="text"
            value={data.version}
            onChange={(e) => updateField('version', e.target.value)}
            placeholder="VD: 1.0, 2.1..."
            className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
          />
        </div>

        {/* Đơn vị */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Đơn vị chủ trì soạn thảo
          </label>
          <div className="relative">
            <Building2 className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              value={data.unit}
              onChange={(e) => updateField('unit', e.target.value)}
              placeholder="VD: VNPT-IT-DTC, TT Công nghệ số..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 pl-9 pr-3.5 py-2.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Ngày hiệu lực */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Ngày hiệu lực
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-3 pointer-events-none" />
            <input
              type="date"
              value={data.effectiveDate}
              onChange={(e) => updateField('effectiveDate', e.target.value)}
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 pl-9 pr-3.5 py-2.5 text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
