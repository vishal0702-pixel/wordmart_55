import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Wifi,
  Signal,
  BatteryFull,
  Sparkles,
  ShoppingBag,
  Store,
  SlidersHorizontal,
  Search,
  MessageSquare,
} from 'lucide-react';
import { BottomNav } from './BottomNav';
import { CityPickerModal } from './CityPickerModal';
import { ProfileDrawer } from './ProfileDrawer';
import { Toast } from './Toast';

const QUICK_SCREENS = [
  { label: 'Splash Screen', to: '/', icon: Sparkles },
  { label: 'Buy or Sell Choice', to: '/choose', icon: ShoppingBag },
  { label: 'Buyer Home', to: '/home', icon: Search },
  { label: 'Post Requirement', to: '/post-requirement', icon: SlidersHorizontal },
  { label: 'Seller Dashboard', to: '/seller', icon: Store },
  { label: 'Messages', to: '/messages', icon: MessageSquare },
];

export function AppShell({ children, hideNav = false }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-br from-[#F2ECE2] via-[#EBE4D8] to-[#E3D9C9] sm:flex sm:items-center sm:justify-center sm:px-6 sm:py-8">
      <div className="flex w-full items-center justify-center sm:gap-10 lg:gap-14">
        {/* Presenter Panel — only shown on wide screens (lg+) so it never squeezes the phone */}
        <aside className="hidden lg:flex w-[264px] shrink-0 flex-col space-y-5">
          <div className="flex items-center gap-3">
            <img
              src="/images/woodmart-emblem.png"
              alt="Wood Mart"
              className="h-12 w-12 shrink-0 rounded-full object-cover shadow-md ring-2 ring-white"
            />
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#9C7851]">
                Mobile Prototype
              </p>
              <h1 className="text-[22px] font-extrabold leading-tight text-[#181411]">
                Wood Mart
              </h1>
            </div>
          </div>

          <p className="text-[13px] leading-relaxed text-[#5B4D42]">
            Interactive B2B timber marketplace for wood products, tools, adhesives, chemicals &amp; verified craftsmen.
          </p>

          <div className="space-y-1.5 rounded-3xl border border-[#DFD4C3] bg-white/75 p-3 backdrop-blur-sm shadow-[0_12px_30px_-20px_rgba(24,20,17,0.3)]">
            <p className="px-2 pb-1 pt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#9C7851]">
              Jump to Screen
            </p>
            {QUICK_SCREENS.map((s) => {
              const Icon = s.icon;
              const active = pathname === s.to;
              return (
                <button
                  key={s.to}
                  type="button"
                  onClick={() => navigate(s.to)}
                  className={`tap-scale flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[12.5px] font-semibold transition-colors ${
                    active
                      ? 'bg-[#181411] text-[#FCFBF8]'
                      : 'text-[#432C1E] hover:bg-[#F4EFE6]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${active ? 'text-[#DEC4A3]' : 'text-[#9C7851]'}`}
                  />
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] font-medium text-[#6C6056]">
            Tip: Tap inside the phone to explore every flow.
          </p>
        </aside>

        {/* Locked-Aspect Realistic Smartphone Hardware Frame */}
        <div className="phone-frame flex flex-col items-center">
          {/* Hardware Side Buttons (Desktop Mockup Only) */}
          <span aria-hidden="true" className="hidden sm:block phone-btn-left-1" />
          <span aria-hidden="true" className="hidden sm:block phone-btn-left-2" />
          <span aria-hidden="true" className="hidden sm:block phone-btn-left-3" />
          <span aria-hidden="true" className="hidden sm:block phone-btn-right" />

          {/* Locked 375x768 Phone Screen */}
          <div className="app-shell flex flex-col">
            {/* Top Status Bar + Dynamic Island (Desktop Mockup Only) */}
            <div className="hidden sm:flex relative h-[38px] w-full shrink-0 items-center justify-between bg-[#FCFBF8] px-6 pt-1 select-none">
              <span className="text-[12.5px] font-bold tracking-tight text-[#181411]">9:41</span>

              <div
                aria-hidden="true"
                className="absolute left-1/2 top-[7px] flex h-[24px] w-[94px] -translate-x-1/2 items-center justify-end rounded-full bg-[#120F0C] pr-2.5 shadow-inner"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#24201C] ring-1 ring-[#3D352E]" />
              </div>

              <div className="flex items-center gap-1.5 text-[#181411]">
                <Signal className="h-3.5 w-3.5" strokeWidth={2.3} />
                <Wifi className="h-3.5 w-3.5" strokeWidth={2.3} />
                <BatteryFull className="h-4 w-4" strokeWidth={2.2} />
              </div>
            </div>

            {/* Scrollable Screen Body — min-h-0 + inner min-h-full prevents flex squishing */}
            <div className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto no-scrollbar">
              <div className="flex min-h-full flex-col">{children}</div>
            </div>

            {/* Sticky Bottom Nav */}
            {!hideNav && (
              <div className="shrink-0">
                <BottomNav />
              </div>
            )}

            {/* Home Indicator Pill (Desktop Mockup Only) */}
            <div
              aria-hidden="true"
              className="hidden sm:flex h-[18px] w-full shrink-0 items-center justify-center bg-white"
            >
              <span className="h-[4px] w-[118px] rounded-full bg-[#181411]/25" />
            </div>

            {/* Modals clipped cleanly inside the phone screen on desktop */}
            <ProfileDrawer />
            <CityPickerModal />
            <Toast />
          </div>
        </div>
      </div>
    </div>
  );
}
