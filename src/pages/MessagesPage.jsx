import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, MessageSquare, ChevronRight, Star } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';

const FILTERS = ['All', 'Unread', 'Favourites', 'Archived', 'Blocked'];

export function MessagesPage() {
  const { threads, setDrawerOpen } = useApp();
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'Unread') return threads.filter((t) => t.unread > 0 && !t.blocked);
    if (filter === 'Favourites') return threads.filter((t) => t.favourite);
    if (filter === 'Archived') return threads.filter((t) => t.archived);
    if (filter === 'Blocked') return threads.filter((t) => t.blocked);
    return threads.filter((t) => !t.archived && !t.blocked);
  }, [threads, filter]);

  return (
    <AppShell>
      {/* Header with Hamburger */}
      <header className="sticky top-0 z-20 border-b border-[#E6DDD0]/70 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="tap-scale flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#181411] ring-1 ring-[#E6DDD0]"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1 className="text-[17px] font-extrabold text-[#181411]">Messages</h1>
        </div>

        {/* Filter Pills (IndiaMART style) */}
        <div className="mt-3 flex gap-1.5 overflow-x-auto no-scrollbar">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`tap-scale shrink-0 rounded-full border px-3.5 py-1.5 text-[11.5px] font-bold transition-colors ${
                  active
                    ? 'border-[#432C1E] bg-[#F4EFE6] text-[#2E1E14]'
                    : 'border-[#E6DDD0] bg-white text-[#6C6056]'
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 px-4 py-3 space-y-2.5">
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-[#181411] bg-[#F4EFE6] p-8 text-center">
            <MessageSquare className="mx-auto mb-2 h-8 w-8 text-[#181411]" />
            <p className="text-sm font-bold text-[#181411]">No contacts in {filter}</p>
            <p className="mt-1 text-xs text-[#6C6056]">
              Tell us your requirement so relevant suppliers & carpenters can contact you.
            </p>
            <Link
              to="/post-requirement"
              className="tap-scale mt-4 inline-block rounded-2xl bg-[#181411] px-5 py-2.5 text-xs font-bold text-white"
            >
              Post your Requirement
            </Link>
          </div>
        ) : (
          filtered.map((t) => {
            const last = t.messages[t.messages.length - 1];
            return (
              <Link
                key={t.id}
                to={`/messages/${t.id}`}
                className="tap-scale flex items-center gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-3.5 shadow-[0_2px_10px_-6px_rgba(31,26,23,0.08)]"
              >
                <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F4EFE6] text-sm font-extrabold text-[#181411] ring-1 ring-[#E6DDD0]">
                  {t.avatarText}
                  {t.unread > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#432C1E] px-1 text-[10px] font-bold text-white ring-2 ring-white">
                      {t.unread}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="flex items-center gap-1 truncate text-[13.5px] font-bold text-[#181411]">
                      <span className="truncate">{t.name}</span>
                      {t.favourite && <Star className="h-3 w-3 shrink-0 fill-[#181411] text-[#181411]" />}
                    </h2>
                    <span className="shrink-0 text-[10px] font-medium text-[#6C6056]">
                      {t.lastTime}
                    </span>
                  </div>
                  <p className="truncate text-[10.5px] font-semibold text-[#432C1E]">{t.context}</p>
                  <p className="mt-0.5 truncate text-xs text-[#6C6056]">{last?.text}</p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[#181411]" />
              </Link>
            );
          })
        )}
      </main>
    </AppShell>
  );
}
