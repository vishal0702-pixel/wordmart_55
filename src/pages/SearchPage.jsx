import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Mic,
  Camera,
  ArrowLeft,
  ArrowUpLeft,
  X,
  Package,
  Wrench,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { PRODUCT_CATEGORIES, SERVICE_CATEGORIES, formatINR } from '../data/mockData';

const POPULAR_TERMS = [
  '18mm Plywood',
  'D3 Glue',
  'PU Polish',
  'Circular Saw',
  'Anti-Termite',
  'Burma Teak',
  'Carpenter',
  'Wood Router',
];

export function SearchPage() {
  const navigate = useNavigate();
  const { products, providers, recentSearches, addRecentSearch } = useApp();
  const [query, setQuery] = useState('');
  const [previewMode, setPreviewMode] = useState(null); // 'mic' | 'camera' | null

  const q = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!q) return { products: [], providers: [], categories: [] };
    return {
      products: products.filter(
        (p) =>
          p.verified &&
          (p.name.toLowerCase().includes(q) ||
            p.woodType.toLowerCase().includes(q) ||
            p.city.toLowerCase().includes(q) ||
            p.seller.name.toLowerCase().includes(q) ||
            (p.materialTags || []).some((t) => t.includes(q)))
      ),
      providers: providers.filter(
        (s) =>
          s.verified &&
          (s.name.toLowerCase().includes(q) ||
            s.city.toLowerCase().includes(q) ||
            (s.roleType || '').toLowerCase().includes(q) ||
            s.services.some((srv) => srv.toLowerCase().includes(q)))
      ),
      categories: [
        ...PRODUCT_CATEGORIES.filter((c) => c.name.toLowerCase().includes(q)).map((c) => ({
          ...c,
          to: `/products/${c.id}`,
          kind: 'Product Category',
        })),
        ...SERVICE_CATEGORIES.filter((c) => c.name.toLowerCase().includes(q)).map((c) => ({
          ...c,
          to: `/services/${c.id}`,
          kind: 'Service Category',
        })),
      ],
    };
  }, [q, products, providers]);

  const totalHits = matches.products.length + matches.providers.length + matches.categories.length;

  const chooseTerm = (term) => {
    setQuery(term);
    addRecentSearch(term);
  };

  return (
    <AppShell>
      {/* Top Search Header */}
      <header className="sticky top-0 z-20 border-b border-[#E6DDD0]/70 bg-white px-3.5 py-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] text-[#181411]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex flex-1 items-center gap-2 rounded-xl border border-[#181411]/30 bg-[#F4EFE6] px-3 py-2 focus-within:border-[#181411] focus-within:bg-white">
            <Search className="h-4 w-4 shrink-0 text-[#181411]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && query.trim()) addRecentSearch(query);
              }}
              placeholder="Search teak, ply, carpenter..."
              className="w-full bg-transparent text-[13px] font-medium text-[#181411] placeholder:text-[#6C6056]/80 outline-none"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} className="text-[#6C6056]">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setPreviewMode('camera')}
            aria-label="Photo search preview"
            className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#181411]"
          >
            <Camera className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setPreviewMode('mic')}
            aria-label="Voice search preview"
            className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#432C1E]"
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="flex-1 space-y-5 px-4 py-4">
        {!q ? (
          <>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <section>
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6C6056]">
                  Recent Searches
                </p>
                <div className="divide-y divide-[#E6DDD0]/60 rounded-2xl border border-[#E6DDD0] bg-white px-3">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => chooseTerm(term.split(' ')[0])}
                      className="tap-scale flex w-full items-center justify-between gap-2 py-3 text-left"
                    >
                      <span className="flex items-center gap-2.5 text-[13px] font-medium text-[#181411]">
                        <Clock className="h-4 w-4 text-[#181411]" />
                        {term}
                      </span>
                      <ArrowUpLeft className="h-4 w-4 text-[#6C6056]" />
                    </button>
                  ))}
                </div>
              </section>
            )}

            <section>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#6C6056]">
                Popular on Wood Mart
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => chooseTerm(term.split(' ')[0])}
                    className="tap-scale rounded-full border border-[#E6DDD0] bg-[#F4EFE6] px-3 py-1.5 text-xs font-semibold text-[#181411]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </section>
          </>
        ) : totalHits === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#181411] bg-[#F4EFE6] px-5 py-10 text-center">
            <Search className="mx-auto mb-2 h-8 w-8 text-[#181411]" />
            <h3 className="text-sm font-bold text-[#181411]">No results for “{query}”</h3>
            <p className="mt-1 text-xs text-[#6C6056]">
              Post your requirement and let suppliers send quotes.
            </p>
            <Link
              to="/post-requirement"
              className="tap-scale mt-4 inline-block rounded-xl bg-[#181411] px-4 py-2 text-xs font-bold text-white"
            >
              Post Requirement
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-[11px] font-semibold text-[#6C6056]">
              {totalHits} suggestions for “{query}”
            </p>

            {matches.categories.map((cat) => (
              <Link
                key={cat.id}
                to={cat.to}
                className="tap-scale flex items-center justify-between rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-2.5"
              >
                <div>
                  <p className="text-[10px] font-bold uppercase text-[#181411]">{cat.kind}</p>
                  <p className="text-xs font-bold text-[#181411]">{cat.name}</p>
                </div>
                <ChevronRight className="h-4 w-4 text-[#181411]" />
              </Link>
            ))}

            {matches.products.length > 0 && (
              <section className="space-y-2">
                <h3 className="flex items-center gap-1.5 text-xs font-bold text-[#181411]">
                  <Package className="h-3.5 w-3.5 text-[#181411]" /> Products
                </h3>
                {matches.products.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    onClick={() => addRecentSearch(p.name)}
                    className="tap-scale flex items-center gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-2.5"
                  >
                    <img src={p.images[0]} alt={p.name} className="h-12 w-12 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-[#181411]">{p.name}</p>
                      <p className="text-[11px] text-[#6C6056]">{p.city} • {p.woodType}</p>
                    </div>
                    <span className="shrink-0 text-xs font-extrabold text-[#181411]">
                      {formatINR(p.price)}
                    </span>
                  </Link>
                ))}
              </section>
            )}

            {matches.providers.length > 0 && (
              <section className="space-y-2">
                <h3 className="flex items-center gap-1.5 text-xs font-bold text-[#181411]">
                  <Wrench className="h-3.5 w-3.5 text-[#432C1E]" /> Carpenters & Services
                </h3>
                {matches.providers.map((s) => (
                  <Link
                    key={s.id}
                    to={`/service/${s.id}`}
                    onClick={() => addRecentSearch(s.name)}
                    className="tap-scale flex items-center gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-2.5"
                  >
                    <img src={s.image} alt={s.name} className="h-12 w-12 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-[#181411]">{s.name}</p>
                      <p className="text-[11px] text-[#6C6056]">{s.city} • {s.startingRate}</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#432C1E]" />
                  </Link>
                ))}
              </section>
            )}
          </div>
        )}
      </main>

      {/* Voice / Camera Preview Sheet (visual only) */}
      {previewMode && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[2px] sm:items-center sm:p-4"
          onClick={() => setPreviewMode(null)}
        >
          <div
            className="w-full max-w-[390px] sm:max-w-[360px] max-h-[85dvh] overflow-y-auto no-scrollbar rounded-t-3xl bg-white p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-center shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative mx-auto mb-4 flex h-20 w-20 items-center justify-center">
              <span
                className={`absolute inset-0 animate-ping rounded-full ${
                  previewMode === 'mic' ? 'bg-[#432C1E]/20' : 'bg-[#181411]/20'
                }`}
              />
              <div
                className={`relative flex h-16 w-16 items-center justify-center rounded-full text-white shadow-md ${
                  previewMode === 'mic' ? 'bg-[#432C1E]' : 'bg-[#181411]'
                }`}
              >
                {previewMode === 'mic' ? <Mic className="h-7 w-7" /> : <Camera className="h-7 w-7" />}
              </div>
            </div>
            <h3 className="text-base font-bold text-[#181411]">
              {previewMode === 'mic' ? 'यहाँ क्लिक करें और बोलें' : 'Photo Search Preview'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6C6056]">
              {previewMode === 'mic'
                ? 'Voice search (visual only in prototype). Tap a quick phrase:'
                : 'Scan wood grain or furniture photo (visual only). Try a sample search:'}
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['Teak', 'Plywood', 'Carpenter', 'Transport'].map((word) => (
                <button
                  key={word}
                  type="button"
                  onClick={() => {
                    chooseTerm(word);
                    setPreviewMode(null);
                  }}
                  className="tap-scale rounded-full border border-[#432C1E]/30 bg-[#F4EFE6] px-3.5 py-1.5 text-xs font-bold text-[#432C1E]"
                >
                  “{word}”
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPreviewMode(null)}
              className="tap-scale mt-5 w-full rounded-2xl border border-[#E6DDD0] py-2.5 text-xs font-bold text-[#181411]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
