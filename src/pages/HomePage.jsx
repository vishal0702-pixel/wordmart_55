import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  Menu,
  MapPin,
  Search,
  Mic,
  Package,
  Wrench,
  ShoppingBag,
  Store,
  ChevronRight,
  Star,
  ShieldCheck,
  ArrowRight,
  SlidersHorizontal,
  FlaskConical,
  Hammer,
  Layers,
  Armchair,
  Recycle,
  Trees,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { PRODUCT_CATEGORIES, SERVICE_CATEGORIES, formatINR } from '../data/mockData';

const CAT_ICONS = {
  'sawn-wood': Trees,
  'plywood-boards': Layers,
  furniture: Armchair,
  'tools-machinery': Hammer,
  'adhesives-chemicals': FlaskConical,
  'wood-waste': Recycle,
};

export function HomePage() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const {
    selectedCity,
    setCityPickerOpen,
    setDrawerOpen,
    buyerProfile,
    setActiveMode,
    products,
    showToast,
  } = useApp();

  const [homeRating, setHomeRating] = useState(0);
  // Only verified sellers appear publicly
  const trending = products.filter((p) => p.verified && p.trending).slice(0, 6);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.home-stagger', {
        y: 12,
        opacity: 0,
        duration: 0.4,
        stagger: 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  // 4 clean, uncluttered icon sections right below Search
  const coreSections = [
    { label: 'Products', sub: 'Wood, tools & chem', to: '/products', icon: Package },
    { label: 'Services', sub: 'Carpenters & freight', to: '/services', icon: Wrench },
    { label: 'Buyer', sub: 'Quotes & saved', to: '/buyer', icon: ShoppingBag },
    {
      label: 'Seller',
      sub: 'Explore dashboard',
      to: '/seller',
      icon: Store,
      onClick: () => setActiveMode('seller'),
    },
  ];

  return (
    <AppShell>
      <div ref={pageRef} className="flex-1 bg-[#FCFBF8] pb-6">
        {/* Luxury Ivory Header */}
        <header className="sticky top-0 z-20 border-b border-[#E6DDD0] bg-[#FCFBF8]/95 px-4 pb-3 pt-3 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open profile menu"
                className="tap-scale flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E6DDD0] bg-white text-[#181411]"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="flex min-w-0 items-center gap-2">
                <img
                  src="/images/woodmart-emblem.png"
                  alt="Wood Mart"
                  className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-[#E6DDD0]"
                />
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-extrabold leading-none tracking-[0.04em] text-[#181411]">
                    WOOD MART
                  </p>
                  <p className="mt-0.5 truncate text-[10.5px] font-medium text-[#6C6056]">
                    Hi {buyerProfile.name.split(' ')[0]}
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCityPickerOpen(true)}
              className="tap-scale inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E6DDD0] bg-white px-2.5 py-1.5 text-[11px] font-bold text-[#432C1E]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#9C7851]" />
              <span className="max-w-[66px] truncate">
                {selectedCity === 'All Cities' ? 'India' : selectedCity}
              </span>
            </button>
          </div>

          {/* Search Bar */}
          <button
            type="button"
            onClick={() => navigate('/search')}
            className="tap-scale mt-3 flex h-11 w-full items-center gap-2.5 rounded-2xl border border-[#DDD2C2] bg-white px-3.5 text-left shadow-[0_2px_10px_-8px_rgba(24,20,17,0.2)]"
          >
            <Search className="h-4 w-4 shrink-0 text-[#5B3E2B]" />
            <span className="flex-1 truncate text-[12.5px] font-medium text-[#6C6056]">
              Search timber, tools, adhesive or service...
            </span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#432C1E]">
              <Mic className="h-3.5 w-3.5" />
            </span>
          </button>
        </header>

        <main className="space-y-5 px-4 pt-3.5">
          {/* 1. WOOD SERVICES STRIP RIGHT BELOW SEARCH BAR */}
          <section className="home-stagger space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-bold text-[#181411]">Wood Services</h2>
              <Link to="/services" className="text-[11px] font-bold text-[#5B3E2B]">
                View All ›
              </Link>
            </div>
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {SERVICE_CATEGORIES.map((srv) => (
                <Link
                  key={srv.id}
                  to={`/services/${srv.id}`}
                  className="tap-scale shrink-0 rounded-full border border-[#DDD2C2] bg-white px-3.5 py-2 text-[11.5px] font-semibold text-[#432C1E] shadow-[0_2px_8px_-6px_rgba(24,20,17,0.18)]"
                >
                  {srv.shortName}
                </Link>
              ))}
            </div>
          </section>

          {/* 2. 4 CLEAN ICON-LED SECTIONS */}
          <section className="home-stagger grid grid-cols-2 gap-2.5">
            {coreSections.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.label}
                  to={sec.to}
                  onClick={sec.onClick}
                  className="tap-scale lux-card flex items-center gap-2.5 rounded-2xl p-3 hover:border-[#9C7851]/50"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#432C1E]">
                    <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-bold leading-tight text-[#181411]">
                      {sec.label}
                    </p>
                    <p className="mt-0.5 truncate text-[10px] font-medium text-[#6C6056]">
                      {sec.sub}
                    </p>
                  </div>
                </Link>
              );
            })}
          </section>

          {/* 2. Luxury Obsidian Feature Card — Smart Post Requirement */}
          <section className="home-stagger">
            <Link
              to="/post-requirement"
              className="tap-scale block rounded-3xl bg-gradient-to-br from-[#181411] via-[#26201B] to-[#432C1E] p-4 text-[#FCFBF8] shadow-[0_14px_30px_-14px_rgba(24,20,17,0.55)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#DEC4A3]">
                    <SlidersHorizontal className="h-3 w-3" /> Smart Match
                  </span>
                  <h2 className="mt-2 text-[16px] font-extrabold leading-snug">
                    Post Your Exact Requirement
                  </h2>
                  <p className="mt-0.5 text-[11.5px] text-[#E6DDD0]/85">
                    Specify qty, mm &amp; material — see matching goods, tools &amp; services instantly.
                  </p>
                </div>
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4EFE6] text-[#181411]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {['18mm Ply', 'D3 Glue', 'PU Polish', 'Power Tools'].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-white/15 bg-white/8 px-2.5 py-1 text-[10px] font-semibold text-[#F4EFE6]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </Link>
          </section>

          {/* 3. Subtle Verified Trust Strip */}
          <section className="home-stagger flex items-center justify-between rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6]/70 px-3.5 py-2.5">
            <span className="flex items-center gap-2 text-[11.5px] font-semibold text-[#432C1E]">
              <ShieldCheck className="h-4 w-4 text-[#9C7851]" />
              Verified suppliers &amp; craftsmen only
            </span>
            <Link to="/verification" className="text-[11px] font-bold text-[#181411]">
              Details ›
            </Link>
          </section>

          {/* 4. Complete Product Categories (Now incl. Tools & Adhesives/Chemicals) */}
          <section className="home-stagger space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-[#181411]">Shop by Category</h2>
              <Link to="/all-categories" className="text-[11.5px] font-bold text-[#5B3E2B]">
                All ›
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {PRODUCT_CATEGORIES.map((cat) => {
                const Icon = CAT_ICONS[cat.id] || Package;
                return (
                  <Link
                    key={cat.id}
                    to={`/products/${cat.id}`}
                    className="tap-scale lux-card flex items-center gap-2.5 rounded-2xl px-3 py-3 text-left hover:border-[#9C7851]/50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#5B3E2B]">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-bold leading-tight text-[#181411]">
                        {cat.shortName}
                      </p>
                      <p className="mt-0.5 text-[9.5px] font-semibold text-[#9C7851]">
                        {cat.count}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* 5. Essentials Spotlight: Tools & Adhesives / Chemicals */}
          <section className="home-stagger grid grid-cols-2 gap-2.5">
            <Link
              to="/products/adhesives-chemicals"
              className="tap-scale rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-3.5"
            >
              <FlaskConical className="h-5 w-5 text-[#5B3E2B]" />
              <p className="mt-2 text-[13px] font-bold leading-snug text-[#181411]">
                Adhesives &amp; Polish
              </p>
              <p className="mt-0.5 text-[10.5px] text-[#6C6056]">
                D3 glue, 2K PU, anti-termite oil
              </p>
            </Link>
            <Link
              to="/products/tools-machinery"
              className="tap-scale rounded-2xl border border-[#E6DDD0] bg-white p-3.5"
            >
              <Hammer className="h-5 w-5 text-[#432C1E]" />
              <p className="mt-2 text-[13px] font-bold leading-snug text-[#181411]">
                Tools &amp; Blades
              </p>
              <p className="mt-0.5 text-[10.5px] text-[#6C6056]">
                Saws, routers, TCT blades
              </p>
            </Link>
          </section>

          {/* 6. Trending Verified Products (Editorial Photo Grid) */}
          <section className="home-stagger">
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-[#181411]">Trending &amp; Featured</h2>
              <Link to="/products/sawn-wood" className="text-[11.5px] font-bold text-[#5B3E2B]">
                Explore ›
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {trending.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.id}`}
                  className="tap-scale lux-card flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                    <img
                      src={item.images[0]}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-[#181411]/75 px-2 py-0.5 text-[9.5px] font-semibold text-[#F4EFE6] backdrop-blur-xs">
                      {item.city}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-2.5">
                    <p className="inline-flex items-center gap-1 text-[9.5px] font-semibold text-[#9C7851]">
                      <ShieldCheck className="h-3 w-3" /> Verified
                    </p>
                    <h3 className="mt-0.5 line-clamp-2 min-h-[30px] text-[12px] font-bold leading-snug text-[#181411]">
                      {item.name}
                    </h3>
                    <p className="mt-auto pt-1.5 text-[13px] font-extrabold text-[#432C1E]">
                      {formatINR(item.price)}
                      <span className="text-[10px] font-medium text-[#6C6056]"> / {item.unit}</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 8. Subtle Rating Card */}
          <section className="home-stagger rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6]/60 px-4 py-3.5 text-center">
            <p className="text-[12.5px] font-bold text-[#181411]">Enjoying Wood Mart?</p>
            <div className="mt-2 flex justify-center gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => {
                    setHomeRating(n);
                    showToast(`Thanks for rating ${n}/5!`);
                  }}
                  className="tap-scale p-0.5"
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      n <= homeRating ? 'fill-[#9C7851] text-[#9C7851]' : 'text-[#9C7851]/35'
                    }`}
                  />
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    </AppShell>
  );
}
