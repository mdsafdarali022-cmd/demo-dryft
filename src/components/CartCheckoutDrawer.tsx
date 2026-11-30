import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  Smartphone,
  Banknote,
  CreditCard,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
} from 'lucide-react';
import { STUDIO_UPI_ID } from '../data/storeData';
import { CartItem, PaymentMethod, TrackedOrder } from '../types';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onOrderComplete: (order: TrackedOrder) => void;
  onTrackOrder: (orderId: string) => void;
}

export const CartCheckoutDrawer: React.FC<CartCheckoutDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOrderComplete,
  onTrackOrder,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pinCode, setPinCode] = useState('232101');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiCopied, setUpiCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<TrackedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const isMughalsaraiLocal = pinCode.trim().startsWith('2321');
  const deliveryFee = subtotal >= 799 || subtotal === 0 ? 0 : isMughalsaraiLocal ? 29 : 49;
  const totalAmount = subtotal + deliveryFee;

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(STUDIO_UPI_ID);
    setUpiCopied(true);
    window.setTimeout(() => setUpiCopied(false), 1800);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim() || phone.trim().length < 10 || !address.trim() || pinCode.trim().length < 6) {
      setErrorMsg('Please enter your full name, 10-digit mobile number, delivery address, and 6-digit PIN code.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const orderId = `DRF-2321-${randomCode}`;
    const itemsSummary = items
      .map((i) => `${i.quantity} × ${i.product.name} (Size ${i.size})`)
      .join(', ');

    const isLocalSameDay = pinCode.trim() === '232101' || pinCode.trim() === '232104';

    const newOrder: TrackedOrder = {
      orderId,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      pinCode: pinCode.trim(),
      paymentMethod,
      paymentStatus:
        paymentMethod === 'upi'
          ? `Paid via UPI (₹${totalAmount})`
          : paymentMethod === 'card'
          ? `Paid via Card / RuPay (₹${totalAmount})`
          : `Cash on Delivery (₹${totalAmount} due at doorstep)`,
      totalAmount,
      itemsSummary,
      estimatedDelivery: isLocalSameDay
        ? 'Today, 6:00 PM – 9:00 PM (Mughalsarai / Chandauli Same-Day)'
        : '2–3 Days via UP Regional Express',
      courierNote: isLocalSameDay
        ? 'Assigned to Mughalsarai Station Road Dispatch Hub'
        : 'Dispatched from Mughalsarai Hub via Express Courier',
      steps: [
        {
          label: 'Order Confirmed',
          detail:
            paymentMethod === 'cod'
              ? 'COD booking verified for local delivery'
              : `Payment of ₹${totalAmount} verified`,
          timestamp: 'Just now',
          completed: true,
          current: true,
        },
        {
          label: 'Packed at Mughalsarai Studio',
          detail: 'Quality check & garment steaming queued',
          timestamp: 'Next 45 mins',
          completed: false,
        },
        {
          label: 'Out with Local Rider',
          detail: `Route to PIN ${pinCode.trim()}`,
          timestamp: isLocalSameDay ? 'Today Evening' : 'Tomorrow',
          completed: false,
        },
        {
          label: 'Delivered',
          detail: 'Handover at your hostel or doorstep',
          timestamp: 'Pending',
          completed: false,
        },
      ],
    };

    setConfirmedOrder(newOrder);
    onOrderComplete(newOrder);
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('bag');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and local checkout"
    >
      <div className="bg-[#F7F7F5] w-full max-w-md h-full flex flex-col border-l border-[#DFDFDA] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#DFDFDA]">
          <h2 className="text-base font-semibold text-[#111111]">
            {step === 'bag'
              ? `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`
              : step === 'checkout'
              ? 'Mughalsarai & UP Checkout'
              : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close shopping bag"
            className="p-1.5 rounded-lg text-[#52524E] hover:text-[#111111] hover:bg-[#ECECE8]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <p className="text-sm font-medium text-[#111111]">Your DRYFT bag is empty.</p>
                  <p className="text-xs text-[#52524E]">
                    Add baggy jeans or a 240 GSM oversized tee starting at ₹449.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="mt-2 px-4 py-2 bg-[#111111] text-white text-xs font-medium rounded-lg"
                  >
                    Browse Drop 01
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="bg-white border border-[#DFDFDA] rounded-xl p-3.5 flex gap-3.5"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className={`w-20 h-20 rounded-lg object-cover bg-[#ECECE8] shrink-0 ${
                          item.product.imageFilterClass || ''
                        }`}
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="text-sm font-semibold text-[#111111] truncate">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-[#52524E]">
                              Size {item.size} · {item.product.colorName}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.product.id, item.size)}
                            aria-label={`Remove ${item.product.name}`}
                            className="text-[#71716B] hover:text-red-600 p-1 self-start"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center border border-[#DFDFDA] rounded-lg bg-[#F7F7F5]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#111111] hover:bg-[#ECECE8] rounded-l-lg"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-mono tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#111111] hover:bg-[#ECECE8] rounded-r-lg"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold font-mono tabular-nums text-[#111111]">
                            ₹{item.product.price * item.quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="bg-white border border-[#DFDFDA] rounded-xl p-4 text-xs text-[#52524E] space-y-1">
                    <div className="flex items-center gap-1.5 font-medium text-[#111111]">
                      <MapPin className="w-3.5 h-3.5 text-[#1D4ED8]" />
                      Mughalsarai & Chandauli Free Delivery
                    </div>
                    <p>
                      {subtotal >= 799
                        ? 'You unlocked free delivery + zero-fee Cash on Delivery.'
                        : `Add ₹${799 - subtotal} more for free same-day delivery across 232101.`}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="dryft-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              {errorMsg && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                  {errorMsg}
                </div>
              )}

              <div className="bg-white border border-[#DFDFDA] rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-semibold text-[#111111]">
                  1. Delivery Details (Mughalsarai / Chandauli / All India)
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name (e.g. Aarav Tiwari)"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="tel"
                    required
                    placeholder="10-digit Mobile"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="PIN (e.g. 232101)"
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value)}
                    className="w-full px-3 py-2 text-sm font-mono bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  placeholder="Hostel / Street / Landmark (e.g. Near DDU Junction, Station Road)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
                <p className="text-[11px] text-[#52524E]">
                  {isMughalsaraiLocal
                    ? 'PIN recognized: Same-day evening local rider delivery in Mughalsarai / Chandauli.'
                    : 'Regional delivery: 2–3 business days via tracked courier.'}
                </p>
              </div>

              <div className="bg-white border border-[#DFDFDA] rounded-xl p-4 space-y-3">
                <h3 className="text-xs font-semibold text-[#111111]">
                  2. Local Payment Option
                </h3>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`w-full text-left p-3 rounded-lg border flex items-center gap-3 transition-colors ${
                      paymentMethod === 'upi'
                        ? 'bg-[#EFF4FF] border-[#1D4ED8]'
                        : 'bg-[#F7F7F5] border-[#DFDFDA]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-[#111111]">
                        UPI Instant Pay (GPay / PhonePe / Paytm)
                      </div>
                      <div className="text-[11px] text-[#52524E]">
                        Zero surcharge · Instant order dispatch
                      </div>
                    </div>
                  </button>

                  {paymentMethod === 'upi' && (
                    <div className="bg-[#F7F7F5] border border-[#DFDFDA] rounded-lg p-3 flex items-center gap-3">
                      {/* Crisp vector UPI QR pattern */}
                      <svg
                        viewBox="0 0 64 64"
                        className="w-14 h-14 bg-white p-1 border border-[#DFDFDA] rounded shrink-0"
                        aria-label="UPI QR Code"
                      >
                        <rect width="64" height="64" fill="#fff" />
                        <path
                          d="M4 4h18v18H4zm4 4v10h10V8zm34-4h18v18H42zm4 4v10h10V8zM4 42h18v18H4zm4 4v10h10V46zm20-38h6v6h-6zm0 10h6v10h-6zm-4 14h14v6H24zm18 0h8v6h-8zm10 0h8v8h-8zM28 42h6v12h-6zm10 4h10v6H38zm14 4h8v10h-8zM26 24h6v6h-6z"
                          fill="#111111"
                        />
                      </svg>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="text-[11px] text-[#52524E]">Scan or pay to Studio UPI</div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-mono font-semibold text-[#111111] truncate">
                            {STUDIO_UPI_ID}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyUpi}
                            className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-[#DFDFDA] rounded text-[11px] text-[#111111]"
                          >
                            {upiCopied ? (
                              <>
                                <Check className="w-3 h-3 text-[#15803D]" /> Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" /> Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full text-left p-3 rounded-lg border flex items-center gap-3 transition-colors ${
                      paymentMethod === 'cod'
                        ? 'bg-[#EFF4FF] border-[#1D4ED8]'
                        : 'bg-[#F7F7F5] border-[#DFDFDA]'
                    }`}
                  >
                    <Banknote className="w-4 h-4 text-[#15803D] shrink-0" />
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-[#111111]">
                        Cash / UPI on Delivery (COD)
                      </div>
                      <div className="text-[11px] text-[#52524E]">
                        Pay rider at doorstep in Mughalsarai, Chandauli & Varanasi
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full text-left p-3 rounded-lg border flex items-center gap-3 transition-colors ${
                      paymentMethod === 'card'
                        ? 'bg-[#EFF4FF] border-[#1D4ED8]'
                        : 'bg-[#F7F7F5] border-[#DFDFDA]'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-[#111111] shrink-0" />
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-[#111111]">
                        RuPay / Debit / Credit Card
                      </div>
                      <div className="text-[11px] text-[#52524E]">
                        256-bit secured student card checkout
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && confirmedOrder && (
            <div className="bg-white border border-[#DFDFDA] rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2.5 text-[#15803D]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <div>
                  <div className="text-sm font-semibold text-[#111111]">
                    Order {confirmedOrder.orderId} Confirmed
                  </div>
                  <div className="text-xs text-[#52524E]">
                    Preparing shipment at Mughalsarai Studio
                  </div>
                </div>
              </div>

              <div className="border-t border-b border-[#DFDFDA] py-3 space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#52524E]">Items</span>
                  <span className="text-[#111111] font-medium text-right">
                    {confirmedOrder.itemsSummary}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#52524E]">Payment</span>
                  <span className="text-[#111111] font-medium text-right">
                    {confirmedOrder.paymentStatus}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#52524E]">ETA</span>
                  <span className="text-[#1D4ED8] font-medium text-right">
                    {confirmedOrder.estimatedDelivery}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onTrackOrder(confirmedOrder.orderId);
                  resetAndClose();
                }}
                className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium rounded-lg transition-colors"
              >
                Track Live Delivery Status
              </button>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-5 bg-white border-t border-[#DFDFDA] space-y-3">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#52524E]">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#111111]">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-[#52524E]">
                <span>Local Delivery</span>
                <span className="font-mono tabular-nums text-[#111111]">
                  {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#111111] pt-1.5 border-t border-[#ECECE8]">
                <span>Total Payable</span>
                <span className="font-mono tabular-nums">₹{totalAmount}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium rounded-lg transition-colors"
              >
                Proceed to Local Checkout
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-3 border border-[#DFDFDA] bg-white text-xs font-medium text-[#111111] rounded-lg hover:bg-[#ECECE8]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="dryft-checkout-form"
                  className="flex-1 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-medium rounded-lg transition-colors"
                >
                  {paymentMethod === 'cod'
                    ? `Confirm COD Order · ₹${totalAmount}`
                    : `Pay & Place Order · ₹${totalAmount}`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
