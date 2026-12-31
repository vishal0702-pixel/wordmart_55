import React, { useMemo, useState, useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import {
  MapPin,
  Star,
  ShieldCheck,
  Phone,
  MessageCircle,
  MessageSquareText,
  SlidersHorizontal,
  Crosshair,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { ActionSheet } from '../components/ActionSheet';
import { useApp } from '../context/AppContext';
import { PRODUCT_CATEGORIES, CITIES, formatINR } from '../data/mockData';

export function ProductListPage() {
  const { categoryId } = useParams();
  const { products, selectedCity } = useApp();
  const [cityFilter, setCityFilter] = useState(selectedCity || 'All Cities');
  const [subFilter, setSubFilter] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [sheet, setSheet] = useState({ open: false, mode: 'price', subject: null });
  const listRef = useRef(null);

  const category = PRODUCT_CATEGORIES.find((c) => c.id === categoryId) || PRODUCT_CATEGORIES[0];
  const subChips = category.subTypes || ['All'];

  const filtered = useMemo(() => {
    let items = products.filter((p) => p.verified && p.categoryId === category.id);
    if (cityFilter !== 'All Cities') {
      items = items.filter((p) => p.city === cityFilter);
    }
    if (subFilter !== 'All') {
      items = items.filter(
        (p) => p.subType === subFilter || p.name.toLowerCase().includes(subFilter.toLowerCase())
      );
    }
    if (sortBy === 'low') items = [...items].sort((a, b) => a.price - b.price);
    else if (sortBy === 'high') items = [...items].sort((a, b) => b.price - a.price);
    else items = [...items].sort((a, b) => b.rating - a.rating);
    return items;
  }, [products, category.id, cityFilter, subFilter, sortBy]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.prod-row', {
        y: 12,
        opacity: 0,
        duration: 0.34,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, listRef);
    return () => ctx.revert();
  }, [cityFilter, subFilter, sortBy, categoryId]);

  const openAction = (item, mode) => {
    setSheet({
      open: true,
      mode,
      subject: {
        sellerName: item.seller.name,
        sellerRole: `${item.seller.type} • ${item.seller.city}`,
        title: item.name,
        unit: item.unit,
        phone: item.seller.phone,
      },
    });
  };

  return (
    <AppShell>
      <PageHeader
        title={category.name}
        subtitle={`${filtered.length} verified ${filtered.length === 1 ? 'listing' : 'listings'}`}
        backTo="/products"
        right={
          <button
            type="button"
            onClick={() => setSortBy((s) => (s === 'rating' ? 'low' : s === 'low' ? 'high' : 'rating'))}
            className="tap-scale flex items-center gap-1 rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-2.5 py-1.5 text-[11px] font-semibold text-[#181411]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#181411]" />
            {sortBy === 'rating' ? 'Top' : sortBy === 'low' ? 'Low ₹' : 'High ₹'}
          </button>
        }
      />

      {/* Near Me + City Filter Row */}
      <div className="border-b border-[#E6DDD0]/60 bg-white px-4 py-2 space-y-2">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setCityFilter(selectedCity === 'All Cities' ? 'Indore' : selectedCity)}
            className="tap-scale inline-flex shrink-0 items-center gap-1 rounded-full border border-[#432C1E]/30 bg-[#F4EFE6] px-3 py-1 text-[11px] font-bold text-[#432C1E]"
          >
            <Crosshair className="h-3 w-3" /> Near Me
          </button>
          {CITIES.map((city) => {
            const active = cityFilter === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setCityFilter(city)}
                className={`tap-scale shrink-0 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? 'border-[#181411] bg-[#181411] text-white'
                    : 'border-[#E6DDD0] bg-[#F4EFE6] text-[#6C6056]'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>

        {/* Sub-type filter chips (IndiaMART style) */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {subChips.map((chip) => {
            const active = subFilter === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setSubFilter(chip)}
                className={`tap-scale shrink-0 rounded-lg border px-2.5 py-1 text-[10.5px] font-bold transition-colors ${
                  active
                    ? 'border-[#432C1E] bg-[#F4EFE6] text-[#2E1E14]'
                    : 'border-[#E6DDD0]/80 bg-white text-[#6C6056]'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </div>

      <main ref={listRef} className="flex-1 space-y-3 bg-[#F4EFE6] px-3.5 py-3.5">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#181411] bg-[#F4EFE6] px-5 py-10 text-center">
            <MapPin className="mx-auto mb-2 h-8 w-8 text-[#181411]" />
            <h3 className="text-sm font-bold text-[#181411]">No listings match this filter</h3>
            <p className="mt-1 text-xs text-[#6C6056]">Try clearing city or sub-type filter.</p>
            <button
              type="button"
              onClick={() => {
                setCityFilter('All Cities');
                setSubFilter('All');
              }}
              className="tap-scale mt-4 rounded-xl bg-[#181411] px-4 py-2 text-xs font-bold text-white"
            >
              Show All Listings
            </button>
          </div>
        ) : (
          filtered.map((item) => (
            <article
              key={item.id}
              className="prod-row overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white shadow-[0_2px_10px_-6px_rgba(31,26,23,0.1)]"
            >
              <Link to={`/product/${item.id}`} className="block p-3">
                {/* Trust Badge */}
                {item.trustBadge && (
                  <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-2.5 py-0.5 text-[10px] font-bold text-[#181411] ring-1 ring-[#181411]/50">
                    <ShieldCheck className="h-3 w-3 text-[#432C1E]" /> WoodMart Trust
                  </span>
                )}

                <div className="flex gap-3">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F4EFE6]">
                    <img src={item.images[0]} alt={item.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-[14px] font-bold leading-snug text-[#181411]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[15px] font-extrabold text-[#181411]">
                      {formatINR(item.price)}
                      <span className="text-[11px] font-medium text-[#6C6056]"> / {item.unit}</span>
                    </p>
                    <div className="mt-1.5 space-y-1">
                      {(item.quickSpecs || []).map((qs) => (
                        <div
                          key={qs.label}
                          className="inline-flex mr-1.5 items-center rounded-md bg-[#F4EFE6] px-1.5 py-0.5 text-[10px] border border-[#E6DDD0]/70"
                        >
                          <span className="text-[#6C6056]">{qs.label}:&nbsp;</span>
                          <span className="font-bold text-[#181411]">{qs.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Seller Meta */}
                <div className="mt-2.5 flex items-center justify-between border-t border-[#E6DDD0]/60 pt-2 text-[11px]">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-[#181411] underline decoration-[#E6DDD0]">
                      {item.seller.name}
                    </p>
                    <p className="text-[10.5px] text-[#6C6056]">
                      {item.city} • {item.seller.years} yrs
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="inline-flex items-center gap-0.5 font-bold text-[#181411]">
                      <Star className="h-3 w-3 fill-[#181411] text-[#181411]" />
                      {item.rating} ({item.reviews})
                    </p>
                    <p className="text-[10px] font-semibold text-[#432C1E]">
                      {item.seller.responseRate}% Response
                    </p>
                  </div>
                </div>
              </Link>

              {/* Inline 3-Action Bar */}
              <div className="grid grid-cols-3 gap-1.5 border-t border-[#E6DDD0]/60 bg-[#F4EFE6] px-2.5 py-2">
                <button
                  type="button"
                  onClick={() => openAction(item, 'price')}
                  className="tap-scale flex items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-[#181411] px-1 py-2 text-[10.5px] font-bold text-white"
                >
                  <MessageSquareText className="h-3.5 w-3.5 shrink-0" /> Best Price
                </button>
                <button
                  type="button"
                  onClick={() => openAction(item, 'whatsapp')}
                  className="tap-scale flex items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-[#432C1E]/30 bg-white px-1 py-2 text-[10.5px] font-bold text-[#432C1E]"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" /> WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => openAction(item, 'call')}
                  className="tap-scale flex items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-[#432C1E] px-1 py-2 text-[10.5px] font-bold text-white"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" /> Call Now
                </button>
              </div>
            </article>
          ))
        )}
      </main>

      <ActionSheet
        open={sheet.open}
        mode={sheet.mode}
        subject={sheet.subject}
        onClose={() => setSheet((s) => ({ ...s, open: false }))}
      />
    </AppShell>
  );
}
