import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Inbox,
  Package,
  ShieldCheck,
  Plus,
  CheckCircle2,
  MapPin,
  Send,
  X,
  ShoppingBag,
  Check,
  Lock,
  Eye,
  Menu,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import {
  USER_TYPES,
  PRODUCT_CATEGORIES,
  SERVICE_CATEGORIES,
  CITIES,
} from '../data/mockData';

export function SellerPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const {
    sellerProfile,
    verifySeller,
    myListings,
    sellerEnquiries,
    sendSellerQuote,
    addSellerListing,
    setActiveMode,
    setDrawerOpen,
  } = useApp();

  // Default straight to BuyLeads dashboard — NO registration wall!
  const [tab, setTab] = useState(params.get('tab') || 'leads');
  const [leadFilter, setLeadFilter] = useState('All');
  const [addOpen, setAddOpen] = useState(false);
  const [quoteModal, setQuoteModal] = useState(null);
  const [quoteAmount, setQuoteAmount] = useState('');
  const [quoteUnit, setQuoteUnit] = useState('job');
  const [quoteNote, setQuoteNote] = useState('');

  // Verify form state
  const [vForm, setVForm] = useState({
    businessName: sellerProfile.businessName || '',
    city: sellerProfile.city || 'Indore',
    userType: sellerProfile.userType || 'carpenter-individual',
    gstOrId: sellerProfile.gstOrId || '',
  });

  // Add listing modal state
  const [draft, setDraft] = useState({
    kind: 'service',
    categoryId: 'interior-contractors',
    title: '',
    price: '',
    unit: 'day',
    city: sellerProfile.city || 'Indore',
    thickness: '',
  });

  const isVerified = Boolean(sellerProfile.registered);
  const quotedCount = sellerEnquiries.filter((e) => e.status === 'Quoted').length;
  const openLeadsCount = sellerEnquiries.filter((e) => e.status === 'New').length;

  const filteredLeads =
    leadFilter === 'All'
      ? sellerEnquiries
      : sellerEnquiries.filter((e) => e.leadType === leadFilter);

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    const catList = draft.kind === 'product' ? PRODUCT_CATEGORIES : SERVICE_CATEGORIES;
    const catObj = catList.find((c) => c.id === draft.categoryId);
    addSellerListing({ ...draft, categoryName: catObj?.name });
    setDraft({ ...draft, title: '', price: '', thickness: '' });
    setAddOpen(false);
    setTab('listings');
  };

  const handleSendQuote = (e) => {
    e.preventDefault();
    if (!quoteAmount) return;
    sendSellerQuote(quoteModal.id, quoteAmount, quoteUnit, quoteNote);
    setQuoteModal(null);
    setQuoteAmount('');
    setQuoteNote('');
  };

  const handleVerify = (e) => {
    e.preventDefault();
    verifySeller(vForm);
    setTab('listings');
  };

  const tabs = [
    { id: 'leads', label: 'BuyLeads', icon: Inbox },
    { id: 'listings', label: 'My Listings', icon: Package },
    { id: 'verify', label: isVerified ? 'Verified ✓' : 'Get Verified', icon: ShieldCheck },
  ];

  return (
    <AppShell>
      {/* Ultra-Clean Seller Dashboard Header */}
      <header className="sticky top-0 z-20 border-b border-[#E6DDD0] bg-white px-4 pb-3 pt-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] text-[#181411]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-[16px] font-extrabold leading-tight text-[#181411]">
                Seller Dashboard
              </h1>
              <p className="mt-0.5 truncate text-[10.5px] font-semibold text-[#432C1E]">
                {isVerified ? 'Verified • Visible to buyers' : 'Preview Mode • Explore freely'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveMode('buyer');
              navigate('/home');
            }}
            className="tap-scale inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E6DDD0] bg-[#FAF8F4] px-2.5 py-1.5 text-[11px] font-bold text-[#181411]"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#432C1E]" />
            Buyer
          </button>
        </div>

        {/* 3 Crisp KPI Tiles */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2">
            <p className="text-[17px] font-extrabold leading-none text-[#432C1E]">{openLeadsCount}</p>
            <p className="mt-1 text-[10px] font-semibold text-[#6C6056]">New Leads</p>
          </div>
          <div className="rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2">
            <p className="text-[17px] font-extrabold leading-none text-[#181411]">{quotedCount}</p>
            <p className="mt-1 text-[10px] font-semibold text-[#6C6056]">Quotes Sent</p>
          </div>
          <div className="rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2">
            <p className="text-[17px] font-extrabold leading-none text-[#181411]">
              {isVerified ? '124' : '—'}
            </p>
            <p className="mt-1 text-[10px] font-semibold text-[#6C6056]">Views</p>
          </div>
        </div>

        {/* Clear 3-Tab Switcher */}
        <div className="mt-3 grid grid-cols-3 gap-1 rounded-2xl border border-[#E6DDD0] bg-[#FAF8F4] p-1">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`tap-scale flex items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-bold transition-colors ${
                  active ? 'bg-white text-[#432C1E] shadow-xs ring-1 ring-[#E6DDD0]' : 'text-[#6C6056]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 bg-white px-4 py-4 space-y-3">
        {/* Gentle Visibility Banner for Unverified Explorers */}
        {!isVerified && tab !== 'verify' && (
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-[#432C1E]/20 bg-[#F4EFE6] px-3.5 py-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <Eye className="h-4 w-4 shrink-0 text-[#432C1E]" />
              <p className="truncate text-[11px] font-semibold text-[#2E1E14]">
                Only verified sellers appear to buyers
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTab('verify')}
              className="tap-scale shrink-0 rounded-lg bg-[#432C1E] px-2.5 py-1 text-[10.5px] font-bold text-white"
            >
              Verify
            </button>
          </div>
        )}

        {/* TAB 1: BUYLEADS (Explore freely without registering!) */}
        {tab === 'leads' && (
          <div className="space-y-3">
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {['All', 'Product Lead', 'Tools & Adhesives', 'Carpenter Job', 'Furniture Contract'].map((lf) => (
                <button
                  key={lf}
                  type="button"
                  onClick={() => setLeadFilter(lf)}
                  className={`tap-scale shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-bold ${
                    leadFilter === lf
                      ? 'border-[#432C1E] bg-[#432C1E] text-white'
                      : 'border-[#E6DDD0] bg-white text-[#6C6056]'
                  }`}
                >
                  {lf}
                </button>
              ))}
            </div>

            {filteredLeads.map((enq) => {
              const quoted = enq.status === 'Quoted';
              return (
                <div
                  key={enq.id}
                  className="rounded-2xl border border-[#E6DDD0] bg-white p-4 shadow-[0_2px_10px_-8px_rgba(22,32,25,0.14)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block rounded-full bg-[#F4EFE6] px-2 py-0.5 text-[10px] font-bold text-[#432C1E]">
                        {enq.leadType}
                      </span>
                      <h3 className="mt-1.5 text-[14px] font-bold text-[#181411]">{enq.item}</h3>
                      <p className="text-[11.5px] text-[#6C6056]">
                        {enq.buyerName} • {enq.company}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] text-[#6C6056]">{enq.time}</span>
                  </div>

                  <div className="mt-2.5 flex items-center gap-3 text-xs">
                    <span className="rounded-lg bg-[#FAF8F4] px-2.5 py-1 font-bold text-[#181411]">
                      {enq.quantity}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#6C6056]">
                      <MapPin className="h-3.5 w-3.5 text-[#432C1E]" /> {enq.city}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-[#6C6056]">{enq.note}</p>

                  {quoted ? (
                    <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#F4EFE6] px-3 py-2 text-xs font-bold text-[#432C1E]">
                      <CheckCircle2 className="h-4 w-4" /> Quote Sent: {enq.quotedPrice}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (!isVerified) {
                          setTab('verify');
                          return;
                        }
                        setQuoteModal(enq);
                        setQuoteUnit(enq.leadType === 'Product Lead' ? 'CFT' : 'job');
                      }}
                      className={`tap-scale mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold ${
                        isVerified
                          ? 'bg-[#432C1E] text-white'
                          : 'border border-[#432C1E]/30 bg-[#FAF8F4] text-[#432C1E]'
                      }`}
                    >
                      {isVerified ? (
                        <>
                          <Send className="h-3.5 w-3.5" /> Send Quote
                        </>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" /> Verify to Send Quote
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: MY LISTINGS (Clean list + Modal button) */}
        {tab === 'listings' && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={() => setAddOpen(true)}
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-[#432C1E] py-3 text-xs font-bold text-white"
            >
              <Plus className="h-4 w-4" /> Add Product or Service
            </button>

            {myListings.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[#FAF8F4] px-2 py-0.5 text-[10px] font-bold capitalize text-[#6C6056] border border-[#E6DDD0]">
                      {item.kind}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        item.live
                          ? 'bg-[#F4EFE6] text-[#432C1E]'
                          : 'bg-[#F4EFE6] text-[#6C6056]'
                      }`}
                    >
                      {item.live ? 'Live to buyers' : 'Hidden until verified'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[14px] font-bold text-[#181411]">{item.title}</h3>
                  <p className="text-[11px] text-[#6C6056]">
                    {item.categoryName} • {item.city}
                  </p>
                </div>
                <p className="shrink-0 text-right text-[13.5px] font-extrabold text-[#432C1E]">
                  ₹{Number(item.price).toLocaleString('en-IN')}
                  <span className="block text-[10px] font-medium text-[#6C6056]">/{item.unit}</span>
                </p>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: GET VERIFIED (Optional, simple 1-step) */}
        {tab === 'verify' && (
          <form onSubmit={handleVerify} className="space-y-4">
            <div className="rounded-2xl border border-[#432C1E]/20 bg-[#F4EFE6] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#432C1E] text-white">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="text-[14.5px] font-extrabold text-[#2E1E14]">
                    {isVerified ? 'You are Verified!' : 'Get Verified to Sell Live'}
                  </h2>
                  <p className="text-[11px] text-[#181411]/75">
                    Only verified sellers &amp; carpenters are shown publicly to buyers.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-[#E6DDD0] bg-white p-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#181411]">
                  Business / Workshop / Your Name
                </label>
                <input
                  required
                  type="text"
                  value={vForm.businessName}
                  onChange={(e) => setVForm({ ...vForm, businessName: e.target.value })}
                  placeholder="e.g. Vishwakarma Carpentry Works"
                  className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#432C1E] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#181411]">City</label>
                  <select
                    value={vForm.city}
                    onChange={(e) => setVForm({ ...vForm, city: e.target.value })}
                    className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold outline-none"
                  >
                    {CITIES.filter((c) => c !== 'All Cities').map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#181411]">
                    GST or ID Proof
                  </label>
                  <input
                    type="text"
                    value={vForm.gstOrId}
                    onChange={(e) => setVForm({ ...vForm, gstOrId: e.target.value })}
                    placeholder="Optional for demo"
                    className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2.5 text-xs outline-none focus:border-[#432C1E] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-xs font-bold text-[#181411]">Select Your Role</h3>
              <div className="space-y-1.5">
                {USER_TYPES.map((t) => {
                  const active = vForm.userType === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setVForm({ ...vForm, userType: t.id })}
                      className={`tap-scale flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left ${
                        active ? 'border-[#432C1E] bg-[#F4EFE6]' : 'border-[#E6DDD0] bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-bold text-[#181411]">{t.title}</p>
                        <p className="truncate text-[10.5px] text-[#6C6056]">{t.desc}</p>
                      </div>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          active ? 'border-[#432C1E] bg-[#432C1E] text-white' : 'border-[#E6DDD0]'
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="tap-scale w-full rounded-2xl bg-[#432C1E] py-3.5 text-sm font-bold text-white"
            >
              {isVerified ? 'Update Verified Profile' : 'Verify & Publish Live (Demo)'}
            </button>
          </form>
        )}
      </main>

      {/* Clean Add Product/Service Bottom Sheet */}
      {addOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px] sm:items-center sm:p-4"
          onClick={() => setAddOpen(false)}
        >
          <form
            onSubmit={handleAddSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] sm:max-w-[360px] max-h-[85dvh] overflow-y-auto no-scrollbar space-y-3 rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#181411]">Add Listing</h3>
              <button
                type="button"
                onClick={() => setAddOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F4]"
              >
                <X className="h-4 w-4 text-[#6C6056]" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#FAF8F4] p-1 border border-[#E6DDD0]">
              {['service', 'product'].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      kind: k,
                      categoryId: k === 'product' ? 'plywood-boards' : 'interior-contractors',
                      unit: k === 'product' ? 'Sheet' : 'day',
                    })
                  }
                  className={`rounded-lg py-2 text-xs font-bold capitalize ${
                    draft.kind === k ? 'bg-white text-[#432C1E] shadow-xs' : 'text-[#6C6056]'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            <select
              value={draft.categoryId}
              onChange={(e) => setDraft({ ...draft, categoryId: e.target.value })}
              className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold outline-none"
            >
              {(draft.kind === 'product' ? PRODUCT_CATEGORIES : SERVICE_CATEGORIES).map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>

            <input
              required
              type="text"
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder={draft.kind === 'product' ? 'Product name (e.g. 18mm Marine Ply)' : 'Service name (e.g. Modular Kitchen Carpenter)'}
              className="w-full rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3.5 py-2.5 text-sm outline-none focus:border-[#432C1E] focus:bg-white"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                required
                type="number"
                value={draft.price}
                onChange={(e) => setDraft({ ...draft, price: e.target.value })}
                placeholder="Rate ₹"
                className="rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2.5 text-sm font-bold outline-none"
              />
              <select
                value={draft.unit}
                onChange={(e) => setDraft({ ...draft, unit: e.target.value })}
                className="rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold"
              >
                {(draft.kind === 'service'
                  ? ['day', 'sq.ft', 'job', 'km']
                  : ['Sheet', 'Piece', 'CFT', 'Ton']
                ).map((u) => (
                  <option key={u} value={u}>per {u}</option>
                ))}
              </select>
            </div>

            {!isVerified && (
              <p className="rounded-xl bg-[#FAF8F4] px-3 py-2 text-[11px] font-medium text-[#6C6056]">
                Saved as private draft until you complete <strong>Get Verified</strong>.
              </p>
            )}

            <button type="submit" className="tap-scale w-full rounded-2xl bg-[#432C1E] py-3 text-sm font-bold text-white">
              Save {draft.kind === 'product' ? 'Product' : 'Service'}
            </button>
          </form>
        </div>
      )}

      {/* Send Quote Sheet */}
      {quoteModal && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-[2px] sm:items-center sm:p-4"
          onClick={() => setQuoteModal(null)}
        >
          <form
            onSubmit={handleSendQuote}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] sm:max-w-[360px] max-h-[85dvh] overflow-y-auto no-scrollbar space-y-3 rounded-t-3xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#181411]">Send Quote</h3>
              <button
                type="button"
                onClick={() => setQuoteModal(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F4]"
              >
                <X className="h-4 w-4 text-[#6C6056]" />
              </button>
            </div>
            <p className="text-xs text-[#6C6056]">{quoteModal.buyerName} • {quoteModal.item}</p>
            <div className="grid grid-cols-3 gap-2">
              <input
                required
                type="number"
                value={quoteAmount}
                onChange={(e) => setQuoteAmount(e.target.value)}
                placeholder="₹ Amount"
                className="col-span-2 rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2.5 text-sm font-bold outline-none"
              />
              <select
                value={quoteUnit}
                onChange={(e) => setQuoteUnit(e.target.value)}
                className="rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-2 text-xs font-bold"
              >
                <option>job</option>
                <option>day</option>
                <option>sq.ft</option>
                <option>CFT</option>
                <option>Sheet</option>
              </select>
            </div>
            <textarea
              rows={2}
              value={quoteNote}
              onChange={(e) => setQuoteNote(e.target.value)}
              placeholder="Timeline or included work note..."
              className="w-full resize-none rounded-xl border border-[#E6DDD0] bg-[#FAF8F4] px-3 py-2 text-xs outline-none"
            />
            <button type="submit" className="tap-scale w-full rounded-2xl bg-[#432C1E] py-3 text-sm font-bold text-white">
              Send Quote
            </button>
          </form>
        </div>
      )}
    </AppShell>
  );
}
