import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, ShoppingBag, ArrowUpRight, RotateCcw } from 'lucide-react';
import { Product, StyleVibe } from '../types';

interface StyleRecommenderSectionProps {
  products: Product[];
  onAddToCart: (product: Product, size: string) => void;
  onInspectProduct: (product: Product) => void;
}

const VIBE_OPTIONS: { id: StyleVibe; label: string; note: string }[] = [
  {
    id: 'minimal-monochrome',
    label: 'Clean Monochrome',
    note: 'Chalk white, slate & washed charcoal essentials',
  },
  {
    id: 'skate-grunge',
    label: '90s Skate & Acid Wash',
    note: 'Extra-wide puddle hems & faded mineral washes',
  },
  {
    id: 'campus-utility',
    label: 'Campus Utility',
    note: 'Double-knee carpenter denim & everyday pocket tees',
  },
  {
    id: 'heavy-oversized',
    label: 'Heavy Boxy Volume',
    note: '240 GSM thick jersey & structured wide-leg cuts',
  },
];

const BUDGET_OPTIONS: { id: 'under600' | '600to1100' | 'all'; label: string }[] = [
  { id: 'under600', label: 'Under ₹600 (Tees)' },
  { id: '600to1100', label: '₹600 – ₹1,100 (Denim)' },
  { id: 'all', label: 'Full Fit (Up to ₹1,400)' },
];

const FOCUS_OPTIONS: { id: 'any' | 'jeans' | 'tees' | 'combos'; label: string }[] = [
  { id: 'any', label: 'Surprise Me' },
  { id: 'jeans', label: 'Baggy Jeans' },
  { id: 'tees', label: 'Oversized Tees' },
  { id: 'combos', label: 'Full Fit Combo' },
];

