import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  FileText,
  BadgeIndianRupee,
  Bookmark,
  User,
  Plus,
  Star,
  MapPin,
  Store,
  ChevronRight,
  Trash2,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { formatINR } from '../data/mockData';

export function BuyerPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [tab, setTab] = useState(params.get('tab') || 'requirements');
  const {
    requirements,
    deleteRequirement,
    buyerProfile,
    setBuyerProfile,
    setActiveMode,
    savedProductIds,
    products,
    openOrCreateThread,
    showToast,
  } = useApp();

  const savedItems = products.filter((p) => savedProductIds.includes(p.id) && p.verified);
  const allQuotes = requirements.flatMap((req) =>
    req.quotes.map((q) => ({ ...q, reqItem: req.item, reqQty: `${req.quantity} ${req.unit}` }))
  );

  const tabs = [
    { id: 'requirements', label: 'My Reqs', icon: FileText },
    { id: 'quotes', label: 'Quotes', icon: BadgeIndianRupee },
    { id: 'saved', label: 'Saved', icon: Bookmark },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <AppShell>
      <PageHeader
        title="Buyer Hub"
        subtitle="Manage your buying & quotes"
        backTo="/home"
        right={
          <Link
            to="/post-requirement"
            className="tap-scale inline-flex items-center gap-1 rounded-xl bg-[#432C1E] px-2.5 py-1.5 text-[11px] font-bold text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Post
          </Link>
        }
      />

      <div className="border-b border-[#E6DDD0] bg-white px-4 py-2.5">
        <div className="grid grid-cols-4 gap-1 rounded-2xl border border-[#E6DDD0] bg-[#FAF8F4] p-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`tap-scale flex flex-col items-center gap-1 rounded-xl py-2 text-[10.5px] font-bold transition-colors ${
                  active ? 'bg-white text-[#432C1E] shadow-xs ring-1 ring-[#E6DDD0]' : 'text-[#6C6056]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <main className="flex-1 space-y-3 bg-white px-4 py-4">
        {tab === 'requirements' &&
          (requirements.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E6DDD0] bg-[#FAF8F4] p-8 text-center">
              <p className="text-sm font-bold text-[#181411]">No requirements yet</p>
              <Link
                to="/post-requirement"
                className="tap-scale mt-3 inline-block rounded-xl bg-[#432C1E] px-4 py-2 text-xs font-bold text-white"
              >
                Post Your First Requirement
              </Link>
            </div>
          ) : (
            requirements.map((req) => (
              <div key={req.id} className="rounded-2xl border border-[#E6DDD0] bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-[#F4EFE6] px-2 py-0.5 text-[10px] font-bold text-[#432C1E]">
                      {req.status}
                    </span>
                    <h3 className="mt-1 text-[14px] font-bold text-[#181411]">{req.item}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteRequirement(req.id)}
                    aria-label="Delete"
                    className="rounded-lg p-1.5 text-[#6C6056] hover:bg-[#FAF8F4]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1 text-xs text-[#6C6056]">
                  <strong className="text-[#181411]">{req.quantity} {req.unit}</strong>
                  {req.thickness ? ` • ${req.thickness}` : ''} • {req.woodType}
                </p>
                <div className="mt-2.5 flex items-center justify-between border-t border-[#E6DDD0] pt-2.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6C6056]">
                    <MapPin className="h-3.5 w-3.5 text-[#432C1E]" /> {req.city}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTab('quotes')}
                    className="tap-scale rounded-xl bg-[#F4EFE6] px-3 py-1.5 text-[11px] font-bold text-[#432C1E]"
                  >
                    Compare {req.quotes.length} Quotes
                  </button>
                </div>
              </div>
            ))
          ))}

        {tab === 'quotes' &&
          allQuotes.map((q) => (
            <div key={q.id} className="rounded-2xl border border-[#E6DDD0] bg-white p-4">
              <p className="text-[10.5px] font-semibold text-[#432C1E]">
                For: {q.reqItem} ({q.reqQty})
              </p>
              <div className="mt-1 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[14px] font-bold text-[#181411]">{q.supplier}</h3>
                  <p className="mt-0.5 text-[11px] text-[#6C6056]">
                    {q.city} • <Star className="inline h-3 w-3 fill-[#432C1E] text-[#432C1E]" /> {q.rating} • {q.delivery}
                  </p>
                </div>
                <p className="text-right text-[15px] font-extrabold text-[#432C1E]">
                  {formatINR(q.price)}
                  <span className="block text-[10px] font-medium text-[#6C6056]">/{q.unit}</span>
                </p>
              </div>
              <p className="mt-2 rounded-xl bg-[#FAF8F4] px-3 py-2 text-[11.5px] text-[#6C6056]">{q.note}</p>
              <button
                type="button"
                onClick={() => {
                  const id = openOrCreateThread({
                    name: q.supplier,
                    role: `Verified Supplier • ${q.city}`,
                    context: q.reqItem,
                    phone: q.phone,
                    initialText: `Hi, I'd like to discuss your quote of ${formatINR(q.price)}/${q.unit}.`,
                  });
                  navigate(`/messages/${id}`);
                }}
                className="tap-scale mt-3 w-full rounded-xl bg-[#432C1E] py-2.5 text-xs font-bold text-white"
              >
                Message Supplier
              </button>
            </div>
          ))}

        {tab === 'saved' &&
          (savedItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E6DDD0] bg-[#FAF8F4] p-8 text-center">
              <p className="text-sm font-bold text-[#181411]">No saved items</p>
            </div>
          ) : (
            savedItems.map((p) => (
              <Link
                key={p.id}
                to={`/product/${p.id}`}
                className="tap-scale flex items-center gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-3"
              >
                <img src={p.images[0]} alt={p.name} className="h-14 w-14 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-[#181411]">{p.name}</p>
                  <p className="text-[11px] text-[#6C6056]">{p.city} • {p.thickness}</p>
                </div>
                <span className="text-xs font-extrabold text-[#432C1E]">{formatINR(p.price)}</span>
              </Link>
            ))
          ))}

        {tab === 'profile' && (
          <div className="space-y-3 rounded-2xl border border-[#E6DDD0] bg-[#FAF8F4] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#432C1E] text-lg font-extrabold text-white">
                {buyerProfile.name.slice(0, 1)}
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#181411]">{buyerProfile.name}</h3>
                <p className="text-xs text-[#6C6056]">{buyerProfile.phone}</p>
              </div>
            </div>
            <input
              type="text"
              value={buyerProfile.name}
              onChange={(e) => setBuyerProfile({ ...buyerProfile, name: e.target.value })}
              className="w-full rounded-xl border border-[#E6DDD0] bg-white px-3 py-2.5 text-xs font-semibold outline-none"
              placeholder="Full Name"
            />
            <input
              type="text"
              value={buyerProfile.company}
              onChange={(e) => setBuyerProfile({ ...buyerProfile, company: e.target.value })}
              className="w-full rounded-xl border border-[#E6DDD0] bg-white px-3 py-2.5 text-xs font-semibold outline-none"
              placeholder="Company / Home"
            />
            <button
              type="button"
              onClick={() => showToast('Buyer profile saved!')}
              className="tap-scale w-full rounded-xl bg-[#432C1E] py-2.5 text-xs font-bold text-white"
            >
              Save Profile
            </button>
          </div>
        )}

        {/* Single Clean Footer Switch to Seller Dashboard */}
        <button
          type="button"
          onClick={() => {
            setActiveMode('seller');
            navigate('/seller');
          }}
          className="tap-scale mt-4 flex w-full items-center justify-between rounded-2xl border border-[#E6DDD0] bg-[#FAF8F4] p-3.5 text-left"
        >
          <span className="flex items-center gap-2.5 text-xs font-bold text-[#181411]">
            <Store className="h-4 w-4 text-[#432C1E]" />
            Want to sell products or carpenter services?
          </span>
          <ChevronRight className="h-4 w-4 text-[#432C1E]" />
        </button>
      </main>
    </AppShell>
  );
}
