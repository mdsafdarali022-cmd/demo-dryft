import React, { useEffect, useState } from 'react';
import { Package, Search, Star, CheckCircle2, Clock, Truck, MapPin, MessageSquarePlus } from 'lucide-react';
import { CustomerReview, Product, TrackedOrder } from '../types';

interface TrackingAndReviewsSectionProps {
  orders: TrackedOrder[];
  activeOrderId: string;
  onSelectOrderId: (id: string) => void;
  reviews: CustomerReview[];
  products: Product[];
  onAddReview: (review: CustomerReview) => void;
}

export const TrackingAndReviewsSection: React.FC<TrackingAndReviewsSectionProps> = ({
  orders,
  activeOrderId,
  onSelectOrderId,
  reviews,
  products,
  onAddReview,
}) => {
  const [query, setQuery] = useState(activeOrderId);
  const [lookupError, setLookupError] = useState('');

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [collegeOrArea, setCollegeOrArea] = useState('');
  const [purchasedItem, setPurchasedItem] = useState(products[0].name);
  const [sizeOrdered, setSizeOrdered] = useState('32');
  const [fitFeedback, setFitFeedback] = useState<CustomerReview['fitFeedback']>('True to baggy fit');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    setQuery(activeOrderId);
  }, [activeOrderId]);

  const currentOrder =
    orders.find((o) => o.orderId.toLowerCase() === activeOrderId.trim().toLowerCase()) || orders[0];

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    const cleaned = query.trim().toLowerCase();
    const match = orders.find(
      (o) =>
        o.orderId.toLowerCase() === cleaned ||
        o.phone.toLowerCase() === cleaned
    );
    if (match) {
      onSelectOrderId(match.orderId);
    } else {
      setLookupError('No order found for that ID or mobile number. Try DRF-2321-1042 or DRF-2321-1088.');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) return;

    const newReview: CustomerReview = {
      id: `rev-${Date.now()}`,
      authorName: authorName.trim(),
      collegeOrArea: collegeOrArea.trim() || 'Mughalsarai, Chandauli',
      purchasedItem,
      sizeOrdered,
      fitFeedback,
      rating,
      comment: comment.trim(),
      dateLabel: 'Nov 2026',
      verified: true,
    };

    onAddReview(newReview);
    setAuthorName('');
    setCollegeOrArea('');
    setComment('');
    setShowReviewForm(false);
  };

  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / Math.max(1, reviews.length)
  ).toFixed(1);

  return (
    <section id="track-order" className="py-16 border-t border-[#DFDFDA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Part 1: Integrated Local Delivery Tracking */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
                Integrated Delivery Tracking
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111] text-balance">
                Track your Mughalsarai & UP shipment live
              </h2>
              <p className="text-sm text-[#52524E] mt-2 leading-relaxed">
                Enter your DRYFT order ID or 10-digit mobile number to check live studio packing,
                local rider dispatch, and estimated arrival window.
              </p>
            </div>

            <form onSubmit={handleTrackSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#71716B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Order ID (e.g. DRF-2321-1042)"
                  aria-label="Enter order ID or phone number"
                  className="w-full pl-9 pr-3 py-2.5 text-sm font-mono bg-white border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#111111] hover:bg-[#27272A] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Track
              </button>
            </form>

            {lookupError && <p className="text-xs text-red-600">{lookupError}</p>}

            <div className="flex flex-wrap items-center gap-2 text-xs text-[#52524E]">
              <span>Recent IDs:</span>
              {orders.slice(0, 3).map((ord) => (
                <button
                  key={ord.orderId}
                  type="button"
                  onClick={() => {
                    setQuery(ord.orderId);
                    onSelectOrderId(ord.orderId);
                    setLookupError('');
                  }}
                  className={`font-mono underline underline-offset-2 hover:text-[#1D4ED8] ${
                    currentOrder?.orderId === ord.orderId
                      ? 'text-[#1D4ED8] font-semibold'
                      : 'text-[#111111]'
                  }`}
                >
                  {ord.orderId}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Live Shipment Status Card */}
          <div className="lg:col-span-7 bg-white border border-[#DFDFDA] rounded-xl p-5 sm:p-6">
            {currentOrder && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#DFDFDA]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#52524E] font-mono">
                      <Package className="w-4 h-4 text-[#1D4ED8]" />
                      <span>{currentOrder.orderId}</span>
                      <span aria-hidden="true">·</span>
                      <span>{currentOrder.customerName}</span>
                    </div>
                    <h3 className="text-base font-semibold text-[#111111] mt-1">
                      {currentOrder.itemsSummary}
                    </h3>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <div className="text-xs font-medium text-[#1D4ED8]">
                      {currentOrder.estimatedDelivery}
                    </div>
                    <div className="text-xs text-[#52524E] mt-0.5">
                      {currentOrder.paymentStatus}
                    </div>
                  </div>
                </div>

                {/* 4-Step Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {currentOrder.steps.map((step, idx) => (
                    <div
                      key={step.label}
                      className={`p-3 rounded-lg border ${
                        step.current
                          ? 'bg-[#EFF4FF] border-[#1D4ED8]'
                          : step.completed
                          ? 'bg-[#F7F7F5] border-[#DFDFDA]'
                          : 'bg-white border-[#ECECE8] opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-mono text-[#52524E]">
                          0{idx + 1}
                        </span>
                        {step.completed ? (
                          <CheckCircle2
                            className={`w-4 h-4 ${
                              step.current ? 'text-[#1D4ED8]' : 'text-[#15803D]'
                            }`}
                          />
                        ) : (
                          <Clock className="w-4 h-4 text-[#A1A1AA]" />
                        )}
                      </div>
                      <div className="text-xs font-semibold text-[#111111]">{step.label}</div>
                      <p className="text-[11px] text-[#52524E] mt-1 leading-snug">
                        {step.detail}
                      </p>
                      <div className="text-[11px] font-mono text-[#52524E] mt-2">
                        {step.timestamp}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-xs text-[#52524E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#111111]" />
                    {currentOrder.courierNote}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#111111]" />
                    {currentOrder.address} ({currentOrder.pinCode})
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Part 2: Community Reviews & Trust */}
        <div id="reviews" className="pt-12 border-t border-[#DFDFDA]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
                Community Trust · {avgRating} / 5.0 Average ({reviews.length} Verified Student Reviews)
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111] text-balance">
                Worn across Mughalsarai, Chandauli & Varanasi campuses
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewForm((s) => !s)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-[#DFDFDA] hover:border-[#111111] text-xs font-medium text-[#111111] rounded-lg transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <MessageSquarePlus className="w-4 h-4 text-[#1D4ED8]" />
              {showReviewForm ? 'Close Review Form' : 'Write a Fit Review'}
            </button>
          </div>

          {showReviewForm && (
            <form
              onSubmit={handleReviewSubmit}
              className="bg-white border border-[#DFDFDA] rounded-xl p-5 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              <input
                type="text"
                required
                placeholder="Your Name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="px-3 py-2 text-sm bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
              <input
                type="text"
                placeholder="College or Area (e.g. DDU Nagar)"
                value={collegeOrArea}
                onChange={(e) => setCollegeOrArea(e.target.value)}
                className="px-3 py-2 text-sm bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              />
              <select
                value={purchasedItem}
                onChange={(e) => setPurchasedItem(e.target.value)}
                aria-label="Select item reviewed"
                className="px-3 py-2 text-sm bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Size (e.g. 32 or M)"
                  value={sizeOrdered}
                  onChange={(e) => setSizeOrdered(e.target.value)}
                  className="w-24 px-3 py-2 text-sm font-mono bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg"
                />
                <select
                  value={fitFeedback}
                  onChange={(e) =>
                    setFitFeedback(e.target.value as CustomerReview['fitFeedback'])
                  }
                  aria-label="Select fit feedback"
                  className="flex-1 px-3 py-2 text-sm bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg"
                >
                  <option value="True to baggy fit">True to baggy fit</option>
                  <option value="Relaxed & roomy">Relaxed & roomy</option>
                  <option value="Oversized drape">Oversized drape</option>
                </select>
              </div>
              <div className="sm:col-span-2 lg:col-span-3">
                <input
                  type="text"
                  required
                  placeholder="Share fabric feel, sizing accuracy, and Mughalsarai delivery experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= rating ? 'fill-[#111111] text-[#111111]' : 'text-[#D4D4CE]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium rounded-lg whitespace-nowrap"
                >
                  Post Review
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-white border border-[#DFDFDA] rounded-xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < rev.rating ? 'fill-[#111111] text-[#111111]' : 'text-[#D4D4CE]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[#52524E]">
                      {rev.fitFeedback} · Size {rev.sizeOrdered}
                    </span>
                  </div>

                  <p className="text-sm text-[#27272A] leading-relaxed">&ldquo;{rev.comment}&rdquo;</p>
                </div>

                <div className="pt-3 border-t border-[#ECECE8] flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-semibold text-[#111111]">{rev.authorName}</div>
                    <div className="text-[#52524E]">{rev.collegeOrArea}</div>
                  </div>
                  <div className="text-right text-[#52524E]">
                    <div className="text-[#111111] font-medium">{rev.purchasedItem}</div>
                    <div>
                      Verified Buyer · {rev.dateLabel}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
