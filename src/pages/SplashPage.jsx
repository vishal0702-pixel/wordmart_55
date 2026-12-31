import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { AppShell } from '../components/AppShell';

export function SplashPage() {
  const navigate = useNavigate();
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.splash-emblem',
        { opacity: 0, scale: 0.85, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      )
        .fromTo(
          '.splash-wordmark',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.3'
        )
        .fromTo(
          '.splash-tag',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
          '-=0.25'
        );

      gsap.fromTo(
        '.splash-progress',
        { scaleX: 0 },
        { scaleX: 1, duration: 1.75, ease: 'power1.inOut', transformOrigin: 'left center' }
      );
    }, rootRef);

    const timer = window.setTimeout(() => {
      navigate('/choose', { replace: true });
    }, 1900);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [navigate]);

  return (
    <AppShell hideNav>
      <div
        ref={rootRef}
        onClick={() => navigate('/choose', { replace: true })}
        className="relative flex flex-1 cursor-pointer flex-col items-center justify-center bg-gradient-to-b from-[#FCFBF8] via-[#F6F1E8] to-[#EDE5D7] px-8 text-center"
      >
        <div className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#9C7851]/18" />
        <div className="pointer-events-none absolute h-84 w-84 rounded-full border border-[#5B3E2B]/8" />

        <div className="splash-emblem relative mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-white p-2 shadow-[0_18px_45px_-14px_rgba(24,20,17,0.3)] ring-4 ring-[#EAE1D3]">
          <img
            src="/images/woodmart-emblem.png"
            alt="Wood Mart Emblem"
            className="h-full w-full rounded-full object-cover"
          />
        </div>

        <div className="splash-wordmark">
          <h1 className="text-[32px] font-extrabold leading-none tracking-[0.06em] text-[#181411]">
            WOOD MART
          </h1>
          <div className="mt-2.5 flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-8 bg-[#9C7851]" />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#5B3E2B]">
              Timber Marketplace
            </span>
            <span className="h-[1px] w-8 bg-[#9C7851]" />
          </div>
        </div>

        <p className="splash-tag mt-5 max-w-[235px] text-xs font-medium leading-relaxed text-[#6C6056]">
          Timber, plywood, tools, adhesives &amp; verified craftsmen in one refined place.
        </p>

        <div className="mt-10 h-[2.5px] w-36 overflow-hidden rounded-full bg-[#DED4C4]">
          <div className="splash-progress h-full w-full rounded-full bg-[#5B3E2B]" />
        </div>

        <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7851]">
          Tap to enter
        </span>
      </div>
    </AppShell>
  );
}
