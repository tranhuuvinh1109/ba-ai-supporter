'use client';

import React from 'react';
import { ShieldCheck, Check, Sparkles } from 'lucide-react';
import { SectionENfr } from '@/types/urd';

interface SectionENfrProps {
  data: SectionENfr;
  onChange: (updated: SectionENfr) => void;
}

const COMMON_NFR_PRESETS = [
  {
    id: 'nfr-p95',
    label: 'Hiệu năng SLA/P95',
    fullText: 'Hiệu năng: Thời gian phản hồi API tra cứu hạ tầng P95 < 2.0s; tải đồng thời tối thiểu 5,000 CCU',
  },
  {
    id: 'nfr-nd13',
    label: 'Bảo mật dữ liệu cá nhân NĐ 13/2023',
    fullText: 'Bảo mật: Tuân thủ Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân, mã hóa dữ liệu CCCD/sinh trắc học lưu trữ bằng AES-256',
  },
  {
    id: 'nfr-rbac',
    label: 'Phân quyền RBAC',
    fullText: 'Phân quyền: Áp dụng cơ chế kiểm soát truy cập dựa trên vai trò (RBAC) cho nhân viên kinh doanh, kỹ thuật viên và admin',
  },
  {
    id: 'nfr-audit',
    label: 'Ghi log kiểm toán Audit Log',
    fullText: 'Kiểm toán & Giám sát: Ghi nhật ký đầy đủ (Audit Log) mọi tác vụ tạo mới, cập nhật đơn hàng và tra cứu dữ liệu khách hàng',
  },
  {
    id: 'nfr-idempotency',
    label: 'Chống trùng giao dịch Idempotency',
    fullText: 'Chống trùng giao dịch (Idempotency): Áp dụng Idempotency Key cho API khởi tạo đơn hàng và thanh toán nhằm ngăn ngừa gửi lặp dữ liệu',
  },
  {
    id: 'nfr-ha',
    label: 'Tính sẵn sàng cao HA 99.9%',
    fullText: 'Độ tin cậy: Đảm bảo tính khả dụng cao High Availability (HA) 99.9% không gián đoạn dịch vụ vào các khung giờ cao điểm đăng ký',
  },
  {
    id: 'nfr-sec-level3',
    label: 'An toàn thông tin Cấp độ 3',
    fullText: 'An toàn thông tin: Đáp ứng các tiêu chí kỹ thuật bảo đảm an toàn thông tin theo cấp độ 3 quy định tại Nghị định 85/2016/NĐ-CP',
  },
  {
    id: 'nfr-backup',
    label: 'Sao lưu & Phục hồi RTO/RPO',
    fullText: 'Phục hồi thảm họa: Mục tiêu thời gian phục hồi RTO < 2 giờ, mục tiêu điểm phục hồi RPO < 15 phút, sao lưu dữ liệu tự động hàng ngày',
  },
];

export const SectionENfrComponent: React.FC<SectionENfrProps> = ({
  data,
  onChange,
}) => {
  const toggleNfr = (fullText: string) => {
    const isSelected = data.selectedNfrs.includes(fullText);
    const updated = isSelected
      ? data.selectedNfrs.filter((item) => item !== fullText)
      : [...data.selectedNfrs, fullText];

    onChange({
      ...data,
      selectedNfrs: updated,
    });
  };

  const handleCustomNfrChange = (val: string) => {
    onChange({
      ...data,
      customNfr: val,
    });
  };

  return (
    <section
      id="section-e"
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm p-6 space-y-6 transition-all hover:border-slate-300 dark:hover:border-slate-700"
    >
      {/* Header title badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-wide uppercase px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800">
                E. YÊU CẦU PHI CHỨC NĂNG
              </span>
              <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">Yêu cầu phi chức năng (NFR)</h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Quy chuẩn kỹ thuật về hiệu năng SLA, bảo mật Nghị định 13/2023, phân quyền RBAC và kiểm toán hệ thống.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-1 rounded-full border border-emerald-200/60 dark:border-emerald-800 font-medium self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          {data.selectedNfrs.length} tiêu chuẩn đã chọn
        </span>
      </div>

      {/* Multi-select Chips */}
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Chọn nhanh các tiêu chuẩn phi chức năng chuẩn VNPT:
        </label>
        <div className="flex flex-wrap gap-2.5">
          {COMMON_NFR_PRESETS.map((preset) => {
            const isSelected = data.selectedNfrs.includes(preset.fullText);
            return (
              <button
                type="button"
                key={preset.id}
                onClick={() => toggleNfr(preset.fullText)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-emerald-500 text-white shadow-xs ring-2 ring-emerald-500/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white border border-slate-200/70 dark:border-slate-700'
                }`}
              >
                {isSelected ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-slate-600" />
                )}
                <span>{preset.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Additional requirements & reference standard */}
      <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Yêu cầu bổ sung & Tiêu chuẩn tham chiếu kỹ thuật (ONEAPP_Yêu cầu phi chức năng)
        </label>
        <textarea
          rows={3}
          value={data.customNfr}
          onChange={(e) => handleCustomNfrChange(e.target.value)}
          placeholder="VD: Hệ thống đáp ứng chuẩn ONEAPP_Yêu cầu phi chức năng v2.1. Đảm bảo tính khả dụng cao High Availability (HA) 99.9% không gián đoạn dịch vụ..."
          className="w-full text-sm rounded-xl border border-slate-200 dark:border-slate-700 p-3 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition leading-relaxed"
        />
      </div>
    </section>
  );
};
