import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function PageHeader({ title, subtitle, backTo, right }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (backTo) navigate(backTo);
    else navigate(-1);
  };

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-2 border-b border-[#E6DDD0]/70 bg-white/95 px-4 py-3 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={handleBack}
          aria-label="Go back"
          className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] text-[#181411]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0">
          <h1 className="truncate text-[16px] font-bold leading-tight text-[#181411]">{title}</h1>
          {subtitle && <p className="truncate text-[11px] font-medium text-[#6C6056]">{subtitle}</p>}
        </div>
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </header>
  );
}
