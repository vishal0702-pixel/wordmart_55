import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  Home,
  Newspaper,
  FolderKanban,
  FilePlus2,
  MessageSquare,
  ShieldCheck,
  Shield,
  ClipboardList,
  Truck,
  Globe,
  Handshake,
  MessageCircleHeart,
  HelpCircle,
  Share2,
  Info,
  Settings,
  Fingerprint,
  Pencil,
  X,
  Hammer,
  FileText,
  Lock,
  Scale,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ProfileDrawer() {
  const navigate = useNavigate();
  const {
    drawerOpen,
    setDrawerOpen,
    buyerProfile,
    sellerProfile,
    totalUnread,
    preferences,
    setPreferences,
    showToast,
  } = useApp();

  const panelRef = useRef(null);

  useEffect(() => {
    if (drawerOpen && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { x: -300, opacity: 0.9 },
        { x: 0, opacity: 1, duration: 0.28, ease: 'power3.out' }
      );
    }
  }, [drawerOpen]);

  if (!drawerOpen) return null;

  const go = (path) => {
    setDrawerOpen(false);
    navigate(path);
  };

  const mainItems = [
    { label: 'Home', icon: Home, to: '/home' },
    { label: 'My Feed', icon: Newspaper, to: '/feed', badge: 'New' },
    { label: 'View All Categories', icon: FolderKanban, to: '/all-categories' },
    { label: 'Post Your Requirement', icon: FilePlus2, to: '/post-requirement' },
    { label: 'Messages', icon: MessageSquare, to: '/messages', count: totalUnread },
    { label: 'Seller Verification', icon: ShieldCheck, to: '/verification', badge: 'New' },
    { label: 'Payment Safety', icon: Shield, to: '/payment-safety', badge: 'New' },
    { label: 'Manage Your Requirement', icon: ClipboardList, to: '/buyer?tab=requirements' },
    { label: 'Ship with Wood Mart', icon: Truck, to: '/ship-with-woodmart' },
    { label: 'Verified Exporters', icon: Globe, to: '/exporters' },
    {
      label: sellerProfile.canSellServices ? 'Seller & Service Hub' : 'Sell Free (Products / Services)',
      icon: Handshake,
      to: '/seller',
      highlight: true,
    },
  ];

  const moreItems = [
    { label: 'Feedback', icon: MessageCircleHeart, to: '/feedback' },
    { label: 'Help & Support', icon: HelpCircle, to: '/help' },
    {
      label: 'Share App',
      icon: Share2,
      onClick: () => {
        setDrawerOpen(false);
        showToast('Wood Mart invite link copied (demo)!');
      },
    },
    { label: 'About Wood Mart', icon: Info, to: '/info/about' },
    { label: 'Settings', icon: Settings, to: '/settings' },
  ];

  const legalItems = [
    { label: 'Terms of Use', icon: FileText, to: '/info/terms' },
    { label: 'Privacy Policy', icon: Lock, to: '/info/privacy' },
    { label: 'Buyer & Seller Terms', icon: Scale, to: '/info/guidelines' },
    { label: 'Payment Safety Terms', icon: Shield, to: '/info/payment-terms' },
  ];

  return (
    <div
      className="fixed inset-0 sm:absolute z-50 flex justify-start bg-black/45 backdrop-blur-[2px]"
      onClick={() => setDrawerOpen(false)}
    >
      <div className="relative flex w-full h-full overflow-hidden">
        <aside
          ref={panelRef}
          onClick={(e) => e.stopPropagation()}
          className="flex h-full w-[86%] max-w-[328px] flex-col bg-white shadow-2xl"
        >
          {/* Profile Gradient Header */}
          <div className="bg-gradient-to-br from-[#181411] via-[#26201B] to-[#432C1E] px-4 pb-4 pt-5 text-white">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-white/20 text-lg font-extrabold text-white ring-2 ring-[#FFFFFF]/80">
                  {buyerProfile.name.slice(0, 1)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-[16px] font-bold leading-tight">
                    Hi {buyerProfile.name.split(' ')[0]}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-[#FFFFFF]">
                    {buyerProfile.phone}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => go('/buyer?tab=profile')}
                  aria-label="Edit profile"
                  className="tap-scale flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="tap-scale flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Hybrid Role Pill */}
            <button
              type="button"
              onClick={() => go('/seller?tab=business')}
              className="tap-scale mt-3.5 flex w-full items-center justify-between rounded-2xl bg-white/14 px-3 py-2 text-left text-[11px] font-semibold text-white ring-1 ring-white/20"
            >
              <span className="flex items-center gap-1.5 truncate">
                <Hammer className="h-3.5 w-3.5 text-[#FFFFFF]" />
                {sellerProfile.canSellServices
                  ? 'Active: Buyer + Service / Seller'
                  : 'Buyer Mode • Tap to also sell services'}
              </span>
              <span className="ml-2 shrink-0 rounded-full bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-bold text-[#181411]">
                {sellerProfile.canSellServices ? 'Manage' : 'Enable'}
              </span>
            </button>
          </div>

          {/* Scrollable Drawer Menu */}
          <div className="flex-1 overflow-y-auto no-scrollbar py-2">
            {/* Primary Nav */}
            <div className="space-y-0.5 px-2">
              {mainItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => go(item.to)}
                    className={`tap-scale flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors ${
                      item.highlight
                        ? 'bg-[#F4EFE6] font-bold text-[#181411]'
                        : 'font-medium text-[#181411] hover:bg-[#F4EFE6]'
                    }`}
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`h-[18px] w-[18px] shrink-0 ${
                          item.highlight ? 'text-[#181411]' : 'text-[#6C6056]'
                        }`}
                      />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge && (
                      <span className="shrink-0 rounded-md bg-[#432C1E] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                    {item.count > 0 && (
                      <span className="shrink-0 rounded-full bg-[#181411] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="my-2.5 border-t border-[#E6DDD0]/70" />

            {/* MORE Section */}
            <p className="px-5 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-wider text-[#6C6056]">
              More
            </p>
            <div className="space-y-0.5 px-2">
              {moreItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => (item.onClick ? item.onClick() : go(item.to))}
                    className="tap-scale flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium text-[#181411] hover:bg-[#F4EFE6]"
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 text-[#6C6056]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}

              {/* Biometric Toggle */}
              <div className="flex w-full items-center justify-between rounded-xl px-3 py-2.5">
                <span className="flex items-center gap-3 text-[13px] font-medium text-[#181411]">
                  <Fingerprint className="h-[18px] w-[18px] text-[#6C6056]" />
                  Biometric Login
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={preferences.biometricLogin}
                  onClick={() => {
                    const next = !preferences.biometricLogin;
                    setPreferences({ ...preferences, biometricLogin: next });
                    showToast(`Biometric login ${next ? 'enabled' : 'disabled'}`);
                  }}
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    preferences.biometricLogin ? 'bg-[#432C1E]' : 'bg-[#E6DDD0]'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      preferences.biometricLogin ? 'translate-x-5.5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="my-2.5 border-t border-[#E6DDD0]/70" />

            {/* TERMS & POLICIES Section */}
            <p className="px-5 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-wider text-[#6C6056]">
              Terms & Policies
            </p>
            <div className="space-y-0.5 px-2 pb-4">
              {legalItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => go(item.to)}
                    className="tap-scale flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[12.5px] font-medium text-[#6C6056] hover:bg-[#F4EFE6] hover:text-[#181411]"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#E6DDD0]/70 bg-[#F4EFE6] px-4 py-2.5 text-center text-[10px] font-semibold text-[#6C6056]">
            Wood Mart – Timber Marketplace • Prototype v2.0
          </div>
        </aside>
      </div>
    </div>
  );
}
