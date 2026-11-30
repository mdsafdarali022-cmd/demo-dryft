import React, { useState } from 'react';
import { X, Ruler, Check } from 'lucide-react';
import { GarmentBlueprintSvg } from './GarmentBlueprintSvg';

interface SizeGuideModalProps {
  isOpen: boolean;
  initialTab?: 'jeans' | 'tees';
  onClose: () => void;
}

const JEANS_SIZES_IN = [
  { size: '28', waist: '28.5"', hip: '42.0"', thigh: '26.5"', outseam: '41.5"', hem: '21.0"' },
  { size: '30', waist: '30.5"', hip: '44.0"', thigh: '27.5"', outseam: '42.0"', hem: '21.5"' },
  { size: '32', waist: '32.5"', hip: '46.0"', thigh: '28.5"', outseam: '42.5"', hem: '22.0"' },
  { size: '34', waist: '34.5"', hip: '48.0"', thigh: '29.5"', outseam: '43.0"', hem: '22.5"' },
  { size: '36', waist: '36.5"', hip: '50.0"', thigh: '30.5"', outseam: '43.5"', hem: '23.0"' },
];

const JEANS_SIZES_CM = [
  { size: '28', waist: '72 cm', hip: '107 cm', thigh: '67 cm', outseam: '105 cm', hem: '53 cm' },
  { size: '30', waist: '77 cm', hip: '112 cm', thigh: '70 cm', outseam: '107 cm', hem: '55 cm' },
  { size: '32', waist: '83 cm', hip: '117 cm', thigh: '72 cm', outseam: '108 cm', hem: '56 cm' },
  { size: '34', waist: '88 cm', hip: '122 cm', thigh: '75 cm', outseam: '109 cm', hem: '57 cm' },
  { size: '36', waist: '93 cm', hip: '127 cm', thigh: '77 cm', outseam: '110 cm', hem: '58 cm' },
];

const TEE_SIZES_IN = [
  { size: 'XS', chest: '42.0"', shoulder: '20.5"', length: '27.0"', sleeve: '9.0"' },
  { size: 'S', chest: '44.0"', shoulder: '21.5"', length: '28.0"', sleeve: '9.5"' },
  { size: 'M', chest: '46.0"', shoulder: '22.5"', length: '29.0"', sleeve: '10.0"' },
  { size: 'L', chest: '48.0"', shoulder: '23.5"', length: '30.0"', sleeve: '10.5"' },
  { size: 'XL', chest: '50.0"', shoulder: '24.5"', length: '31.0"', sleeve: '11.0"' },
  { size: 'XXL', chest: '52.0"', shoulder: '25.5"', length: '31.5"', sleeve: '11.5"' },
];

