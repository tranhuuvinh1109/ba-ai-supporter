import { FC } from 'react';
import { Sparkles } from 'lucide-react';

const Loading: FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50/70 via-white to-indigo-50/50">
      <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/80 backdrop-blur-md border border-sky-100 shadow-sm text-center">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center animate-spin">
          <Sparkles className="w-5 h-5" />
        </div>
        <p className="text-xs font-semibold text-slate-700">Đang tải VNPT URD Prompt Builder...</p>
      </div>
    </div>
  );
};

export default Loading;
