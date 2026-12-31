import React, { useLayoutEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ShoppingBag, Store, ArrowRight, ShieldCheck } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

export function RoleChoicePage() {
  const navigate = useNavigate();
  const ref = useRef(null);
  const { setActiveMode } = useApp();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.choice-in', {
        y: 14,
        opacity: 0,
        duration: 0.42,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const choose = (mode) => {
    setActiveMode(mode);
    navigate(mode === 'seller' ? '/seller' : '/home');
  };

  return (
    <AppShell hideNav>
      <div
        ref={ref}
        className="flex flex-1 flex-col justify-between bg-gradient-to-b from-[#FCFBF8] via-[#FAF6EE] to-[#F2EBE0] px-5 py-7"
      >
        {/* Compact Brand Heading */}
        <div className="choice-in pt-4 text-center">
          <div className="mx-auto mb-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-white p-1 shadow-[0_8px_22px_-10px_rgba(24,20,17,0.28)] ring-4 ring-[#EAE1D3]">
            <img
              src="/images/woodmart-emblem.png"
              alt="Wood Mart"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9C7851]">
            Wood Mart • B2B Timber
          </p>
          <h1 className="mt-1.5 text-[21px] sm:text-[22px] font-extrabold leading-tight text-[#181411]">
            Choose how to continue
          </h1>
          <p className="mt-1 text-[12px] text-[#6C6056]">
            Switch between Buyer &amp; Seller anytime.
          </p>
        </div>

        {/* Sleek, Compact Buyer & Seller Cards */}
        <div className="my-auto space-y-3 py-6">
          <button
            type="button"
            onClick={() => choose('buyer')}
            className="choice-in tap-scale flex w-full items-center gap-3.5 rounded-2xl bg-[#181411] p-4 text-left text-[#FCFBF8] shadow-[0_14px_28px_-16px_rgba(24,20,17,0.6)] ring-1 ring-[#9C7851]/30"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5B3E2B] text-[#F4EFE6]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-[15.5px] font-extrabold leading-tight">I Want to Buy</h2>
              <p className="mt-0.5 text-[11.5px] leading-snug text-[#E6DDD0]/90">
                Timber, ply, tools, adhesives &amp; carpenters.
              </p>
              <span className="mt-1.5 inline-block rounded-full bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold text-[#DEC4A3]">
                Verified sellers only
              </span>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4EFE6] text-[#181411]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => choose('seller')}
            className="choice-in tap-scale flex w-full items-center gap-3.5 rounded-2xl border border-[#DDD2C2] bg-white p-4 text-left shadow-[0_10px_24px_-16px_rgba(91,62,43,0.28)] hover:border-[#5B3E2B]/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#5B3E2B]">
              <Store className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-[15.5px] font-extrabold leading-tight text-[#181411]">
                I Want to Sell
              </h2>
              <p className="mt-0.5 text-[11.5px] leading-snug text-[#6C6056]">
                Explore leads freely — no sign-up required.
              </p>
              <span className="mt-1.5 inline-block rounded-full bg-[#F4EFE6] px-2 py-0.5 text-[9.5px] font-semibold text-[#432C1E]">
                Products, services &amp; carpenters
              </span>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#181411] text-[#FCFBF8]">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        {/* Calm Footer */}
        <div className="choice-in flex items-center justify-center gap-1.5 pb-2 text-center text-[10.5px] font-semibold text-[#5B3E2B]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#9C7851]" />
          <span>Only verified sellers are visible to buyers</span>
        </div>
      </div>
    </AppShell>
  );
}
