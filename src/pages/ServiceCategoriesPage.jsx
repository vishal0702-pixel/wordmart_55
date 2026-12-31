import React, { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ChevronRight } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { SERVICE_CATEGORIES } from '../data/mockData';

export function ServiceCategoriesPage() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-card', {
        y: 14,
        opacity: 0,
        duration: 0.42,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <AppShell>
      <PageHeader
        title="Wood Services"
        subtitle="Verified contractors, mills & timber transport"
        backTo="/home"
      />
      <main ref={ref} className="space-y-3 px-4 py-4">
        {SERVICE_CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/services/${cat.id}`}
            className="svc-card tap-scale flex items-center gap-3.5 rounded-2xl border border-[#E6DDD0] bg-white p-3 shadow-[0_2px_10px_-6px_rgba(31,26,23,0.1)]"
          >
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F4EFE6]">
              <img src={cat.image} alt={cat.name} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="inline-block rounded-full bg-[#F4EFE6] px-2 py-0.5 text-[10px] font-semibold text-[#181411]">
                {cat.count}
              </span>
              <h2 className="mt-1 text-[14.5px] font-bold leading-snug text-[#181411]">
                {cat.name}
              </h2>
              <p className="mt-0.5 line-clamp-2 text-[11.5px] text-[#6C6056]">{cat.subtitle}</p>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-[#432C1E]" />
          </Link>
        ))}

        <div className="mt-4 rounded-2xl border border-[#432C1E]/20 bg-[#F4EFE6] p-4">
          <p className="text-[13px] font-bold text-[#2E1E14]">Are you a wood service provider?</p>
          <p className="mt-0.5 text-[11.5px] text-[#181411]/80">
            Register your crew or transport fleet and receive direct buyer enquiries.
          </p>
          <Link
            to="/seller"
            className="tap-scale mt-3 inline-flex items-center justify-center rounded-xl bg-[#432C1E] px-4 py-2.5 text-xs font-bold text-white"
          >
            Register as Service Provider
          </Link>
        </div>
      </main>
    </AppShell>
  );
}
