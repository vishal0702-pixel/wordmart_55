import React, { useState, useLayoutEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import {
  Star,
  MapPin,
  BadgeCheck,
  Phone,
  MessageCircle,
  Bookmark,
  Truck,
  Building2,
  Clock,
  Tag,
  ShieldCheck,
  Shield,
  Languages,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { ActionSheet } from '../components/ActionSheet';
import { useApp } from '../context/AppContext';
import { formatINR } from '../data/mockData';

function MetricRing({ label, value }) {
  const radius = 22;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-14 w-14">
        <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
          <circle cx="28" cy="28" r={radius} fill="none" stroke="#E6DDD0" strokeWidth="5" />
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            stroke="#432C1E"
            strokeWidth="5"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold text-[#181411]">
          {value}%
        </span>
      </div>
      <span className="mt-1 text-[10.5px] font-semibold text-[#6C6056]">{label}</span>
    </div>
  );
}

export function ProductDetailPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { products, savedProductIds, toggleSaveProduct } = useApp();
  const [imgIdx, setImgIdx] = useState(0);
  const [showHindi, setShowHindi] = useState(false);
  const [sheet, setSheet] = useState({ open: false, mode: 'price' });
  const contentRef = useRef(null);

  const product = products.find((p) => p.id === productId);
  const moreFromSeller = product
    ? products.filter((p) => p.id !== product.id && p.categoryId === product.categoryId).slice(0, 3)
    : [];

  useLayoutEffect(() => {
    setImgIdx(0);
    setShowHindi(false);
    const ctx = gsap.context(() => {
      gsap.from('.det-fade', {
        y: 12,
        opacity: 0,
        duration: 0.38,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, contentRef);
    return () => ctx.revert();
  }, [productId]);

  if (!product) {
    return (
      <AppShell>
        <PageHeader title="Product" backTo="/products" />
        <div className="p-6 text-center">
          <p className="text-sm font-semibold text-[#181411]">Product not found.</p>
          <button
            type="button"
            onClick={() => navigate('/products')}
            className="mt-4 rounded-xl bg-[#181411] px-4 py-2 text-xs font-bold text-white"
          >
            Browse Products
          </button>
        </div>
      </AppShell>
    );
  }

  const saved = savedProductIds.includes(product.id);
  const subject = {
    sellerName: product.seller.name,
    sellerRole: `${product.seller.type} • ${product.seller.city}`,
    title: product.name,
    unit: product.unit,
    phone: product.seller.phone,
  };

  const starBars = [
    { star: 5, pct: 74 },
    { star: 4, pct: 18 },
    { star: 3, pct: 5 },
    { star: 2, pct: 2 },
    { star: 1, pct: 1 },
  ];

  return (
    <AppShell hideNav>
      <PageHeader
        title="Product Details"
        subtitle={`by ${product.seller.name}`}
        right={
          <button
            type="button"
            onClick={() => toggleSaveProduct(product.id)}
            aria-label="Save product"
            className={`tap-scale flex h-9 w-9 items-center justify-center rounded-xl border ${
              saved
                ? 'border-[#181411] bg-[#F4EFE6] text-[#181411]'
                : 'border-[#E6DDD0] bg-[#F4EFE6] text-[#6C6056]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${saved ? 'fill-[#181411]' : ''}`} />
          </button>
        }
      />

      <main ref={contentRef} className="flex-1 bg-[#F4EFE6] pb-24">
        {/* Main Photo + Counter */}
        <div className="bg-white">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
            <img
              src={product.images[imgIdx] || product.images[0]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {product.trustBadge && (
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10.5px] font-bold text-[#181411] shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-[#432C1E]" /> WoodMart Trust
              </span>
            )}
            <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[10.5px] font-bold text-white">
              {imgIdx + 1}/{product.images.length}
            </span>
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex gap-2 px-4 py-2.5 border-b border-[#E6DDD0]/60">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setImgIdx(i)}
                  className={`tap-scale h-14 w-14 overflow-hidden rounded-xl border-2 transition-colors ${
                    i === imgIdx ? 'border-[#181411]' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3 px-4 pt-3.5">
          {/* Price, Title & Trust Badges */}
          <section className="det-fade rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <h1 className="text-[18px] font-extrabold leading-snug text-[#181411]">
              {showHindi && product.nameHi ? product.nameHi : product.name}
            </h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#6C6056]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#181411]" /> {product.city}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 font-bold text-[#181411]">
                <Star className="h-3.5 w-3.5 fill-[#181411] text-[#181411]" /> {product.rating} ({product.reviews})
              </span>
            </div>

            <div className="mt-3 flex items-baseline justify-between rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] px-4 py-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6C6056]">
                  Wholesale Price
                </p>
                <p className="text-2xl font-extrabold text-[#181411]">
                  {formatINR(product.price)}
                  <span className="text-xs font-semibold text-[#6C6056]"> / {product.unit}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-medium text-[#6C6056]">Min. Order</p>
                <p className="text-sm font-bold text-[#181411]">{product.moq}</p>
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {product.gstVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-2.5 py-1 text-[10.5px] font-bold text-[#432C1E]">
                  <BadgeCheck className="h-3.5 w-3.5" /> GST Verified
                </span>
              )}
              {product.paymentProtected && (
                <Link
                  to="/payment-safety"
                  className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-2.5 py-1 text-[10.5px] font-bold text-[#181411]"
                >
                  <Shield className="h-3.5 w-3.5" /> Payment Safety
                </Link>
              )}
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4EFE6] px-2.5 py-1 text-[10.5px] font-semibold text-[#6C6056] border border-[#E6DDD0]/70">
                <Truck className="h-3.5 w-3.5 text-[#432C1E]" /> {product.delivery}
              </span>
            </div>
          </section>

          {/* Specifications + Hindi View Toggle */}
          <section className="det-fade rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <h2 className="text-[14px] font-bold text-[#181411]">Product Specifications</h2>
              <button
                type="button"
                onClick={() => setShowHindi(!showHindi)}
                className="tap-scale inline-flex items-center gap-1 rounded-lg bg-[#F4EFE6] px-2 py-1 text-[10.5px] font-bold text-[#181411]"
              >
                <Languages className="h-3.5 w-3.5" />
                {showHindi ? 'English' : 'हिन्दी'}
              </button>
            </div>
            <div className="divide-y divide-[#E6DDD0]/60">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-3 py-2 text-xs">
                  <span className="font-medium text-[#6C6056]">{k}</span>
                  <span className="text-right font-semibold text-[#181411]">{v}</span>
                </div>
              ))}
            </div>
            {product.description && (
              <p className="mt-3 rounded-xl bg-[#F4EFE6] p-3 text-xs leading-relaxed text-[#6C6056]">
                {product.description}
              </p>
            )}
          </section>

          {/* Seller Card */}
          <section className="det-fade rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F4EFE6] text-[#181411]">
                <Building2 className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-[14px] font-bold text-[#181411]">{product.seller.name}</h3>
                <p className="text-[11.5px] font-semibold text-[#432C1E]">{product.seller.type}</p>
                <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#6C6056]">
                  <span>{product.seller.city}, {product.seller.state}</span>
                  <span>• {product.seller.years} yrs</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {product.seller.responseRate}% response
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* More Products From Category */}
          {moreFromSeller.length > 0 && (
            <section className="det-fade">
              <h2 className="mb-2 text-[13.5px] font-bold text-[#181411]">
                Similar Timber & Products
              </h2>
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {moreFromSeller.map((m) => (
                  <Link
                    key={m.id}
                    to={`/product/${m.id}`}
                    className="tap-scale w-[148px] shrink-0 overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white"
                  >
                    <img src={m.images[0]} alt={m.name} className="h-24 w-full object-cover" />
                    <div className="p-2">
                      <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#181411]">
                        {m.name}
                      </p>
                      <p className="mt-1 text-xs font-extrabold text-[#181411]">
                        {formatINR(m.price)}/{m.unit}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Ratings, Breakdown Bars & User Satisfaction Rings */}
          <section className="det-fade rounded-2xl border border-[#E6DDD0] bg-white p-4 space-y-4">
            <h2 className="text-[14px] font-bold text-[#181411]">Ratings & Reviews</h2>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-3xl font-extrabold text-[#181411]">{product.rating}</p>
                <div className="mt-0.5 flex justify-center">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i <= Math.round(product.rating)
                          ? 'fill-[#181411] text-[#181411]'
                          : 'text-[#E6DDD0]'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-0.5 text-[10.5px] text-[#6C6056]">{product.reviews} reviews</p>
              </div>
              <div className="flex-1 space-y-1">
                {starBars.map((b) => (
                  <div key={b.star} className="flex items-center gap-2 text-[10.5px]">
                    <span className="w-3 font-bold text-[#6C6056]">{b.star}</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F4EFE6]">
                      <div
                        className="h-full rounded-full bg-[#432C1E]"
                        style={{ width: `${b.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-around border-t border-[#E6DDD0]/60 pt-3">
              <MetricRing label="Response" value={product.seller.responseRate || 95} />
              <MetricRing label="Quality" value={product.seller.qualityScore || 94} />
              <MetricRing label="Delivery" value={product.seller.deliveryScore || 92} />
            </div>

            {product.reviewList && product.reviewList.length > 0 && (
              <div className="space-y-2.5 border-t border-[#E6DDD0]/60 pt-3">
                {product.reviewList.map((rv, idx) => (
                  <div key={idx} className="rounded-xl bg-[#F4EFE6] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#181411]">{rv.author}</span>
                      <span className="text-[10px] text-[#6C6056]">{rv.time}</span>
                    </div>
                    <div className="mt-0.5 flex">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i <= rv.rating ? 'fill-[#181411] text-[#181411]' : 'text-[#E6DDD0]'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-[#6C6056]">{rv.text}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Sticky Action Bar */}
      <div className="sticky bottom-0 z-30 border-t border-[#E6DDD0] bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md">
        <div className="grid grid-cols-12 gap-2">
          <button
            type="button"
            onClick={() => setSheet({ open: true, mode: 'call' })}
            className="tap-scale col-span-3 flex flex-col items-center justify-center gap-0.5 rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] py-2 text-[#181411]"
          >
            <Phone className="h-4 w-4 text-[#181411]" />
            <span className="text-[10.5px] font-bold">Call Now</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet({ open: true, mode: 'whatsapp' })}
            className="tap-scale col-span-3 flex flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#432C1E] py-2 text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="text-[10.5px] font-bold">WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => setSheet({ open: true, mode: 'price' })}
            className="tap-scale col-span-6 flex items-center justify-center gap-1.5 rounded-2xl bg-[#181411] py-2 text-[13px] font-bold text-white shadow-sm"
          >
            <Tag className="h-4 w-4" />
            Get Best Price
          </button>
        </div>
      </div>

      <ActionSheet
        open={sheet.open}
        mode={sheet.mode}
        subject={subject}
        onClose={() => setSheet((s) => ({ ...s, open: false }))}
      />
    </AppShell>
  );
}
