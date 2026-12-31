import React, { useState, useLayoutEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  Star,
  MapPin,
  BadgeCheck,
  Phone,
  MessageCircle,
  Send,
  CheckCircle2,
  Briefcase,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { ActionSheet } from '../components/ActionSheet';
import { useApp } from '../context/AppContext';

export function ServiceDetailPage() {
  const { providerId } = useParams();
  const navigate = useNavigate();
  const { providers } = useApp();
  const [sheet, setSheet] = useState({ open: false, mode: 'enquiry' });
  const ref = useRef(null);

  const provider = providers.find((p) => p.id === providerId);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.sd-fade', {
        y: 12,
        opacity: 0,
        duration: 0.4,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, ref);
    return () => ctx.revert();
  }, [providerId]);

  if (!provider) {
    return (
      <AppShell>
        <PageHeader title="Service Provider" backTo="/services" />
        <div className="p-6 text-center">
          <p className="text-sm font-semibold text-[#181411]">Provider not found.</p>
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="mt-4 rounded-xl bg-[#432C1E] px-4 py-2 text-xs font-bold text-white"
          >
            View Services
          </button>
        </div>
      </AppShell>
    );
  }

  const subject = {
    sellerName: provider.name,
    sellerRole: `Service Provider • ${provider.city}`,
    title: provider.services[0] || 'Wood Service Enquiry',
    phone: provider.phone,
  };

  return (
    <AppShell hideNav>
      <PageHeader title="Service Provider" subtitle={provider.city} />

      <main ref={ref} className="flex-1 pb-24">
        <div className="relative aspect-[16/10] w-full bg-[#F4EFE6]">
          <img src={provider.image} alt={provider.name} className="h-full w-full object-cover" />
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-[#432C1E] shadow-sm">
            <BadgeCheck className="h-3.5 w-3.5" />
            Verified Partner
          </span>
        </div>

        <div className="space-y-4 px-4 pt-4">
          <section className="sd-fade">
            <h1 className="text-[19px] font-extrabold leading-snug text-[#181411]">
              {provider.name}
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6C6056]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#181411]" />
                {provider.city}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#181411]">
                <Star className="h-3.5 w-3.5 fill-[#181411] text-[#181411]" />
                {provider.rating} ({provider.reviews})
              </span>
              <span className="inline-flex items-center gap-1">
                <Briefcase className="h-3.5 w-3.5 text-[#432C1E]" />
                {provider.experience}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] px-4 py-3">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#6C6056]">
                  Indicative Rate
                </p>
                <p className="text-lg font-extrabold text-[#181411]">{provider.startingRate}</p>
              </div>
              <div className="text-right">
                <p className="text-[10.5px] font-medium text-[#6C6056]">Completed</p>
                <p className="text-sm font-bold text-[#432C1E]">{provider.projectsDone}</p>
              </div>
            </div>
          </section>

          <section className="sd-fade rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <h2 className="text-[14px] font-bold text-[#181411]">About</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6C6056]">{provider.about}</p>
          </section>

          <section className="sd-fade rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <h2 className="mb-2.5 text-[14px] font-bold text-[#181411]">Services Offered</h2>
            <ul className="space-y-2">
              {provider.services.map((srv) => (
                <li key={srv} className="flex items-start gap-2 text-xs text-[#181411]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#432C1E]" />
                  <span>{srv}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="sd-fade rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-4">
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-[#6C6056]">
              Service Areas
            </h2>
            <p className="mt-1 text-xs font-semibold text-[#181411]">{provider.areas}</p>
          </section>
        </div>
      </main>

      <div className="sticky bottom-0 z-30 border-t border-[#E6DDD0] bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md">
        <div className="grid grid-cols-12 gap-2">
          <button
            type="button"
            onClick={() => setSheet({ open: true, mode: 'call' })}
            className="tap-scale col-span-3 flex flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] py-2 text-[#181411]"
          >
            <Phone className="h-4 w-4 text-[#181411]" />
            <span className="text-[10.5px] font-bold">Call</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet({ open: true, mode: 'whatsapp' })}
            className="tap-scale col-span-3 flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#432C1E] py-2 text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="text-[10.5px] font-bold">WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet({ open: true, mode: 'enquiry' })}
            className="tap-scale col-span-6 flex items-center justify-center gap-1.5 rounded-2xl bg-[#181411] py-2 text-[13px] font-bold text-white shadow-sm"
          >
            <Send className="h-4 w-4" />
            Send Enquiry
          </button>
        </div>
      </div>

      <ActionSheet
        open={sheet.open}
        mode={sheet.mode}
        subject={subject}
        onClose={() => setSheet((s) => ({ ...s, open: false }))}
      />
    </AppShell>
  );
}
