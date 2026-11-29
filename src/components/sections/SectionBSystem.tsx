'use client';

import React from 'react';
import { Cpu, Plus, Trash2 } from 'lucide-react';
import { SectionBSystem, ActorItem } from '@/types/urd';

interface SectionBSystemProps {
  data: SectionBSystem;
  onChange: (updated: SectionBSystem) => void;
}

export const SectionBSystemComponent: React.FC<SectionBSystemProps> = ({
  data,
  onChange,
}) => {
  const updateField = <K extends keyof SectionBSystem>(field: K, value: SectionBSystem[K]) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const addActor = () => {
    const newActor: ActorItem = {
      id: `act-${Date.now()}`,
      name: '',
      description: '',
      interactionScope: '',
    };
    updateField('actors', [...data.actors, newActor]);
  };

  const updateActor = (id: string, field: keyof ActorItem, val: string) => {
    const updated = data.actors.map((act) =>
      act.id === id ? { ...act, [field]: val } : act
    );
    updateField('actors', updated);
  };

  const removeActor = (id: string) => {
    updateField(
      'actors',
      data.actors.filter((act) => act.id !== id)
    );
  };

  return (
    <section
      id="section-b"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-6 transition-all hover:border-slate-300 dark:hover:border-slate-700"
    >
      {/* Header title badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide uppercase px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950/70 text-blue-800 dark:text-blue-300 border border-blue-200/60 dark:border-blue-800">
                B. TỔNG QUAN HỆ THỐNG
              </span>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Tổng quan hệ thống</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Mô tả bối cảnh hiện trạng, giải pháp chuyển đổi số và danh sách các vai trò tác nhân (Actors).
            </p>
          </div>
        </div>
      </div>

      {/* Sub-item I: Mục đích hệ thống */}
      <div id="section-b-1" className="space-y-4 pt-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            I
          </span>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Mục đích hệ thống</h3>
        </div>

        <div className="space-y-4 pl-0 sm:pl-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              1. Hiện trạng & Vấn đề cần giải quyết
            </label>
            <textarea
              rows={3}
              value={data.currentStatus}
              onChange={(e) => updateField('currentStatus', e.target.value)}
              placeholder="VD: Hiện nay khách hàng có nhu cầu lắp đặt Wi-Fi cáp quang phải đến trực tiếp điểm giao dịch hoặc gọi tổng đài, việc khảo sát hạ tầng thủ công mất từ 1-2 ngày..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              2. Giải pháp & Giá trị mang lại <span className="text-rose-500">*</span>
            </label>
            <textarea
              rows={3}
              value={data.solutionValue}
              onChange={(e) => updateField('solutionValue', e.target.value)}
              placeholder="VD: Cung cấp tính năng đăng ký trực tuyến 100% trên OneApp. Tự động kiểm tra hạ tầng khả dụng trong 5 giây qua CABMAN, xác thực CCCD qua eKYC và hẹn lịch lắp đặt..."
              className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition leading-relaxed"
            />
          </div>
        </div>
      </div>

      {/* Sub-item II: Đối tượng người dùng của hệ thống */}
      <div id="section-b-2" className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              II
            </span>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Đối tượng người dùng của hệ thống (Actors)
            </h3>
            <span className="text-xs text-slate-400">({data.actors.length})</span>
          </div>

          <button
            type="button"
            onClick={addActor}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/70 hover:bg-sky-100 dark:hover:bg-sky-900 border border-sky-200/80 dark:border-sky-800 px-3 py-1.5 rounded-lg transition"
          >
            <Plus className="w-3.5 h-3.5" />
            Thêm đối tượng
          </button>
        </div>

        {data.actors.length === 0 ? (
          <div className="p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400 bg-slate-50/50 dark:bg-slate-800/40">
            Chưa có đối tượng người dùng nào. Nhấn &quot;Thêm đối tượng&quot; để định nghĩa các Actor (Khách hàng, NV Tiếp thị, Kỹ thuật viên, Quản trị viên...).
          </div>
        ) : (
          <div className="space-y-3">
            {data.actors.map((act, idx) => (
              <div
                key={act.id}
                className="p-3.5 bg-slate-50/80 dark:bg-slate-800/60 rounded-xl border border-slate-200/70 dark:border-slate-700/70 space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold flex items-center justify-center text-[10px]">
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Đối tượng #{idx + 1}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeActor(act.id)}
                    className="p-1 text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition"
                    title="Xóa đối tượng"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Tên đối tượng (Actor) <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={act.name}
                      onChange={(e) => updateActor(act.id, 'name', e.target.value)}
                      placeholder="VD: Khách hàng mới (Customer)"
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Mô tả vai trò
                    </label>
                    <input
                      type="text"
                      value={act.description}
                      onChange={(e) => updateActor(act.id, 'description', e.target.value)}
                      placeholder="VD: Người dùng cá nhân đăng ký mới qua OneApp..."
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1">
                      Phạm vi tương tác với hệ thống
                    </label>
                    <input
                      type="text"
                      value={act.interactionScope}
                      onChange={(e) => updateActor(act.id, 'interactionScope', e.target.value)}
                      placeholder="VD: Chọn gói cước, chụp ảnh CCCD, nhận OTP..."
                      className="w-full rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
