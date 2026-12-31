import React, { useMemo, useState, useLayoutEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { MapPin, Star, BadgeCheck, Briefcase } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { SERVICE_CATEGORIES, CITIES } from '../data/mockData';

export function ServiceListPage() {
  const { categoryId } = useParams();
  const { providers, selectedCity } = useApp();
  const [cityFilter, setCityFilter] = useState(selectedCity || 'All Cities');
  const listRef = useRef(null);

  const category = SERVICE_CATEGORIES.find((c) => c.id === categoryId) || SERVICE_CATEGORIES[0];

  const filtered = useMemo(() => {
    let items = providers.filter((p) => p.verified && p.categoryId === category.id);
    if (cityFilter !== 'All Cities') {
      items = items.filter((p) => p.city === cityFilter || p.areas.includes(cityFilter));
    }
    return items;
  }, [providers, category.id, cityFilter]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.prov-row', {
        y: 12,
        opacity: 0,
        duration: 0.36,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, listRef);
    return () => ctx.revert();
  }, [cityFilter, categoryId]);

  return (
    <AppShell>
      <PageHeader
        title={category.name}
        subtitle={`${filtered.length} verified ${filtered.length === 1 ? 'provider' : 'providers'}`}
        backTo="/services"
      />

      <div className="border-b border-[#E6DDD0]/60 bg-white px-4 py-2.5">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {CITIES.map((city) => {
            const active = cityFilter === city;
            return (
              <button
                key={city}
                type="button"
                onClick={() => setCityFilter(city)}
                className={`tap-scale shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] font-semibold transition-colors ${
                  active
                    ? 'border-[#432C1E] bg-[#432C1E] text-white'
                    : 'border-[#E6DDD0] bg-[#F4EFE6] text-[#6C6056]'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>
      </div>

      <main ref={listRef} className="flex-1 space-y-3 px-4 py-4">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#181411] bg-[#F4EFE6] px-5 py-10 text-center">
            <MapPin className="mx-auto mb-2 h-8 w-8 text-[#432C1E]" />
            <h3 className="text-sm font-bold text-[#181411]">No providers listed in {cityFilter}</h3>
            <p className="mt-1 text-xs text-[#6C6056]">
              View all cities to connect with crews that travel nationwide.
            </p>
            <button
              type="button"
              onClick={() => setCityFilter('All Cities')}
              className="tap-scale mt-4 rounded-xl bg-[#432C1E] px-4 py-2 text-xs font-bold text-white"
            >
              Show All Cities
            </button>
          </div>
        ) : (
          filtered.map((p) => (
            <Link
              key={p.id}
              to={`/service/${p.id}`}
              className="prov-row tap-scale block rounded-2xl border border-[#E6DDD0] bg-white p-3.5 shadow-[0_2px_10px_-6px_rgba(31,26,23,0.1)]"
            >
              <div className="flex gap-3">
                <div className="h-[74px] w-[74px] shrink-0 overflow-hidden rounded-xl bg-[#F4EFE6]">
                  <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#432C1E]">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {p.city}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#181411]">
                      <Star className="h-3 w-3 fill-[#181411] text-[#181411]" />
                      {p.rating}
                    </span>
                  </div>
                  <h3 className="mt-0.5 text-[14.5px] font-bold leading-snug text-[#181411]">
                    {p.name}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#6C6056]">
                    <Briefcase className="h-3 w-3" /> {p.experience} • {p.projectsDone}
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#E6DDD0]/60 pt-2.5">
                <p className="text-xs font-medium text-[#6C6056]">
                  Starts from{' '}
                  <span className="text-[13.5px] font-extrabold text-[#181411]">
                    {p.startingRate}
                  </span>
                </p>
                <span className="rounded-xl bg-[#F4EFE6] px-3 py-1 text-[11px] font-bold text-[#432C1E]">
                  View Details
                </span>
              </div>
            </Link>
          ))
        )}
      </main>
    </AppShell>
  );
}