export const StyleRecommenderSection: React.FC<StyleRecommenderSectionProps> = ({
  products,
  onAddToCart,
  onInspectProduct,
}) => {
  const [selectedVibe, setSelectedVibe] = useState<StyleVibe>('minimal-monochrome');
  const [selectedBudget, setSelectedBudget] = useState<'under600' | '600to1100' | 'all'>('all');
  const [selectedFocus, setSelectedFocus] = useState<'any' | 'jeans' | 'tees' | 'combos'>('any');
  const [preferredFit, setPreferredFit] = useState<'relaxed' | 'extra-baggy'>('extra-baggy');

  const recommended = useMemo(() => {
    const scored = products.map((product) => {
      let score = 0;
      const reasons: string[] = [];

      if (product.vibes.includes(selectedVibe)) {
        score += 40;
        const vibeLabel = VIBE_OPTIONS.find((v) => v.id === selectedVibe)?.label;
        reasons.push(`Matches ${vibeLabel}`);
      }

      if (selectedFocus === 'any' || product.category === selectedFocus) {
        score += 25;
      } else {
        score -= 15;
      }

      if (selectedBudget === 'under600' && product.price <= 600) {
        score += 25;
        reasons.push('Fits under ₹600 budget');
      } else if (
        selectedBudget === '600to1100' &&
        product.price > 600 &&
        product.price <= 1100
      ) {
        score += 25;
        reasons.push('Matches denim tier');
      } else if (selectedBudget === 'all') {
        score += 15;
      } else {
        score -= 20;
      }

      if (
        preferredFit === 'extra-baggy' &&
        (product.specs.fit.toLowerCase().includes('wide') ||
          product.specs.fit.toLowerCase().includes('boxy') ||
          product.specs.fit.toLowerCase().includes('oversized'))
      ) {
        score += 10;
        reasons.push('Built for extra-baggy drape');
      }

      const suggestedSize =
        product.category === 'jeans'
          ? preferredFit === 'extra-baggy'
            ? '32'
            : '30'
          : preferredFit === 'extra-baggy'
          ? 'L'
          : 'M';

      return {
        product,
        score,
        reason: reasons.slice(0, 2).join(' · ') || 'Top student pick from Drop 01',
        suggestedSize: product.sizes.includes(suggestedSize)
          ? suggestedSize
          : product.sizes[Math.min(1, product.sizes.length - 1)],
      };
    });

    return scored.sort((a, b) => b.score - a.score).slice(0, 3);
  }, [products, selectedVibe, selectedBudget, selectedFocus, preferredFit]);

  const handleReset = () => {
    setSelectedVibe('minimal-monochrome');
    setSelectedBudget('all');
    setSelectedFocus('any');
    setPreferredFit('extra-baggy');
  };

  return (
    <section id="style-match" className="py-16 border-t border-[#DFDFDA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
              Personalized Style Engine
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111] text-balance">
              Build your fit by vibe and student budget
            </h2>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52524E] hover:text-[#111111] self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Preferences
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Preference Selector */}
          <div className="lg:col-span-5 bg-white border border-[#DFDFDA] rounded-xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#111111]">
              <SlidersHorizontal className="w-4 h-4 text-[#1D4ED8]" />
              <span>Your Style Profile</span>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#52524E] mb-2">
                1. Aesthetic Direction
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {VIBE_OPTIONS.map((vibe) => {
                  const active = selectedVibe === vibe.id;
                  return (
                    <button
                      key={vibe.id}
                      type="button"
                      onClick={() => setSelectedVibe(vibe.id)}
                      className={`text-left p-3 rounded-lg border transition-colors ${
                        active
                          ? 'bg-[#EFF4FF] border-[#1D4ED8] text-[#111111]'
                          : 'bg-[#F7F7F5] border-[#DFDFDA] text-[#27272A] hover:border-[#111111]'
                      }`}
                    >
                      <div className="text-xs font-semibold">{vibe.label}</div>
                      <div className="text-[11px] text-[#52524E] mt-0.5 leading-snug">
                        {vibe.note}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-[#52524E] mb-2">
                2. Garment Focus
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-[#ECECE8] rounded-lg">
                {FOCUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedFocus(opt.id)}
                    className={`px-2 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate ${
                      selectedFocus === opt.id
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52524E] hover:text-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium text-[#52524E] mb-2">
                  3. Budget Tier
                </span>
                <div className="space-y-1.5">
                  {BUDGET_OPTIONS.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBudget(b.id)}
                      className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                        selectedBudget === b.id
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-[#F7F7F5] text-[#27272A] border-[#DFDFDA] hover:border-[#111111]'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#52524E] mb-2">
                  4. Drape Volume
                </span>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => setPreferredFit('extra-baggy')}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                      preferredFit === 'extra-baggy'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#F7F7F5] text-[#27272A] border-[#DFDFDA] hover:border-[#111111]'
                    }`}
                  >
                    Extra-Baggy Street Stack
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreferredFit('relaxed')}
                    className={`w-full text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                      preferredFit === 'relaxed'
                        ? 'bg-[#111111] text-white border-[#111111]'
                        : 'bg-[#F7F7F5] text-[#27272A] border-[#DFDFDA] hover:border-[#111111]'
                    }`}
                  >
                    Clean Relaxed Campus Fit
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Ranked Recommendations */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-[#52524E]">
                Top 3 Curated Matches for Your Vibe
              </span>
              <span className="text-xs font-mono text-[#52524E]">Instant Client Match</span>
            </div>

            <div className="space-y-3">
              {recommended.map(({ product, reason, suggestedSize }, idx) => (
                <div
                  key={product.id}
                  className="bg-white border border-[#DFDFDA] rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center hover:border-[#111111] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="w-full sm:w-32 aspect-[4/3] rounded-lg overflow-hidden bg-[#ECECE8] shrink-0 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${product.imageFilterClass || ''}`}
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#52524E]">
                      <span className="font-mono font-semibold text-[#1D4ED8]">
                        0{idx + 1}. Match
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{reason}</span>
                    </div>
                    <h3 className="text-base font-semibold text-[#111111] mt-1 truncate">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#52524E] mt-0.5">
                      Recommended Size:{' '}
                      <span className="font-mono font-medium text-[#111111]">{suggestedSize}</span>{' '}
                      · {product.shortNote}
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#ECECE8]">
                    <div className="text-right">
                      <span className="text-base font-semibold font-mono tabular-nums text-[#111111]">
                        ₹{product.price}
                      </span>
                      <span className="ml-1.5 text-xs font-mono tabular-nums text-[#71716B] line-through">
                        ₹{product.compareAtPrice}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        aria-label={`Inspect ${product.name}`}
                        className="p-2 rounded-lg border border-[#DFDFDA] text-[#111111] hover:bg-[#ECECE8] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, suggestedSize)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        Add ({suggestedSize})
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
