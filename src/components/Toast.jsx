import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const isMaroon = toast.tone === 'maroon';
  return (
    <div className="pointer-events-none fixed sm:absolute inset-x-0 top-5 sm:top-12 z-50 flex justify-center px-4">
      <div
        className={`flex max-w-[330px] items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-all duration-200 ${
          isMaroon ? 'bg-[#181411]' : 'bg-[#432C1E]'
        }`}
      >
        {isMaroon ? <Sparkles className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
        <span className="truncate">{toast.message}</span>
      </div>
    </div>
  );
}
