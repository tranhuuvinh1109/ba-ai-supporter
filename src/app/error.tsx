'use client';

import { FC, useEffect } from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const Error: FC<ErrorProps> = ({ error, reset }) => {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/50">
      <div className="max-w-md w-full bg-white rounded-2xl border border-rose-200/80 p-6 shadow-xl text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-100">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-800">Đã xảy ra lỗi không mong muốn</h2>
          <p className="text-xs text-slate-500 mt-1">
            {error?.message || 'Có lỗi phát sinh trong quá trình xử lý.'}
          </p>
        </div>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-xs transition"
        >
          <RotateCcw className="w-4 h-4" />
          Thử lại
        </button>
      </div>
    </div>
  );
};

export default Error;
