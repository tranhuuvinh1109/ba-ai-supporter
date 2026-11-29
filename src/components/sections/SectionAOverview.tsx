'use client';

import React from 'react';
import { Layers, Plus, Trash2 } from 'lucide-react';
import { SectionAOverview, RelatedDoc, GlossaryItem } from '@/types/urd';

interface SectionAOverviewProps {
  data: SectionAOverview;
  onChange: (updated: SectionAOverview) => void;
}

export const SectionAOverviewComponent: React.FC<SectionAOverviewProps> = ({
  data,
  onChange,
}) => {
  const updateField = <K extends keyof SectionAOverview>(field: K, value: SectionAOverview[K]) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  // Related Docs
  const addRelatedDoc = () => {
    const newDoc: RelatedDoc = {
      id: `doc-${Date.now()}`,
      name: '',
      versionOrFigma: '',
      note: '',
    };
    updateField('relatedDocs', [...data.relatedDocs, newDoc]);
  };

  const updateRelatedDoc = (id: string, field: keyof RelatedDoc, val: string) => {
    const updated = data.relatedDocs.map((doc) =>
      doc.id === id ? { ...doc, [field]: val } : doc
    );
    updateField('relatedDocs', updated);
  };

  const removeRelatedDoc = (id: string) => {
    updateField(
      'relatedDocs',
      data.relatedDocs.filter((doc) => doc.id !== id)
    );
  };

  // Glossary
  const addGlossary = () => {
    const newItem: GlossaryItem = {
      id: `glo-${Date.now()}`,
      term: '',
      definition: '',
    };
    updateField('glossary', [...data.glossary, newItem]);
  };

  const updateGlossary = (id: string, field: keyof GlossaryItem, val: string) => {
    const updated = data.glossary.map((g) =>
      g.id === id ? { ...g, [field]: val } : g
    );
    updateField('glossary', updated);
  };

  const removeGlossary = (id: string) => {
    updateField(
      'glossary',
      data.glossary.filter((g) => g.id !== id)
    );
  };

  return (
    <section
      id="section-a"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-6 transition-all hover:border-slate-300 dark:hover:border-slate-700"
    >
      {/* Header title badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide uppercase px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950/70 text-indigo-800 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800">
                A. TỔNG QUAN
              </span>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Tổng quan tài liệu</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Xác định mục tiêu, phạm vi của chức năng cùng các tài liệu và thuật ngữ tham chiếu kỹ thuật.
            </p>
          </div>
        </div>
      </div>

      {/* Sub-item I: Mục đích và phạm vi của tài liệu */}
      <div id="section-a-1" className="space-y-4 pt-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            I
          </span>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Mục đích và phạm vi của tài liệu
          </h3>
        </div>

        <div className="space-y-4 pl-0 sm:pl-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              1. Mục đích tài liệu <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              value={data.objective}
              onChange={(e) => updateField('objective', e.target.value)}
              placeholder="VD: Soạn thảo đặc tả yêu cầu người dùng (URD) cho chức năng Đăng ký dịch vụ Wi-Fi trực tuyến..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              2. Phạm vi điều chỉnh
            </label>
            <textarea
              rows={2}
              value={data.scope}
              onChange={(e) => updateField('scope', e.target.value)}
              placeholder="VD: Áp dụng trên ứng dụng di động OneApp (iOS, Android), phạm vi toàn quốc trên 63 tỉnh/thành phố..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* Sub-item II: Tài liệu liên quan */}
      <div id="section-a-2" className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              II
            </span>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Tài liệu liên quan</h3>
            <span className="text-xs text-slate-400">({data.relatedDocs.length})</span>
          </div>

          <button
            type="button"
            onClick={addRelatedDoc}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 px-3 py-1.5 rounded-lg transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm tài liệu
          </button>
        </div>

        {data.relatedDocs.length === 0 ? (
          <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 bg-slate-50/50 dark:bg-slate-800/40">
            Chưa có tài liệu liên quan. Bấm &quot;Thêm tài liệu&quot; để khai báo tài liệu kiến trúc, đặc tả API hoặc link Figma.
          </div>
        ) : (
          <div className="space-y-2.5">
            {data.relatedDocs.map((doc, idx) => (
              <div
                key={doc.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 bg-slate-50/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700/70 items-center text-xs"
              >
                <div className="md:col-span-1 text-slate-500 dark:text-slate-400 font-semibold text-center hidden md:block">
                  #{idx + 1}
                </div>
                <div className="md:col-span-4">
                  <input
                    type="text"
                    value={doc.name}
                    onChange={(e) => updateRelatedDoc(doc.id, 'name', e.target.value)}
                    placeholder="Tên tài liệu / Tiêu chuẩn..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div className="md:col-span-3">
                  <input
                    type="text"
                    value={doc.versionOrFigma}
                    onChange={(e) => updateRelatedDoc(doc.id, 'versionOrFigma', e.target.value)}
                    placeholder="Phiên bản hoặc Link Figma..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div className="md:col-span-3">
                  <input
                    type="text"
                    value={doc.note}
                    onChange={(e) => updateRelatedDoc(doc.id, 'note', e.target.value)}
                    placeholder="Ghi chú tóm tắt..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeRelatedDoc(doc.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition"
                    title="Xóa tài liệu"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sub-item III: Giải thích các thuật ngữ viết tắt */}
      <div id="section-a-3" className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              III
            </span>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Giải thích các thuật ngữ viết tắt
            </h3>
            <span className="text-xs text-slate-400">({data.glossary.length})</span>
          </div>

          <button
            type="button"
            onClick={addGlossary}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 px-3 py-1.5 rounded-lg transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm thuật ngữ
          </button>
        </div>

        {data.glossary.length === 0 ? (
          <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 bg-slate-50/50 dark:bg-slate-800/40">
            Chưa có thuật ngữ viết tắt. Bấm &quot;Thêm thuật ngữ&quot; để giải thích các từ viết tắt chuyên ngành viễn thông / CNTT.
          </div>
        ) : (
          <div className="space-y-2.5">
            {data.glossary.map((item, idx) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 bg-slate-50/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700/70 items-center text-xs"
              >
                <div className="md:col-span-1 text-slate-500 dark:text-slate-400 font-semibold text-center hidden md:block">
                  #{idx + 1}
                </div>
                <div className="md:col-span-3">
                  <input
                    type="text"
                    value={item.term}
                    onChange={(e) => updateGlossary(item.id, 'term', e.target.value)}
                    placeholder="VD: CABMAN, eKYC..."
                    className="w-full font-mono font-semibold rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div className="md:col-span-7">
                  <input
                    type="text"
                    value={item.definition}
                    onChange={(e) => updateGlossary(item.id, 'definition', e.target.value)}
                    placeholder="Giải thích định nghĩa đầy đủ..."
                    className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div className="md:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeGlossary(item.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition"
                    title="Xóa thuật ngữ"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