const TEE_SIZES_CM = [
  { size: 'XS', chest: '107 cm', shoulder: '52 cm', length: '69 cm', sleeve: '23 cm' },
  { size: 'S', chest: '112 cm', shoulder: '55 cm', length: '71 cm', sleeve: '24 cm' },
  { size: 'M', chest: '117 cm', shoulder: '57 cm', length: '74 cm', sleeve: '25 cm' },
  { size: 'L', chest: '122 cm', shoulder: '60 cm', length: '76 cm', sleeve: '27 cm' },
  { size: 'XL', chest: '127 cm', shoulder: '62 cm', length: '79 cm', sleeve: '28 cm' },
  { size: 'XXL', chest: '132 cm', shoulder: '65 cm', length: '80 cm', sleeve: '29 cm' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  initialTab = 'jeans',
  onClose,
}) => {
  const [tab, setTab] = useState<'jeans' | 'tees'>(initialTab);
  const [unit, setUnit] = useState<'in' | 'cm'>('in');
  const [heightCm, setHeightCm] = useState<number>(173);
  const [weightKg, setWeightKg] = useState<number>(65);
  const [drapePref, setDrapePref] = useState<'standard' | 'extra'>('standard');

  if (!isOpen) return null;

  // Deterministic fit calculator to minimize returns
  const computeRecommendedSizes = () => {
    // Estimated jeans waist based on weight & height index
    const bmiProxy = weightKg / Math.pow(heightCm / 100, 2);
    let jeanIdx = 1; // default 30
    if (weightKg < 56 && bmiProxy < 19.5) jeanIdx = 0; // 28
    else if (weightKg < 66) jeanIdx = 1; // 30
    else if (weightKg < 76) jeanIdx = 2; // 32
    else if (weightKg < 86) jeanIdx = 3; // 34
    else jeanIdx = 4; // 36

    if (drapePref === 'extra' && jeanIdx < 4) jeanIdx += 1;

    const jeanSizes = ['28', '30', '32', '34', '36'];
    const recommendedJean = jeanSizes[jeanIdx];

    let teeIdx = 2; // M
    if (heightCm < 165 && weightKg < 54) teeIdx = 0; // XS
    else if (heightCm < 172 && weightKg < 62) teeIdx = 1; // S
    else if (heightCm < 179 && weightKg < 73) teeIdx = 2; // M
    else if (heightCm < 185 && weightKg < 84) teeIdx = 3; // L
    else if (weightKg < 94) teeIdx = 4; // XL
    else teeIdx = 5; // XXL

    if (drapePref === 'extra' && teeIdx < 5) teeIdx += 1;
    const teeSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    const recommendedTee = teeSizes[teeIdx];

    return { recommendedJean, recommendedTee };
  };

  const { recommendedJean, recommendedTee } = computeRecommendedSizes();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-title"
    >
      <div className="bg-[#F7F7F5] border border-[#DFDFDA] rounded-xl w-full max-w-4xl overflow-hidden shadow-2xl my-auto">
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#DFDFDA]">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-[#1D4ED8]" />
            <h2 id="size-guide-title" className="text-lg font-semibold text-[#111111]">
              DRYFT Studio Size Guide & Fit Calculator
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="p-2 text-[#52524E] hover:text-[#111111] rounded-lg hover:bg-[#ECECE8] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
          {/* Interactive Fit Calculator */}
          <div className="bg-white border border-[#DFDFDA] rounded-lg p-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-base font-semibold text-[#111111]">
                  Zero-Return Fit Calculator
                </h3>
                <p className="text-sm text-[#52524E]">
                  Enter your height and weight for exact Mughalsarai studio sizing before you order.
                </p>
              </div>
              <div className="bg-[#ECECE8] px-4 py-2.5 rounded-lg flex items-center gap-4 shrink-0">
                <div>
                  <div className="text-xs text-[#52524E]">Baggy Jeans</div>
                  <div className="text-base font-semibold font-mono tabular-nums text-[#1D4ED8]">
                    Size {recommendedJean}
                  </div>
                </div>
                <div className="h-7 w-px bg-[#D4D4CE]" />
                <div>
                  <div className="text-xs text-[#52524E]">Boxy Tee</div>
                  <div className="text-base font-semibold font-mono tabular-nums text-[#1D4ED8]">
                    Size {recommendedTee}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#52524E] mb-1.5">
                  Height: <span className="font-mono tabular-nums text-[#111111]">{heightCm} cm</span> (
                  {Math.floor(heightCm / 30.48)}&apos;{Math.round((heightCm % 30.48) / 2.54)}&quot;)
                </label>
                <input
                  type="range"
                  min={152}
                  max={195}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-[#1D4ED8] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#52524E] mb-1.5">
                  Weight: <span className="font-mono tabular-nums text-[#111111]">{weightKg} kg</span>
                </label>
                <input
                  type="range"
                  min={42}
                  max={105}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-[#1D4ED8] cursor-pointer"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#52524E] mb-1.5">
                  Preferred Drape
                </span>
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#ECECE8] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setDrapePref('standard')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      drapePref === 'standard'
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52524E] hover:text-[#111111]'
                    }`}
                  >
                    Standard Baggy
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrapePref('extra')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      drapePref === 'extra'
                        ? 'bg-white text-[#111111] shadow-xs'
                        : 'text-[#52524E] hover:text-[#111111]'
                    }`}
                  >
                    Extra Loose
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Controls row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-lg">
              <button
                type="button"
                onClick={() => setTab('jeans')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  tab === 'jeans'
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#52524E] hover:text-[#111111]'
                }`}
              >
                Baggy Jeans
              </button>
              <button
                type="button"
                onClick={() => setTab('tees')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  tab === 'tees'
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#52524E] hover:text-[#111111]'
                }`}
              >
                Oversized Tees
              </button>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#ECECE8] rounded-lg">
              <button
                type="button"
                onClick={() => setUnit('in')}
                className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                  unit === 'in' ? 'bg-white text-[#111111]' : 'text-[#52524E]'
                }`}
              >
                Inches
              </button>
              <button
                type="button"
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 text-xs font-mono rounded-md transition-colors ${
                  unit === 'cm' ? 'bg-white text-[#111111]' : 'text-[#52524E]'
                }`}
              >
                CM
              </button>
            </div>
          </div>

          {/* Measurement Table + Technical Diagram */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 bg-white border border-[#DFDFDA] rounded-lg overflow-hidden">
              {tab === 'jeans' ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#ECECE8] text-xs text-[#52524E]">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Size</th>
                        <th className="py-3 px-4 font-semibold">Waist</th>
                        <th className="py-3 px-4 font-semibold">Hip</th>
                        <th className="py-3 px-4 font-semibold">Thigh</th>
                        <th className="py-3 px-4 font-semibold">Outseam</th>
                        <th className="py-3 px-4 font-semibold">Leg Hem</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFDFDA] font-mono tabular-nums text-xs sm:text-sm">
                      {(unit === 'in' ? JEANS_SIZES_IN : JEANS_SIZES_CM).map((row) => {
                        const isMatch = row.size === recommendedJean;
                        return (
                          <tr
                            key={row.size}
                            className={isMatch ? 'bg-[#EFF4FF] text-[#111111]' : 'text-[#27272A]'}
                          >
                            <td className="py-3 px-4 font-semibold flex items-center gap-1.5">
                              {row.size}
                              {isMatch && <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />}
                            </td>
                            <td className="py-3 px-4">{row.waist}</td>
                            <td className="py-3 px-4">{row.hip}</td>
                            <td className="py-3 px-4">{row.thigh}</td>
                            <td className="py-3 px-4">{row.outseam}</td>
                            <td className="py-3 px-4">{row.hem}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#ECECE8] text-xs text-[#52524E]">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Size</th>
                        <th className="py-3 px-4 font-semibold">Chest</th>
                        <th className="py-3 px-4 font-semibold">Shoulder</th>
                        <th className="py-3 px-4 font-semibold">Length</th>
                        <th className="py-3 px-4 font-semibold">Sleeve</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFDFDA] font-mono tabular-nums text-xs sm:text-sm">
                      {(unit === 'in' ? TEE_SIZES_IN : TEE_SIZES_CM).map((row) => {
                        const isMatch = row.size === recommendedTee;
                        return (
                          <tr
                            key={row.size}
                            className={isMatch ? 'bg-[#EFF4FF] text-[#111111]' : 'text-[#27272A]'}
                          >
                            <td className="py-3 px-4 font-semibold flex items-center gap-1.5">
                              {row.size}
                              {isMatch && <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />}
                            </td>
                            <td className="py-3 px-4">{row.chest}</td>
                            <td className="py-3 px-4">{row.shoulder}</td>
                            <td className="py-3 px-4">{row.length}</td>
                            <td className="py-3 px-4">{row.sleeve}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="p-4 border-t border-[#DFDFDA] bg-[#FAFAFA] text-xs text-[#52524E] space-y-1">
                <p>
                  <strong className="text-[#111111]">Fit Note:</strong> Our garments are pre-graded for an
                  oversized Gen Z drape. Pick your true size unless you want an ultra-puddle fit.
                </p>
                <p>
                  <strong className="text-[#111111]">Free Local Size Exchange:</strong> Same-day doorstep
                  exchange available across Mughalsarai (232101) and Chandauli.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#DFDFDA] rounded-lg p-4 flex items-center justify-center">
              <GarmentBlueprintSvg type={tab === 'jeans' ? 'wide-denim' : 'boxy-tee'} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
