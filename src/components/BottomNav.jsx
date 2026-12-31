import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, MessageSquare, PlusCircle, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BottomNav() {
  const { totalUnread } = useApp();
  const { pathname } = useLocation();

  const items = [
    { to: '/home', label: 'Home', icon: Home, match: (p) => p === '/home' || p.startsWith('/products') || p.startsWith('/services') || p.startsWith('/buyer') || p.startsWith('/seller') },
    { to: '/messages', label: 'Messages', icon: MessageSquare, badge: totalUnread, match: (p) => p.startsWith('/messages') },
    { to: '/post-requirement', label: 'Post Req', icon: PlusCircle, accent: true, match: (p) => p.startsWith('/post-requirement') },
    { to: '/search', label: 'Search', icon: Search, match: (p) => p.startsWith('/search') },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="sticky bottom-0 z-30 border-t border-[#E6DDD0]/80 bg-white/95 backdrop-blur-md px-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2"
    >
      <div className="grid grid-cols-4 items-center gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.match(pathname);

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className="tap-scale group relative flex flex-col items-center justify-center gap-1 rounded-2xl py-1.5"
            >
              <div className="relative flex items-center justify-center">
                {item.accent ? (
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                      active
                        ? 'bg-[#181411] text-white shadow-sm'
                        : 'bg-[#F4EFE6] text-[#181411]'
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px]" strokeWidth={2.2} />
                  </div>
                ) : (
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                      active ? 'bg-[#F4EFE6] text-[#432C1E]' : 'text-[#6C6056]'
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.4 : 1.9} />
                  </div>
                )}

                {item.badge > 0 && (
                  <span className="absolute -right-1.5 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#181411] px-1 text-[10px] font-bold text-white ring-2 ring-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[11px] leading-none font-semibold tracking-tight ${
                  item.accent
                    ? 'text-[#181411]'
                    : active
                    ? 'text-[#432C1E]'
                    : 'text-[#6C6056]'
                }`}
              >
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
