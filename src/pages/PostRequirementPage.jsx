import React, { useMemo, useState, useLayoutEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Star,
  Phone,
  MessageSquare,
  Mic,
  Trash2,
  Plus,
  Package,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { CITIES, formatINR, matchRequirementToCatalog } from '../data/mockData';

const PRODUCT_ITEMS = [
  'Plywood / Marine Ply',
  'Sawn Timber / Planks',
  'D3 Waterproof Glue',
  'PU / Melamine Polish',
  'Circular Saw / Router',
  'Anti-Termite Chemical',
  'Wooden Main Doors',
  'Solid Wood Furniture',
];

const SERVICE_ITEMS = [
  'Carpenter / Fitting Work',
  'Modular Kitchen & Wardrobe',
  'Furniture Mfg. Contractor',
  'Timber Transport Truck',
  'Tree Logging & Cutting',
  'Mobile Sawmill Slicing',
];

const UNITS = ['Pieces', 'Sheets', 'CFT', 'Sq.ft', 'Set', 'Tons'];

const THICKNESS_OPTIONS = [
  '18mm',
  '12mm',
  '6mm',
  'D3 Waterproof',
  '4L / 20L Kit',
  '185mm Tool',
  '38mm Door',
  'Any / Standard',
];

const WOOD_MATERIALS = [
  'BWP Marine Ply',
  'PVA Resin Adhesive',
  'Polyurethane Coating',
  'Copper Preservative',
  'Carpenter Power Tool',
  'Teak (CP Grade)',
  'Sal Hardwood',
  'HDHMR / MDF Board',
  'Any / Best Suggestion',
];

export function PostRequirementPage() {
  const navigate = useNavigate();
  const {
    selectedCity,
    buyerProfile,
    products,
    providers,
    addRequirement,
    deleteRequirement,
    openOrCreateThread,
    showToast,
  } = useApp();

  const [step, setStep] = useState(1); // 1..5, then 6 = Smart Matched Results
  const [matchTab, setMatchTab] = useState('products'); // 'products' | 'services'
  const [submittedReq, setSubmittedReq] = useState(null);
  const [draft, setDraft] = useState({
    kind: 'product',
    item: '',
    quantity: '20',
    unit: 'Pieces',
    thickness: '18mm',
    woodType: '',
    city: selectedCity && selectedCity !== 'All Cities' ? selectedCity : 'Indore',
    companyName: buyerProfile.company || '',
    details: '',
  });
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.step-anim',
        { opacity: 0, x: 18 },
        { opacity: 1, x: 0, duration: 0.32, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }, cardRef);
    return () => ctx.revert();
  }, [step]);

  const matchResults = useMemo(() => {
    if (!submittedReq) return { matchedProducts: [], matchedServices: [] };
    return matchRequirementToCatalog(
      submittedReq,
      products.filter((p) => p.verified),
      providers.filter((s) => s.verified)
    );
  }, [submittedReq, products, providers]);

  const canNext = () => {
    if (step === 1) return draft.item.trim().length > 1;
    if (step === 2) return Number(draft.quantity) > 0 && Boolean(draft.unit);
    if (step === 3) return Boolean(draft.thickness.trim());
    if (step === 4) return Boolean(draft.woodType);
    return true;
  };

  const handleSubmit = () => {
    const created = addRequirement(draft);
    setSubmittedReq(created);
    setMatchTab(draft.kind === 'service' ? 'services' : 'products');
    setStep(6);
    showToast('Matches found for your exact specs!');
  };

  const startChat = ({ name, role, context, phone, intro }) => {
    const id = openOrCreateThread({ name, role, context, phone, initialText: intro });
    navigate(`/messages/${id}`);
  };

  const itemChoices = draft.kind === 'service' ? SERVICE_ITEMS : PRODUCT_ITEMS;

  return (
    <AppShell hideNav={step <= 5}>
      <header className="sticky top-0 z-20 border-b border-[#E6DDD0] bg-white px-4 py-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              if (step > 1 && step <= 5) setStep(step - 1);
              else navigate('/home');
            }}
            className="tap-scale flex h-9 w-9 items-center justify-center rounded-xl border border-[#E6DDD0] bg-white text-[#181411]"
            aria-label="Back"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="text-center">
            <h1 className="text-[15px] font-bold text-[#181411]">
              {step <= 5 ? 'Post Requirement' : 'Matching Results'}
            </h1>
            {step <= 5 && (
              <p className="text-[11px] font-semibold text-[#181411]">Step {step} of 5</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('/home')}
            className="text-[11px] font-semibold text-[#6C6056]"
          >
            Exit
          </button>
        </div>

        {step <= 5 && (
          <div className="mt-3 flex gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  i <= step ? 'bg-[#181411]' : 'bg-[#E6DDD0]'
                }`}
              />
            ))}
          </div>
        )}
      </header>

      <main ref={cardRef} className="flex flex-1 flex-col justify-between bg-white px-4 py-5">
        {/* Step 1: Product or Service + Item */}
        {step === 1 && (
          <div className="step-anim space-y-4">
            <div>
              <h2 className="text-[20px] font-extrabold leading-snug text-[#181411]">
                What do you want to buy or hire?
              </h2>
              <p className="mt-1 text-xs text-[#6C6056]">
                We will match real products and services to your exact specs.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-1">
              {[
                { id: 'product', label: 'Wood Product', icon: Package },
                { id: 'service', label: 'Wood Service', icon: Wrench },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = draft.kind === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, kind: opt.id, item: '' })}
                    className={`tap-scale flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors ${
                      active ? 'bg-white text-[#181411] shadow-xs ring-1 ring-[#E6DDD0]' : 'text-[#6C6056]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <input
              type="text"
              value={draft.item}
              onChange={(e) => setDraft({ ...draft, item: e.target.value })}
              placeholder={
                draft.kind === 'service'
                  ? 'e.g. Modular wardrobe carpenter...'
                  : 'e.g. Marine plywood, teak door...'
              }
              className="w-full rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] px-4 py-3 text-sm font-medium text-[#181411] outline-none focus:border-[#181411] focus:bg-white"
            />

            <div className="grid grid-cols-2 gap-2">
              {itemChoices.map((item) => {
                const active = draft.item === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setDraft({ ...draft, item })}
                    className={`tap-scale flex items-center justify-between gap-1.5 rounded-xl border px-3 py-3 text-left text-[12px] font-semibold transition-colors ${
                      active
                        ? 'border-[#181411] bg-[#F4EFE6] text-[#181411]'
                        : 'border-[#E6DDD0] bg-white text-[#181411]'
                    }`}
                  >
                    <span>{item}</span>
                    {active && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Quantity & Unit */}
        {step === 2 && (
          <div className="step-anim space-y-5">
            <div>
              <h2 className="text-[20px] font-extrabold text-[#181411]">
                How many pieces / quantity?
              </h2>
              <p className="mt-1 text-xs text-[#6C6056]">
                Item: <strong className="text-[#181411]">{draft.item}</strong>
              </p>
            </div>
            <input
              type="number"
              min="1"
              inputMode="numeric"
              value={draft.quantity}
              onChange={(e) => setDraft({ ...draft, quantity: e.target.value })}
              placeholder="e.g. 20"
              className="w-full rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] px-4 py-4 text-2xl font-extrabold text-[#181411] outline-none focus:border-[#181411] focus:bg-white"
            />
            <div>
              <label className="mb-2 block text-xs font-bold text-[#181411]">Unit</label>
              <div className="grid grid-cols-3 gap-2">
                {UNITS.map((unit) => (
                  <button
                    key={unit}
                    type="button"
                    onClick={() => setDraft({ ...draft, unit })}
                    className={`tap-scale rounded-xl border py-3 text-xs font-bold ${
                      draft.unit === unit
                        ? 'border-[#432C1E] bg-[#432C1E] text-white'
                        : 'border-[#E6DDD0] bg-white text-[#181411]'
                    }`}
                  >
                    {unit}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Thickness / Size (mm / inch) */}
        {step === 3 && (
          <div className="step-anim space-y-4">
            <div>
              <h2 className="text-[20px] font-extrabold text-[#181411]">
                Which thickness or size (mm / in)?
              </h2>
              <p className="mt-1 text-xs text-[#6C6056]">
                Used to match exact boards, doors, beams, or cutting services.
              </p>
            </div>

            <input
              type="text"
              value={draft.thickness}
              onChange={(e) => setDraft({ ...draft, thickness: e.target.value })}
              placeholder="e.g. 18mm, 12mm, 38mm..."
              className="w-full rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] px-4 py-3 text-sm font-bold text-[#181411] outline-none focus:border-[#181411] focus:bg-white"
            />

            <div className="grid grid-cols-2 gap-2">
              {THICKNESS_OPTIONS.map((t) => {
                const active = draft.thickness === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setDraft({ ...draft, thickness: t })}
                    className={`tap-scale flex items-center justify-between rounded-xl border px-3.5 py-3 text-left text-[12.5px] font-bold ${
                      active
                        ? 'border-[#181411] bg-[#F4EFE6] text-[#181411]'
                        : 'border-[#E6DDD0] bg-white text-[#181411]'
                    }`}
                  >
                    <span>{t}</span>
                    {active && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 4: Material / Wood Grade */}
        {step === 4 && (
          <div className="step-anim space-y-4">
            <div>
              <h2 className="text-[20px] font-extrabold text-[#181411]">
                Which wood material do you need?
              </h2>
              <p className="mt-1 text-xs text-[#6C6056]">
                Spec so far: <strong className="text-[#181411]">{draft.quantity} {draft.unit} • {draft.thickness}</strong>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {WOOD_MATERIALS.map((w) => {
                const active = draft.woodType === w;
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setDraft({ ...draft, woodType: w })}
                    className={`tap-scale flex items-center justify-between gap-1.5 rounded-xl border px-3 py-3 text-left text-[12px] font-semibold ${
                      active
                        ? 'border-[#432C1E] bg-[#F4EFE6] text-[#2E1E14]'
                        : 'border-[#E6DDD0] bg-white text-[#181411]'
                    }`}
                  >
                    <span>{w}</span>
                    {active && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 5: City & Specific Notes */}
        {step === 5 && (
          <div className="step-anim space-y-4">
            <div>
              <h2 className="text-[20px] font-extrabold text-[#181411]">
                Delivery city &amp; short note
              </h2>
              <p className="mt-1 text-xs text-[#6C6056]">
                Review your spec and tap to see matching suppliers &amp; services.
              </p>
            </div>

            <select
              value={draft.city}
              onChange={(e) => setDraft({ ...draft, city: e.target.value })}
              className="w-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-3 text-sm font-semibold text-[#181411] outline-none"
            >
              {CITIES.filter((c) => c !== 'All Cities').map((c) => (
                <option key={c} value={c}>City: {c}</option>
              ))}
            </select>

            <textarea
              rows={2}
              value={draft.details}
              onChange={(e) => setDraft({ ...draft, details: e.target.value })}
              placeholder="Optional: delivery deadline, polish, or carpenter labor needed..."
              className="w-full resize-none rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-3 text-sm outline-none focus:border-[#181411] focus:bg-white"
            />

            <div className="rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-3.5 text-xs">
              <p className="font-bold text-[#181411]">Your Exact Specification</p>
              <p className="mt-1 font-bold text-[#181411]">
                {draft.quantity} {draft.unit} • {draft.thickness} • {draft.woodType}
              </p>
              <p className="mt-0.5 text-[#6C6056]">{draft.item} • Delivery in {draft.city}</p>
            </div>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => showToast('Voice note preview (visual only)')}
                className="tap-scale inline-flex items-center gap-2 rounded-full border border-[#432C1E]/25 bg-[#F4EFE6] px-4 py-2 text-xs font-bold text-[#432C1E]"
              >
                <Mic className="h-4 w-4" /> Tap to Speak (Demo)
              </button>
            </div>
          </div>
        )}

        {/* Step 6: LIVE MATCHED PRODUCTS & MATCHED SERVICES */}
        {step === 6 && submittedReq && (
          <div className="step-anim space-y-4 pb-6">
            <div className="rounded-2xl border border-[#432C1E]/20 bg-[#F4EFE6] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#432C1E] text-white">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[15px] font-extrabold text-[#2E1E14]">
                    Requirement Sent!
                  </h2>
                  <p className="mt-0.5 text-[11.5px] font-bold text-[#181411]">
                    {submittedReq.quantity} {submittedReq.unit} • {submittedReq.thickness} •{' '}
                    {submittedReq.woodType}
                  </p>
                  <p className="text-[11px] text-[#6C6056]">
                    {submittedReq.item} • {submittedReq.city}
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#432C1E]/15 pt-2.5">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="tap-scale flex items-center justify-center gap-1 rounded-xl bg-white py-2 text-[11px] font-bold text-[#181411]"
                >
                  <Plus className="h-3.5 w-3.5 text-[#432C1E]" /> Edit Specs
                </button>
                <button
                  type="button"
                  onClick={() => {
                    deleteRequirement(submittedReq.id);
                    navigate('/home');
                  }}
                  className="tap-scale flex items-center justify-center gap-1 rounded-xl bg-white py-2 text-[11px] font-bold text-[#181411]"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>

            {/* Segmented Toggle: Products vs Services */}
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-1">
              <button
                type="button"
                onClick={() => setMatchTab('products')}
                className={`tap-scale flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors ${
                  matchTab === 'products'
                    ? 'bg-white text-[#181411] shadow-xs ring-1 ring-[#E6DDD0]'
                    : 'text-[#6C6056]'
                }`}
              >
                <Package className="h-3.5 w-3.5" />
                Products ({matchResults.matchedProducts.length})
              </button>
              <button
                type="button"
                onClick={() => setMatchTab('services')}
                className={`tap-scale flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition-colors ${
                  matchTab === 'services'
                    ? 'bg-white text-[#432C1E] shadow-xs ring-1 ring-[#E6DDD0]'
                    : 'text-[#6C6056]'
                }`}
              >
                <Wrench className="h-3.5 w-3.5" />
                Services ({matchResults.matchedServices.length})
              </button>
            </div>

            {matchTab === 'products' ? (
              <div className="space-y-3">
                {matchResults.matchedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-[#E6DDD0] bg-white p-3.5 shadow-[0_2px_10px_-6px_rgba(24,24,27,0.1)]"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-[10px] font-bold text-[#432C1E]">
                        <Sparkles className="h-3 w-3" /> {p.matchPct}% Match
                      </span>
                      <span className="text-[10.5px] font-semibold text-[#6C6056]">
                        {p.thickness} • {p.city}
                      </span>
                    </div>

                    <Link to={`/product/${p.id}`} className="flex gap-3">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="h-20 w-20 shrink-0 rounded-xl object-cover bg-[#F4EFE6]"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-[#181411]">
                          {p.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] font-medium text-[#6C6056]">
                          {p.seller.name} • <Star className="inline h-3 w-3 fill-[#181411] text-[#181411]" /> {p.rating}
                        </p>
                        <p className="mt-1 text-[14px] font-extrabold text-[#181411]">
                          {formatINR(p.price)}
                          <span className="text-[10.5px] font-medium text-[#6C6056]"> / {p.unit}</span>
                        </p>
                      </div>
                    </Link>

                    <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#F4EFE6] px-3 py-2 text-[11px]">
                      <span className="text-[#6C6056]">
                        Est. for {submittedReq.quantity} {submittedReq.unit}
                      </span>
                      <span className="font-extrabold text-[#181411]">
                        {formatINR(p.estimatedTotal)}
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          startChat({
                            name: p.seller.name,
                            role: `${p.seller.type} • ${p.city}`,
                            context: `${submittedReq.quantity} ${submittedReq.unit} • ${submittedReq.thickness} ${p.name}`,
                            phone: p.seller.phone,
                            intro: `Hi, I need ${submittedReq.quantity} ${submittedReq.unit} of ${submittedReq.thickness} ${submittedReq.woodType} (${p.name}). Please confirm final rate.`,
                          })
                        }
                        className="tap-scale flex items-center justify-center gap-1 rounded-xl bg-[#181411] py-2 text-[11.5px] font-bold text-white"
                      >
                        <MessageSquare className="h-3.5 w-3.5" /> Get Best Price
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast(`Calling ${p.seller.name} (demo)`)}
                        className="tap-scale flex items-center justify-center gap-1 rounded-xl bg-[#432C1E] py-2 text-[11.5px] font-bold text-white"
                      >
                        <Phone className="h-3.5 w-3.5" /> Call Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {matchResults.matchedServices.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl border border-[#E6DDD0] bg-white p-3.5 shadow-[0_2px_10px_-6px_rgba(24,24,27,0.1)]"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-[10px] font-bold text-[#432C1E]">
                        <Sparkles className="h-3 w-3" /> {s.matchPct}% Match
                      </span>
                      <span className="text-[10.5px] font-semibold text-[#6C6056]">
                        {s.matchReasons[0]}
                      </span>
                    </div>
                    <Link to={`/service/${s.id}`} className="flex gap-3">
                      <img
                        src={s.image}
                        alt={s.name}
                        className="h-18 w-18 shrink-0 rounded-xl object-cover bg-[#F4EFE6]"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-[13.5px] font-bold leading-snug text-[#181411]">
                          {s.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-[#6C6056]">
                          {s.city} • {s.experience} • <Star className="inline h-3 w-3 fill-[#181411] text-[#181411]" /> {s.rating}
                        </p>
                        <p className="mt-1 text-[13px] font-extrabold text-[#181411]">
                          Starts {s.startingRate}
                        </p>
                      </div>
                    </Link>
                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          startChat({
                            name: s.name,
                            role: `${s.roleType} • ${s.city}`,
                            context: `${submittedReq.quantity} ${submittedReq.unit} ${submittedReq.thickness} ${submittedReq.item}`,
                            phone: s.phone,
                            intro: `Hi, looking for service help for ${submittedReq.quantity} ${submittedReq.unit} of ${submittedReq.thickness} ${submittedReq.item} in ${submittedReq.city}.`,
                          })
                        }
                        className="tap-scale flex items-center justify-center gap-1 rounded-xl border border-[#181411]/25 bg-[#F4EFE6] py-2 text-[11.5px] font-bold text-[#181411]"
                      >
                        <MessageSquare className="h-3.5 w-3.5" /> Send Enquiry
                      </button>
                      <button
                        type="button"
                        onClick={() => showToast(`Calling ${s.name} (demo)`)}
                        className="tap-scale flex items-center justify-center gap-1 rounded-xl bg-[#432C1E] py-2 text-[11.5px] font-bold text-white"
                      >
                        <Phone className="h-3.5 w-3.5" /> Call Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {step <= 5 && (
          <div className="mt-6 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              disabled={!canNext()}
              onClick={() => (step === 5 ? handleSubmit() : setStep(step + 1))}
              className={`tap-scale flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white transition-all ${
                canNext()
                  ? 'bg-[#181411]'
                  : 'bg-[#E6DDD0] text-[#6C6056] cursor-not-allowed'
              }`}
            >
              <span>{step === 5 ? 'Show Matching Products & Services' : 'Next'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </main>
    </AppShell>
  );
}
