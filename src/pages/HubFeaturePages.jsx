import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ShieldCheck,
  Shield,
  Truck,
  Globe,
  CheckCircle2,
  ChevronRight,
  Star,
  Phone,
  MessageCircle,
  Bell,
  Languages,
  Fingerprint,
  FileText,
  Lock,
  Scale,
  Info,
  HelpCircle,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import {
  FEED_POSTS,
  PRODUCT_CATEGORIES,
  SERVICE_CATEGORIES,
  CITIES,
  formatINR,
} from '../data/mockData';

/* 1. MY FEED */
export function MyFeedPage() {
  const { sellerProfile } = useApp();
  return (
    <AppShell>
      <PageHeader
        title="My Feed"
        subtitle={sellerProfile.canSellServices ? 'Leads, jobs & wood trends' : 'Live timber rates & updates'}
        backTo="/home"
      />
      <main className="space-y-3 px-4 py-4">
        {FEED_POSTS.map((post) => (
          <div key={post.id} className="rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                  post.tone === 'maroon'
                    ? 'bg-[#F4EFE6] text-[#181411]'
                    : 'bg-[#F4EFE6] text-[#432C1E]'
                }`}
              >
                {post.tag}
              </span>
              <span className="text-[10.5px] font-medium text-[#6C6056]">{post.location}</span>
            </div>
            <h3 className="mt-2 text-[14.5px] font-bold leading-snug text-[#181411]">{post.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6C6056]">{post.detail}</p>
            <Link
              to={post.actionTo}
              className="tap-scale mt-3 inline-flex items-center gap-1 rounded-xl bg-[#F4EFE6] px-3 py-2 text-xs font-bold text-[#181411]"
            >
              {post.actionLabel} <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </main>
    </AppShell>
  );
}

/* 2. ALL CATEGORIES */
export function AllCategoriesPage() {
  return (
    <AppShell>
      <PageHeader title="All Categories" subtitle="Products & wood industry services" backTo="/home" />
      <main className="space-y-5 px-4 py-4">
        <section>
          <h2 className="mb-2.5 text-[14px] font-bold text-[#181411]">Products</h2>
          <div className="space-y-3">
            {PRODUCT_CATEGORIES.map((cat) => (
              <div key={cat.id} className="overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white">
                <Link
                  to={`/products/${cat.id}`}
                  className="flex items-center justify-between bg-[#F4EFE6] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <img src={cat.image} alt={cat.name} className="h-10 w-10 rounded-lg object-cover" />
                    <div>
                      <h3 className="text-[13.5px] font-bold text-[#181411]">{cat.name}</h3>
                      <p className="text-[10.5px] text-[#432C1E] font-semibold">{cat.count}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-[#181411]" />
                </Link>
                <div className="divide-y divide-[#E6DDD0]/50 px-4">
                  {cat.subLinks.map((sub) => (
                    <Link
                      key={sub}
                      to={`/products/${cat.id}`}
                      className="flex items-center justify-between py-2.5 text-xs font-medium text-[#181411]"
                    >
                      <span>{sub}</span>
                      <ChevronRight className="h-3.5 w-3.5 text-[#181411]" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2.5 text-[14px] font-bold text-[#432C1E]">Services & Contractors</h2>
          <div className="grid grid-cols-2 gap-3">
            {SERVICE_CATEGORIES.map((srv) => (
              <Link
                key={srv.id}
                to={`/services/${srv.id}`}
                className="tap-scale overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white"
              >
                <img src={srv.image} alt={srv.name} className="h-24 w-full object-cover" />
                <div className="p-2.5">
                  <p className="text-[12px] font-bold leading-snug text-[#181411]">{srv.shortName}</p>
                  <p className="text-[10px] font-medium text-[#6C6056]">{srv.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  );
}

/* 3. SELLER VERIFICATION (WoodMart Trust) */
export function SellerVerificationPage() {
  const { sellerProfile, setSellerProfile, showToast } = useApp();
  const [gstNo, setGstNo] = useState('23AABCK4512R1Z5');

  return (
    <AppShell>
      <PageHeader title="Seller Verification" subtitle="Get your WoodMart Trust badge" backTo="/home" />
      <main className="space-y-4 px-4 py-4">
        <div className="rounded-2xl border border-[#432C1E]/20 bg-[#F4EFE6] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#432C1E] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-[15px] font-bold text-[#2E1E14]">WoodMart Trust Badge</h2>
              <p className="text-[11.5px] text-[#181411]/80">
                Verified sellers & carpenters get 3× more buyer calls.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 rounded-2xl border border-[#E6DDD0] bg-white p-4">
          <h3 className="text-xs font-bold text-[#181411]">GST / Business KYC Check</h3>
          <input
            type="text"
            value={gstNo}
            onChange={(e) => setGstNo(e.target.value)}
            placeholder="GSTIN or Aadhaar (for individual carpenters)"
            className="w-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-2.5 text-sm font-semibold text-[#181411] outline-none focus:border-[#181411]"
          />
          <p className="text-[11px] text-[#6C6056]">
            No GST? Individual carpenters & farmers can verify using mobile + ID proof.
          </p>
          <button
            type="button"
            onClick={() => {
              setSellerProfile({ ...sellerProfile, gstVerified: true, kycSubmitted: true });
              showToast('Verification submitted! Demo Trust badge activated.');
            }}
            className="tap-scale w-full rounded-2xl bg-[#181411] py-3 text-xs font-bold text-white"
          >
            {sellerProfile.kycSubmitted ? 'Verification Active ✓' : 'Submit for Verification'}
          </button>
        </div>

        <div className="rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-4 space-y-2">
          <h3 className="text-xs font-bold text-[#181411]">Verification Benefits</h3>
          {[
            'WoodMart Trust seal shown on all listings',
            'Higher ranking in buyer search results',
            'Instant eligibility for bulk builder tenders',
          ].map((b) => (
            <p key={b} className="flex items-center gap-2 text-xs text-[#181411]">
              <CheckCircle2 className="h-4 w-4 text-[#432C1E] shrink-0" /> {b}
            </p>
          ))}
        </div>
      </main>
    </AppShell>
  );
}

/* 4. PAYMENT SAFETY */
export function PaymentSafetyPage() {
  return (
    <AppShell>
      <PageHeader title="Payment Safety" subtitle="Trade safely on Wood Mart" backTo="/home" />
      <main className="space-y-4 px-4 py-4">
        <div className="rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-5 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#181411] text-white">
            <Shield className="h-7 w-7" />
          </div>
          <h2 className="text-[17px] font-extrabold text-[#181411]">Safe Wood Trade Tips</h2>
          <p className="mt-1 text-xs text-[#6C6056]">
            Simple protections for buyers, mills, and independent carpenters.
          </p>
        </div>

        {[
          {
            title: 'Verify GST & Trust Badge',
            desc: 'Prefer suppliers showing verified business age, real reviews, and high response rate.',
          },
          {
            title: 'Use Written Quotes on Chat',
            desc: 'Always confirm wood grade, moisture %, CFT/sheet count, and delivery timeline in Wood Mart Messages.',
          },
          {
            title: 'Inspect Load Before Final Balance',
            desc: 'Check stack photos, thickness, and moisture reading before paying final unloading balance.',
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <h3 className="text-[13.5px] font-bold text-[#181411]">{item.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#6C6056]">{item.desc}</p>
          </div>
        ))}

        <Link
          to="/info/payment-terms"
          className="tap-scale block rounded-2xl border border-[#181411]/25 bg-[#F4EFE6] py-3 text-center text-xs font-bold text-[#181411]"
        >
          Read Full Payment Safety Terms
        </Link>
      </main>
    </AppShell>
  );
}

/* 5. SHIP WITH WOOD MART */
export function ShipWoodPage() {
  const { showToast } = useApp();
  const [fromCity, setFromCity] = useState('Nagpur');
  const [toCity, setToCity] = useState('Indore');
  const [weight, setWeight] = useState('8');

  const estCost = Math.max(4500, Number(weight || 1) * 2150);

  return (
    <AppShell>
      <PageHeader title="Ship with Wood Mart" subtitle="Flatbed & timber freight booking" backTo="/home" />
      <main className="space-y-4 px-4 py-4">
        <div className="overflow-hidden rounded-2xl border border-[#E6DDD0] bg-white">
          <img src="/images/transport.jpg" alt="Timber transport truck" className="h-36 w-full object-cover" />
          <div className="p-4 space-y-3">
            <h2 className="text-[15px] font-bold text-[#181411]">Instant Timber Freight Estimate</h2>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#6C6056]">Pickup City</label>
                <select
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3 py-2.5 text-xs font-bold"
                >
                  {CITIES.filter((c) => c !== 'All Cities').map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-semibold text-[#6C6056]">Drop City</label>
                <select
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3 py-2.5 text-xs font-bold"
                >
                  {CITIES.filter((c) => c !== 'All Cities').map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-[#6C6056]">Load Weight (Tons)</label>
              <input
                type="number"
                min="1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] px-3.5 py-2.5 text-sm font-bold outline-none"
              />
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-[#F4EFE6] px-4 py-3 border border-[#E6DDD0]">
              <span className="text-xs font-semibold text-[#6C6056]">Estimated Freight</span>
              <span className="text-lg font-extrabold text-[#181411]">{formatINR(estCost)}</span>
            </div>

            <button
              type="button"
              onClick={() => showToast(`Truck enquiry posted: ${fromCity} → ${toCity}`)}
              className="tap-scale flex w-full items-center justify-center gap-2 rounded-2xl bg-[#432C1E] py-3 text-xs font-bold text-white"
            >
              <Truck className="h-4 w-4" /> Request Flatbed Truck
            </button>
          </div>
        </div>
      </main>
    </AppShell>
  );
}

/* 6. VERIFIED EXPORTERS */
export function VerifiedExportersPage() {
  const { products } = useApp();
  const exporters = products.filter((p) => p.exportReady);
  return (
    <AppShell>
      <PageHeader title="Verified Exporters" subtitle="Export-grade timber & furniture mills" backTo="/home" />
      <main className="space-y-3 px-4 py-4">
        <div className="flex items-center gap-2.5 rounded-2xl bg-[#F4EFE6] border border-[#E6DDD0] p-3.5">
          <Globe className="h-5 w-5 text-[#181411] shrink-0" />
          <p className="text-xs font-medium text-[#181411]">
            ISPM-15 heat-treated, export-crated Indian timber & solid teak craft suppliers.
          </p>
        </div>
        {exporters.map((item) => (
          <Link
            key={item.id}
            to={`/product/${item.id}`}
            className="tap-scale flex gap-3 rounded-2xl border border-[#E6DDD0] bg-white p-3"
          >
            <img src={item.images[0]} alt={item.name} className="h-20 w-20 rounded-xl object-cover" />
            <div className="min-w-0 flex-1">
              <span className="rounded-full bg-[#F4EFE6] px-2 py-0.5 text-[10px] font-bold text-[#432C1E]">
                Export Ready
              </span>
              <h3 className="mt-1 truncate text-[13.5px] font-bold text-[#181411]">{item.seller.name}</h3>
              <p className="truncate text-[11px] text-[#6C6056]">{item.name}</p>
              <p className="mt-1 text-xs font-extrabold text-[#181411]">
                {formatINR(item.price)} / {item.unit}
              </p>
            </div>
          </Link>
        ))}
      </main>
    </AppShell>
  );
}

/* 7. SETTINGS */
export function SettingsPage() {
  const { preferences, setPreferences, showToast } = useApp();
  return (
    <AppShell>
      <PageHeader title="Settings" subtitle="App preferences & security" backTo="/home" />
      <main className="space-y-3 px-4 py-4">
        <div className="flex items-center justify-between rounded-2xl border border-[#E6DDD0] bg-white p-4">
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-[#181411]" />
            <div>
              <p className="text-xs font-bold text-[#181411]">Lead & Quote Alerts</p>
              <p className="text-[11px] text-[#6C6056]">Notify on new buyer calls or replies</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !preferences.notifications;
              setPreferences({ ...preferences, notifications: next });
              showToast(`Alerts ${next ? 'turned on' : 'muted'}`);
            }}
            className={`relative h-6 w-11 rounded-full ${preferences.notifications ? 'bg-[#432C1E]' : 'bg-[#E6DDD0]'}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${preferences.notifications ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-[#E6DDD0] bg-white p-4">
          <div className="flex items-center gap-3">
            <Fingerprint className="h-5 w-5 text-[#432C1E]" />
            <div>
              <p className="text-xs font-bold text-[#181411]">Biometric Login</p>
              <p className="text-[11px] text-[#6C6056]">Quick fingerprint / face unlock</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              const next = !preferences.biometricLogin;
              setPreferences({ ...preferences, biometricLogin: next });
              showToast(`Biometric login ${next ? 'enabled' : 'disabled'}`);
            }}
            className={`relative h-6 w-11 rounded-full ${preferences.biometricLogin ? 'bg-[#432C1E]' : 'bg-[#E6DDD0]'}`}
          >
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${preferences.biometricLogin ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between rounded-2xl border border-[#E6DDD0] bg-white p-4">
          <div className="flex items-center gap-3">
            <Languages className="h-5 w-5 text-[#181411]" />
            <div>
              <p className="text-xs font-bold text-[#181411]">Display Language</p>
              <p className="text-[11px] text-[#6C6056]">Product details also support Hindi view</p>
            </div>
          </div>
          <div className="flex gap-1 rounded-xl bg-[#F4EFE6] p-1 border border-[#E6DDD0]">
            {['EN', 'HI'].map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => {
                  setPreferences({ ...preferences, language: lang });
                  showToast(`Language preference: ${lang === 'EN' ? 'English' : 'हिन्दी'}`);
                }}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                  preferences.language === lang ? 'bg-[#181411] text-white' : 'text-[#6C6056]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </main>
    </AppShell>
  );
}

/* 8. HELP & SUPPORT */
export function HelpSupportPage() {
  const { showToast } = useApp();
  const faqs = [
    {
      q: 'Can I both buy wood AND offer carpenter services?',
      a: 'Yes! One Wood Mart account lets you buy raw timber/plywood AND turn on Seller/Service mode from your profile menu or Buyer Hub to receive carpentry or contractor leads.',
    },
    {
      q: 'How do I get verified?',
      a: 'Open Menu → Seller Verification and submit your GSTIN (or ID proof for individual carpenters & farmers).',
    },
    {
      q: 'Are payments processed inside this prototype?',
      a: 'No — this is a frontend clickable prototype. Buyers and sellers connect directly by call, WhatsApp, or in-app chat.',
    },
  ];
  return (
    <AppShell>
      <PageHeader title="Help & Support" subtitle="FAQs & quick assistance" backTo="/home" />
      <main className="space-y-4 px-4 py-4">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => showToast('Calling Wood Mart Helpdesk (demo)')}
            className="tap-scale flex items-center justify-center gap-2 rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] py-3 text-xs font-bold text-[#181411]"
          >
            <Phone className="h-4 w-4 text-[#181411]" /> Call Support
          </button>
          <button
            type="button"
            onClick={() => showToast('Opening WhatsApp Help (demo)')}
            className="tap-scale flex items-center justify-center gap-2 rounded-2xl bg-[#432C1E] py-3 text-xs font-bold text-white"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Help
          </button>
        </div>

        <div className="space-y-2.5">
          <h2 className="flex items-center gap-1.5 text-xs font-bold text-[#181411]">
            <HelpCircle className="h-4 w-4 text-[#181411]" /> Frequently Asked Questions
          </h2>
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-[#E6DDD0] bg-white p-4">
              <p className="text-[13px] font-bold text-[#181411]">{f.q}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#6C6056]">{f.a}</p>
            </div>
          ))}
        </div>
      </main>
    </AppShell>
  );
}

/* 9. FEEDBACK */
export function FeedbackPage() {
  const { showToast } = useApp();
  const [stars, setStars] = useState(5);
  const [note, setNote] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <AppShell>
      <PageHeader title="Feedback" subtitle="Help improve Wood Mart" backTo="/home" />
      <main className="px-4 py-5">
        {sent ? (
          <div className="rounded-3xl border border-[#432C1E]/20 bg-[#F4EFE6] p-6 text-center">
            <CheckCircle2 className="mx-auto mb-2 h-12 w-12 text-[#432C1E]" />
            <h2 className="text-base font-bold text-[#2E1E14]">Thank you for your feedback!</h2>
            <p className="mt-1 text-xs text-[#6C6056]">We value every wood buyer, mill & carpenter.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
              showToast('Feedback submitted!');
            }}
            className="space-y-4 rounded-2xl border border-[#E6DDD0] bg-white p-5"
          >
            <h2 className="text-center text-sm font-bold text-[#181411]">How easy is Wood Mart to use?</h2>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" onClick={() => setStars(n)} className="tap-scale p-1">
                  <Star className={`h-8 w-8 ${n <= stars ? 'fill-[#181411] text-[#181411]' : 'text-[#E6DDD0]'}`} />
                </button>
              ))}
            </div>
            <textarea
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Tell us what features or wood categories to add..."
              className="w-full resize-none rounded-xl border border-[#E6DDD0] bg-[#F4EFE6] p-3 text-xs outline-none focus:border-[#181411]"
            />
            <button type="submit" className="tap-scale w-full rounded-2xl bg-[#181411] py-3 text-xs font-bold text-white">
              Submit Feedback
            </button>
          </form>
        )}
      </main>
    </AppShell>
  );
}

