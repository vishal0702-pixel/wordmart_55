import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  INITIAL_PRODUCTS,
  INITIAL_PROVIDERS,
  INITIAL_REQUIREMENTS,
  INITIAL_SELLER_ENQUIRIES,
  INITIAL_MESSAGES,
  generateSampleQuotes,
} from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [activeMode, setActiveMode] = useState('buyer'); // 'buyer' | 'seller'
  const [selectedCity, setSelectedCity] = useState('Indore');
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [requirements, setRequirements] = useState(INITIAL_REQUIREMENTS);
  const [sellerEnquiries, setSellerEnquiries] = useState(INITIAL_SELLER_ENQUIRIES);
  const [threads, setThreads] = useState(INITIAL_MESSAGES);
  const [savedProductIds, setSavedProductIds] = useState(['p-1', 'p-4']);
  const [recentSearches, setRecentSearches] = useState([
    '18mm plywood',
    'teak beams',
    'carpenter',
  ]);

  const [buyerProfile, setBuyerProfile] = useState({
    name: 'Vikram Kulkarni',
    company: 'Kulkarni Timber & Build',
    city: 'Indore',
    phone: '+91 98220 41580',
    email: 'vikram@kulkarnitimber.in',
  });

  // Seller Dashboard can be explored freely even before verification!
  const [sellerProfile, setSellerProfile] = useState({
    registered: false, // true = Verified & visible publicly to buyers!
    canSellServices: false,
    businessName: '',
    ownerName: 'Vikram Kulkarni',
    phone: '+91 98220 41580',
    city: 'Indore',
    userType: 'carpenter-individual',
    gstOrId: '',
    gstVerified: false,
    kycSubmitted: false,
  });

  // User's own seller catalog (product or service drafts / live items)
  const [myListings, setMyListings] = useState([
    {
      id: 'ml-1',
      kind: 'service',
      title: 'Modular Wardrobe & Door Fitting',
      categoryName: 'Interior & Woodwork Contractors',
      price: '950',
      unit: 'day',
      city: 'Indore',
      isSample: true,
      live: false,
    },
  ]);

  const [preferences, setPreferences] = useState({
    biometricLogin: false,
    notifications: true,
    language: 'EN',
  });

  const [toast, setToast] = useState(null);
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const showToast = useCallback((message, tone = 'forest') => {
    setToast({ message, tone, id: Date.now() });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 2600);
  }, []);

  const addRecentSearch = useCallback((term) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) =>
      [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(0, 6)
    );
  }, []);

  const toggleSaveProduct = useCallback(
    (productId) => {
      setSavedProductIds((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from saved' : 'Saved to Buyer Hub');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const addRequirement = useCallback((draft) => {
    const newReq = {
      id: `req-${Date.now()}`,
      ...draft,
      createdAt: 'Just now',
      status: 'Matches Ready',
      quotes: generateSampleQuotes(draft),
    };
    setRequirements((prev) => [newReq, ...prev]);
    return newReq;
  }, []);

  const deleteRequirement = useCallback(
    (reqId) => {
      setRequirements((prev) => prev.filter((r) => r.id !== reqId));
      showToast('Requirement removed');
    },
    [showToast]
  );

  const verifySeller = useCallback(
    (info) => {
      const nextName = info.businessName?.trim() || sellerProfile.businessName || `${buyerProfile.name} Woodwork`;
      setSellerProfile((prev) => ({
        ...prev,
        ...info,
        businessName: nextName,
        registered: true,
        canSellServices: true,
        gstVerified: Boolean(info.gstOrId),
        kycSubmitted: true,
      }));
      // Flip all draft listings live & mark verified in public marketplace
      setMyListings((prev) => prev.map((l) => ({ ...l, live: true })));
      setProducts((prev) => prev.map((p) => (p.isUserOwned ? { ...p, verified: true, trustBadge: true } : p)));
      setProviders((prev) => prev.map((s) => (s.isUserOwned ? { ...s, verified: true } : s)));
      showToast('Seller verified! Your listings are now visible to buyers.');
    },
    [sellerProfile.businessName, buyerProfile.name, showToast]
  );

  const enableServiceSelling = useCallback(
    (roleId, businessOrTitle) => {
      setSellerProfile((prev) => ({
        ...prev,
        canSellServices: true,
        userType: roleId || prev.userType,
        businessName: businessOrTitle || prev.businessName || `${buyerProfile.name} Carpentry`,
      }));
      setActiveMode('seller');
      showToast('Switched to Seller Dashboard');
    },
    [buyerProfile.name, showToast]
  );

  const addSellerListing = useCallback(
    (listing) => {
      const isLive = Boolean(sellerProfile.registered);
      const idBase = `u-${Date.now()}`;
      setMyListings((prev) => [
        {
          id: idBase,
          kind: listing.kind,
          title: listing.title,
          categoryName: listing.categoryName || (listing.kind === 'product' ? 'Wood Product' : 'Wood Service'),
          price: listing.price,
          unit: listing.unit,
          city: listing.city || sellerProfile.city || 'Indore',
          live: isLive,
        },
        ...prev,
      ]);

      if (listing.kind === 'product') {
        const catImages = {
          'sawn-wood': '/images/sawn-timber.jpg',
          'plywood-boards': '/images/plywood.jpg',
          furniture: '/images/furniture.jpg',
          'tools-machinery': '/images/sawn-timber.jpg',
          'adhesives-chemicals': '/images/interior.jpg',
          'wood-waste': '/images/wood-waste.jpg',
        };
        setProducts((prev) => [
          {
            id: `p-${Date.now()}`,
            isUserOwned: true,
            categoryId: listing.categoryId,
            subType: 'All',
            thickness: listing.thickness || 'Standard',
            materialTags: [listing.title.toLowerCase()],
            name: listing.title,
            nameHi: listing.title,
            woodType: listing.woodType || 'Standard Commercial',
            price: Number(listing.price) || 1200,
            unit: listing.unit || 'CFT',
            moq: '10 ' + (listing.unit || 'CFT'),
            city: listing.city || sellerProfile.city || 'Indore',
            rating: 5.0,
            reviews: 1,
            trending: isLive,
            verified: isLive, // Only visible publicly once verified!
            trustBadge: isLive,
            gstVerified: sellerProfile.gstVerified,
            paymentProtected: isLive,
            exportReady: false,
            images: [catImages[listing.categoryId] || '/images/sawn-timber.jpg'],
            quickSpecs: [
              { label: 'Unit', value: listing.unit || 'CFT' },
              { label: 'City', value: listing.city || sellerProfile.city || 'Indore' },
            ],
            specs: {
              Unit: listing.unit || 'CFT',
              City: listing.city || sellerProfile.city || 'Indore',
            },
            description: listing.notes || 'Listed from Wood Mart Seller Dashboard.',
            seller: {
              name: sellerProfile.businessName || buyerProfile.company || 'Your Business',
              type: 'Verified Seller',
              city: listing.city || sellerProfile.city || 'Indore',
              state: 'India',
              years: 1,
              rating: 5.0,
              responseRate: 100,
              qualityScore: 100,
              deliveryScore: 100,
              phone: sellerProfile.phone,
            },
            reviewList: [],
            delivery: 'Ready stock',
          },
          ...prev,
        ]);
      } else {
        const sImages = {
          'logging-cutting': '/images/logging.jpg',
          'interior-contractors': '/images/interior.jpg',
          'transport-logistics': '/images/transport.jpg',
          'builders-projects': '/images/builders.jpg',
        };
        setProviders((prev) => [
          {
            id: `s-${Date.now()}`,
            isUserOwned: true,
            categoryId: listing.categoryId,
            roleType: 'Carpenter & Contractor',
            matchTags: [listing.title.toLowerCase(), 'carpenter', 'service'],
            name: sellerProfile.businessName || listing.title,
            city: listing.city || sellerProfile.city || 'Indore',
            rating: 5.0,
            reviews: 1,
            experience: 'Active Pro',
            startingRate: `₹${Number(listing.price) || 900} / ${listing.unit || 'day'}`,
            projectsDone: 'Verified Pro',
            verified: isLive, // Only visible publicly once verified!
            image: sImages[listing.categoryId] || '/images/interior.jpg',
            phone: sellerProfile.phone,
            services: [listing.title],
            areas: listing.city || sellerProfile.city || 'Indore',
            about: listing.notes || 'Service listed via Wood Mart Seller Dashboard.',
          },
          ...prev,
        ]);
      }

      showToast(
        isLive
          ? 'Published live to verified buyers!'
          : 'Saved as draft. Verify account to show publicly.'
      );
    },
    [sellerProfile, buyerProfile.company, showToast]
  );

  const sendSellerQuote = useCallback(
    (enquiryId, amount, unit, note) => {
      setSellerEnquiries((prev) =>
        prev.map((e) =>
          e.id === enquiryId
            ? {
                ...e,
                status: 'Quoted',
                quotedPrice: `₹${Number(amount).toLocaleString('en-IN')} / ${unit}`,
                quoteNote: note,
              }
            : e
        )
      );
      showToast('Quote sent to buyer!');
    },
    [showToast]
  );

  const openOrCreateThread = useCallback(({ name, role, context, phone, initialText }) => {
    let existingId = null;
    setThreads((prev) => {
      const found = prev.find((t) => t.name === name);
      if (found) {
        existingId = found.id;
        if (!initialText) return prev;
        return prev.map((t) =>
          t.id === found.id
            ? {
                ...t,
                archived: false,
                lastTime: 'Just now',
                messages: [
                  ...t.messages,
                  { id: `msg-${Date.now()}`, from: 'me', text: initialText, time: 'Just now' },
                ],
              }
            : t
        );
      }
      const id = `m-${Date.now()}`;
      existingId = id;
      const initials = name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase();
      return [
        {
          id,
          name,
          role: role || 'Verified Partner',
          unread: 0,
          favourite: false,
          archived: false,
          blocked: false,
          lastTime: 'Just now',
          context: context || 'Wood Mart Enquiry',
          avatarText: initials || 'WM',
          phone: phone || '+91 98230 44120',
          messages: initialText
            ? [{ id: `msg-${Date.now()}`, from: 'me', text: initialText, time: 'Just now' }]
            : [
                {
                  id: `msg-${Date.now()}`,
                  from: 'them',
                  text: `Namaste! Thanks for contacting ${name}. How can we help?`,
                  time: 'Just now',
                },
              ],
        },
        ...prev,
      ];
    });
    return existingId;
  }, []);

  const sendMessageInThread = useCallback((threadId, text) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unread: 0,
              lastTime: 'Just now',
              messages: [
                ...t.messages,
                { id: `msg-${Date.now()}`, from: 'me', text, time: 'Just now' },
              ],
            }
          : t
      )
    );
    window.setTimeout(() => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                lastTime: 'Just now',
                messages: [
                  ...t.messages,
                  {
                    id: `msg-r-${Date.now()}`,
                    from: 'them',
                    text: 'Got it! We will confirm final rate and availability shortly.',
                    time: 'Just now',
                  },
                ],
              }
            : t
        )
      );
    }, 900);
  }, []);

  const toggleThreadFlag = useCallback(
    (threadId, field) => {
      setThreads((prev) =>
        prev.map((t) => (t.id === threadId ? { ...t, [field]: !t[field] } : t))
      );
      showToast('Chat updated');
    },
    [showToast]
  );

  const markThreadRead = useCallback((threadId) => {
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, unread: 0 } : t)));
  }, []);

  const totalUnread = threads.reduce((acc, t) => acc + (t.unread || 0), 0);

  return (
    <AppContext.Provider
      value={{
        activeMode,
        setActiveMode,
        selectedCity,
        setSelectedCity,
        cityPickerOpen,
        setCityPickerOpen,
        drawerOpen,
        setDrawerOpen,
        products,
        providers,
        myListings,
        requirements,
        sellerEnquiries,
        threads,
        totalUnread,
        savedProductIds,
        toggleSaveProduct,
        recentSearches,
        addRecentSearch,
        buyerProfile,
        setBuyerProfile,
        sellerProfile,
        setSellerProfile,
        verifySeller,
        enableServiceSelling,
        preferences,
        setPreferences,
        addRequirement,
        deleteRequirement,
        addSellerListing,
        sendSellerQuote,
        openOrCreateThread,
        sendMessageInThread,
        toggleThreadFlag,
        markThreadRead,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
