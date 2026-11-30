import React, { useMemo, useState } from 'react';
import {
  ShoppingBag,
  Ruler,
  Instagram,
  Menu,
  X,
  ArrowRight,
  LayoutGrid,
  Maximize2,
  MapPin,
  Search,
} from 'lucide-react';
import {
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  INSTAGRAM_URL,
  PRODUCTS,
  STUDIO_WHATSAPP_DISPLAY,
  VIDEO_REELS,
} from './data/storeData';
import { CartItem, CustomerReview, Product, ProductCategory, TrackedOrder } from './types';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { StyleRecommenderSection } from './components/StyleRecommenderSection';
import { VideoReelsSection } from './components/VideoReelsSection';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { TrackingAndReviewsSection } from './components/TrackingAndReviewsSection';

export default function App() {
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Catalog filters & view mode (Grid vs High-Res Gallery View)
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [catalogViewMode, setCatalogViewMode] = useState<'grid' | 'gallery'>('grid');

  // Modals & Drawers
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeGuideTab, setSizeGuideTab] = useState<'jeans' | 'tees'>('jeans');
  const [cartOpen, setCartOpen] = useState(false);

  // Persistent Shopping Bag, Orders & Reviews
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { product: PRODUCTS[0], size: '32', quantity: 1 },
  ]);
  const [orders, setOrders] = useState<TrackedOrder[]>(INITIAL_ORDERS);
  const [activeOrderId, setActiveOrderId] = useState<string>(INITIAL_ORDERS[0].orderId);
  const [reviews, setReviews] = useState<CustomerReview[]>(INITIAL_REVIEWS);

  // Subtle toast notification for Add to Bag feedback
  const [toastText, setToastText] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastText(msg);
    window.setTimeout(() => {
      setToastText((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleAddToCart = (product: Product, size: string) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    showToast(`Added ${product.name} (Size ${size}) to bag`);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  };

  const handleOrderComplete = (newOrder: TrackedOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setActiveOrderId(newOrder.orderId);
    setCartItems([]);
  };

  const handleTrackOrderJump = (orderId: string) => {
    setActiveOrderId(orderId);
    document.getElementById('track-order')?.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q) ||
        p.shortNote.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [activeCategory, searchTerm, sortBy]);

  const totalBagCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#111111]">
      {/* Slim Dismissible Top Announcement Bar (<= 36px) */}
      {!bannerDismissed && (
        <div className="bg-[#111111] text-white text-xs px-4 py-2 flex items-center justify-between gap-4">
          <div className="max-w-6xl mx-auto flex-1 text-center truncate">
            Same-day delivery in Mughalsarai & DDU Nagar (232101) · Gen Z baggy jeans & 240 GSM tees from ₹449
          </div>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="text-white/75 hover:text-white shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#DFDFDA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#111111] whitespace-nowrap shrink-0"
          >
            DRYFT Studio
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52524E]">
            <a
              href="#catalog"
              className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Catalog
            </a>
            <button
              type="button"
              onClick={() => {
                setCatalogViewMode('gallery');
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Gallery
            </button>
            <a
              href="#reels"
              className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Reels
            </a>
            <a
              href="#style-match"
              className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Style Match
            </a>
            <a
              href="#track-order"
              className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Track Order
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#111111] hover:bg-[#27272A] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="font-mono tabular-nums">Bag ({totalBagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle mobile navigation"
              className="md:hidden p-2 rounded-lg border border-[#DFDFDA] bg-white text-[#111111]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#DFDFDA] px-4 py-3 space-y-1">
            {[
              { href: '#catalog', label: 'Online Catalog & Gallery' },
              { href: '#style-match', label: 'Personalized Style Match' },
              { href: '#reels', label: '@dryft_studio Video Reels' },
              { href: '#track-order', label: 'Track Order' },
              { href: '#reviews', label: 'Student Reviews' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-[#111111] border-b border-[#ECECE8] last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Section 1: Storefront Split Hero + 4-Column Studio Guarantees Strip */}
        <section className="pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 flex flex-col justify-between bg-white border border-[#DFDFDA] rounded-xl p-6 sm:p-10">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#52524E]">
                    <span className="inline-flex items-center gap-1 text-[#1D4ED8] font-medium">
                      <MapPin className="w-3.5 h-3.5" />
                      Mughalsarai (DDU Nagar), Chandauli
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Drop 01 Now Open</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] leading-[1.08] text-balance">
                    Baggy denim and heavy tees built for Gen Z budgets.
                  </h1>

                  <p className="text-base text-[#52524E] leading-relaxed max-w-xl">
                    Streetwear cuts without metro price tags. Wide-leg 13.5 oz jeans from{' '}
                    <span className="font-mono font-semibold text-[#111111]">₹899</span> and 240 GSM
                    drop-shoulder tees from{' '}
                    <span className="font-mono font-semibold text-[#111111]">₹449</span>—dispatched
                    same-day from our Station Road studio.
                  </p>
                </div>

                <div className="pt-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href="#catalog"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                    >
                      Shop Drop 01
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#style-match"
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#F7F7F5] hover:bg-[#ECECE8] border border-[#DFDFDA] text-[#111111] text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                    >
                      Take Style Match
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSizeGuideTab('jeans');
                        setSizeGuideOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-3 text-xs font-medium text-[#52524E] hover:text-[#111111] whitespace-nowrap"
                    >
                      <Ruler className="w-4 h-4 text-[#1D4ED8]" />
                      Size Calculator
                    </button>
                  </div>

                  <div className="pt-4 border-t border-[#ECECE8] flex flex-wrap items-center justify-between gap-3 text-xs text-[#52524E]">
                    <span>UPI & Zero-Fee COD across 232101 / 232104</span>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#111111] hover:text-[#1D4ED8]"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      @dryft_studio
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Campaign Photography */}
              <div className="lg:col-span-6 rounded-xl overflow-hidden border border-[#DFDFDA] bg-[#ECECE8] min-h-[340px]">
                <img
                  src="/src/assets/images/hero_dryft_streetwear_1796043022545.jpg"
                  alt="Gen Z students wearing DRYFT Studio washed charcoal baggy jeans and heavyweight oversized tees"
                  referrerPolicy="no-referrer"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>

            {/* 4-Column Studio Guarantees Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  metric: '₹449 – ₹1,199',
                  label: 'Student-first studio pricing without middlemen markups',
                },
                {
                  metric: 'Same-Day Local',
                  label: 'Evening rider drop in Mughalsarai & Chandauli PIN 232101',
                },
                {
                  metric: 'UPI & Free COD',
                  label: 'Pay via GPay, PhonePe, or Cash on Delivery at your gate',
                },
                {
                  metric: '240 GSM · 13.5 oz',
                  label: 'Heavy combed cotton & non-stretch ring-spun denim',
                },
              ].map((item) => (
                <div
                  key={item.metric}
                  className="bg-white border border-[#DFDFDA] rounded-xl p-4"
                >
                  <div className="text-sm sm:text-base font-semibold font-mono text-[#111111]">
                    {item.metric}
                  </div>
                  <p className="text-xs text-[#52524E] mt-1 leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Online Catalog & High-Resolution Gallery View */}
        <section id="catalog" className="py-16 border-t border-[#DFDFDA] bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
                  Online Catalog · Drop 01
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111] text-balance">
                  Baggy jeans, oversized tees & campus combos
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Search input */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#71716B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search wash or cut..."
                    aria-label="Search garments"
                    className="pl-8 pr-3 py-2 text-xs bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8] w-44"
                  />
                </div>

                {/* Sort */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  aria-label="Sort catalog"
                  className="px-3 py-2 text-xs bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg text-[#111111] focus:outline-none focus:border-[#1D4ED8]"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>

                {/* Size Guide Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setSizeGuideTab(activeCategory === 'tees' ? 'tees' : 'jeans');
                    setSizeGuideOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#F7F7F5] border border-[#DFDFDA] hover:border-[#111111] rounded-lg text-[#111111] whitespace-nowrap"
                >
                  <Ruler className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  Size Guide
                </button>
              </div>
            </div>

            {/* Filter Bar + Grid / High-Resolution Gallery Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
              <div className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-lg overflow-x-auto max-w-full">
                {(
                  [
                    { id: 'all', label: 'All Drops (8)' },
                    { id: 'jeans', label: 'Baggy Jeans' },
                    { id: 'tees', label: 'Oversized Tees' },
                    { id: 'combos', label: 'Student Combos' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeCategory === cat.id
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52524E] hover:text-[#111111]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-lg">
                <button
                  type="button"
                  onClick={() => setCatalogViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    catalogViewMode === 'grid'
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-[#52524E] hover:text-[#111111]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Catalog Grid
                </button>
                <button
                  type="button"
                  onClick={() => setCatalogViewMode('gallery')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    catalogViewMode === 'gallery'
                      ? 'bg-white text-[#111111] shadow-xs'
                      : 'text-[#52524E] hover:text-[#111111]'
                  }`}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  High-Res Gallery
                </button>
              </div>
            </div>

            {/* Product Grid or High-Resolution Gallery Showcase */}
            {filteredProducts.length === 0 ? (
              <div className="bg-[#F7F7F5] border border-[#DFDFDA] rounded-xl p-10 text-center space-y-2">
                <p className="text-sm font-medium text-[#111111]">
                  No garments matched &ldquo;{searchTerm}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('all');
                  }}
                  className="text-xs font-medium text-[#1D4ED8] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            ) : catalogViewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const defaultSize = product.sizes[Math.min(2, product.sizes.length - 1)];
                  return (
                    <article
                      key={product.id}
                      className="group bg-[#F7F7F5] border border-[#DFDFDA] rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#111111]"
                    >
                      <div>
                        <button
                          type="button"
                          onClick={() => setInspectedProduct(product)}
                          className="relative aspect-[4/3] w-full bg-[#ECECE8] overflow-hidden block text-left cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                              product.imageFilterClass || ''
                            }`}
                          />
                          <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 bg-white/95 border border-[#DFDFDA] rounded-md text-[11px] font-medium text-[#111111] opacity-0 group-hover:opacity-100 transition-opacity">
                            Inspect High-Res
                          </span>
                        </button>

                        <div className="p-4 space-y-1.5">
                          <div className="flex items-center justify-between text-xs text-[#52524E]">
                            <span>
                              {product.categoryLabel} · {product.colorName}
                            </span>
                            {product.badgeText && (
                              <span className="text-[#1D4ED8] font-medium">
                                {product.badgeText}
                              </span>
                            )}
                          </div>

                          <h3 className="text-base font-semibold text-[#111111] leading-snug">
                            <button
                              type="button"
                              onClick={() => setInspectedProduct(product)}
                              className="text-left hover:underline"
                            >
                              {product.name}
                            </button>
                          </h3>

                          <p className="text-xs text-[#52524E]">{product.shortNote}</p>
                        </div>
                      </div>

                      <div className="px-4 pb-4 pt-2 flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-semibold font-mono tabular-nums text-[#111111]">
                            ₹{product.price}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-[#71716B] line-through">
                            ₹{product.compareAtPrice}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, defaultSize)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111111] hover:bg-[#1D4ED8] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Quick Add ({defaultSize})
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              /* High-Resolution Gallery View */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-[#F7F7F5] border border-[#DFDFDA] rounded-xl overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setInspectedProduct(product)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECECE8] group cursor-zoom-in"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          product.imageFilterClass || ''
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                        <div className="text-left">
                          <div className="text-xs text-white/80 font-mono">
                            {product.sku} · {product.specs.fabric}
                          </div>
                          <div className="text-lg font-semibold mt-0.5">{product.name}</div>
                        </div>
                        <span className="text-base font-mono font-semibold tabular-nums">
                          ₹{product.price}
                        </span>
                      </div>
                    </button>
                    <div className="p-4 flex items-center justify-between gap-4 bg-white border-t border-[#DFDFDA]">
                      <span className="text-xs text-[#52524E] truncate">
                        {product.specs.silhouetteNote}
                      </span>
                      <button
                        type="button"
                        onClick={() => setInspectedProduct(product)}
                        className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                      >
                        Open 2.1x Loupe & Cut Spec
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section 3: Personalized Style Recommendation Engine */}
        <StyleRecommenderSection
          products={PRODUCTS}
          onAddToCart={handleAddToCart}
          onInspectProduct={(p) => setInspectedProduct(p)}
        />

        {/* Section 4: @dryft_studio Video Reels Feed */}
        <VideoReelsSection
          reels={VIDEO_REELS}
          products={PRODUCTS}
          onInspectProduct={(p) => setInspectedProduct(p)}
          onAddToCart={handleAddToCart}
        />

        {/* Section 5: Integrated Delivery Tracking & Community Reviews */}
        <TrackingAndReviewsSection
          orders={orders}
          activeOrderId={activeOrderId}
          onSelectOrderId={setActiveOrderId}
          reviews={reviews}
          products={PRODUCTS}
          onAddReview={(rev) => setReviews((prev) => [rev, ...prev])}
        />
      </main>

      {/* Studio Footer */}
      <footer className="bg-[#111111] text-white py-12 border-t border-[#27272A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-xl font-bold">DRYFT Studio</div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Independent Gen Z streetwear studio in Mughalsarai (Pt. Deen Dayal Upadhyaya Nagar),
              Chandauli, Uttar Pradesh. Built for honest campus pricing and proper wide silhouettes.
            </p>
            <div className="text-xs text-white/65 font-mono">
              Shop No. 14, Ground Floor, Station Road, Mughalsarai 232101 · Daily 11 AM – 9 PM
            </div>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs">
            <div className="font-semibold text-white mb-2">Shop & Tools</div>
            <a href="#catalog" className="block text-white/75 hover:text-white">
              Online Catalog
            </a>
            <a href="#style-match" className="block text-white/75 hover:text-white">
              Style Recommendation Engine
            </a>
            <button
              type="button"
              onClick={() => {
                setSizeGuideTab('jeans');
                setSizeGuideOpen(true);
              }}
              className="block text-white/75 hover:text-white text-left"
            >
              Size Guide & Fit Calculator
            </button>
            <a href="#track-order" className="block text-white/75 hover:text-white">
              Track Local Delivery
            </a>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs">
            <div className="font-semibold text-white mb-2">Connect & Local Support</div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/85 hover:text-white"
            >
              <Instagram className="w-4 h-4" />
              instagram.com/dryft_studio
            </a>
            <div className="text-white/75">
              WhatsApp / Local Rider Desk:{' '}
              <span className="font-mono text-white">{STUDIO_WHATSAPP_DISPLAY}</span>
            </div>
            <div className="text-white/60 pt-2">
              © 2026 DRYFT Studio Mughalsarai · UPI & Zero-Fee Local COD
            </div>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={inspectedProduct}
        allProducts={PRODUCTS}
        onSelectProduct={(p) => setInspectedProduct(p)}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenSizeGuide={(tab) => {
          setSizeGuideTab(tab);
          setSizeGuideOpen(true);
        }}
      />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        initialTab={sizeGuideTab}
        onClose={() => setSizeGuideOpen(false)}
      />

      <CartCheckoutDrawer
        isOpen={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderComplete={handleOrderComplete}
        onTrackOrder={handleTrackOrderJump}
      />

      {/* Non-blocking Add-to-Bag Feedback Toast */}
      {toastText && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-[#111111] text-white text-xs font-medium px-4 py-3 rounded-lg shadow-lg border border-white/15 flex items-center gap-3"
        >
          <span>{toastText}</span>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="text-[#93C5FD] hover:underline whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