/* 10. TERMS, PRIVACY, GUIDELINES & ABOUT */
const LEGAL_DOCS = {
  terms: {
    title: 'Terms of Use',
    subtitle: 'Platform rules & user agreement',
    icon: FileText,
    sections: [
      {
        heading: '1. Platform Purpose',
        body: 'Wood Mart – Timber Marketplace connects tree owners, farmers, sawmills, plywood dealers, carpenters, furniture contractors, transporters, and buyers in one unified B2B platform.',
      },
      {
        heading: '2. Accurate Listings & Quotes',
        body: 'Sellers and service providers must list truthful wood species, grade, thickness, moisture level, and pricing units (CFT, Sq.ft, Sheet, Ton, or per-day labor rate).',
      },
      {
        heading: '3. Prototype Notice',
        body: 'This mobile app build is a frontend clickable prototype using sample business data. No legally binding contracts or live financial payments are executed here.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How your contact info is protected',
    icon: Lock,
    sections: [
      {
        heading: '1. Contact Sharing',
        body: 'Your phone number and city are only shared when you explicitly request Best Price, post a requirement, or submit a service enquiry.',
      },
      {
        heading: '2. No Third-Party Sale',
        body: 'Wood Mart does not sell personal phone numbers to unrelated advertisers or non-wood telemarketers.',
      },
    ],
  },
  guidelines: {
    title: 'Buyer & Seller Terms',
    subtitle: 'Fair conduct for trades & labour jobs',
    icon: Scale,
    sections: [
      {
        heading: '1. Hybrid Buyer + Service Seller Accounts',
        body: 'A single user may purchase raw materials and also sell skills such as carpentry, polishing, or furniture manufacture contracting. Maintain clear rates and timely responses.',
      },
      {
        heading: '2. Sustainable & Legal Timber',
        body: 'Users agree to trade legally felled, permitted timber and follow applicable forest transit pass regulations for interstate log transport.',
      },
    ],
  },
  'payment-terms': {
    title: 'Payment Safety Terms',
    subtitle: 'Commercial settlement best practices',
    icon: Shield,
    sections: [
      {
        heading: '1. Direct B2B Settlement',
        body: 'All material advances, transport charges, and carpenter milestone payouts are agreed directly between buyer and seller with written terms in Messages.',
      },
      {
        heading: '2. Invoice & GST Compliance',
        body: 'Business orders should request proper GST tax invoices, e-Way bills (where applicable), and wood measurement sheets at dispatch.',
      },
    ],
  },
  about: {
    title: 'About Wood Mart',
    subtitle: 'A complete wood platform',
    icon: Info,
    sections: [
      {
        heading: 'Our Vision',
        body: 'Connecting the entire wood industry in one clean place — from tree owners and sawmills to plywood dealers, independent carpenters, furniture contractors, transporters, and home builders.',
      },
      {
        heading: 'Built for Simplicity',
        body: 'Designed so first-time smartphone users can check rates, post a requirement in seconds, or start selling their wood products and carpentry services effortlessly.',
      },
    ],
  },
};

export function LegalInfoPage() {
  const { docId } = useParams();
  const doc = LEGAL_DOCS[docId] || LEGAL_DOCS.terms;
  const Icon = doc.icon;
  return (
    <AppShell>
      <PageHeader title={doc.title} subtitle={doc.subtitle} backTo="/home" />
      <main className="space-y-3 px-4 py-4">
        <div className="flex items-center gap-3 rounded-2xl border border-[#E6DDD0] bg-[#F4EFE6] p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#181411] text-white">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-[14.5px] font-bold text-[#181411]">{doc.title}</h2>
            <p className="text-[11px] text-[#6C6056]">Updated December 2026 • Wood Mart</p>
          </div>
        </div>
        {doc.sections.map((s) => (
          <div key={s.heading} className="rounded-2xl border border-[#E6DDD0] bg-white p-4">
            <h3 className="text-[13px] font-bold text-[#181411]">{s.heading}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6C6056]">{s.body}</p>
          </div>
        ))}
      </main>
    </AppShell>
  );
}
