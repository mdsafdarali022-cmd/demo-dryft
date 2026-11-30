import React, { useState } from 'react';
import { X, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Ruler, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { GarmentBlueprintSvg } from './GarmentBlueprintSvg';

interface ProductDetailModalProps {
  product: Product | null;
  allProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
  onOpenSizeGuide: (tab: 'jeans' | 'tees') => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  allProducts,
  onSelectProduct,
  onClose,
  onAddToCart,
  onOpenSizeGuide,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [galleryMode, setGalleryMode] = useState<'photo' | 'blueprint'>('photo');
  const [isZoomed, setIsZoomed] = useState(false);
  const [panOrigin, setPanOrigin] = useState({ x: 50, y: 50 });

  if (!product) return null;

  const activeSize =
    selectedSize && product.sizes.includes(selectedSize)
      ? selectedSize
      : product.sizes[Math.min(2, product.sizes.length - 1)];

  const currentIdx = allProducts.findIndex((p) => p.id === product.id);
  const handlePrev = () => {
    const prevIdx = (currentIdx - 1 + allProducts.length) % allProducts.length;
    setSelectedSize('');
    setIsZoomed(false);
    onSelectProduct(allProducts[prevIdx]);
  };
  const handleNext = () => {
    const nextIdx = (currentIdx + 1) % allProducts.length;
    setSelectedSize('');
    setIsZoomed(false);
    onSelectProduct(allProducts[nextIdx]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPanOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const discountPct = Math.round(
    ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div className="bg-[#F7F7F5] border border-[#DFDFDA] rounded-xl w-full max-w-5xl overflow-hidden shadow-2xl my-auto">
        {/* Top bar inside high-res gallery */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-[#DFDFDA]">
          <div className="flex items-center gap-3 text-xs font-mono text-[#52524E]">
            <span>{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span>
              {currentIdx + 1} / {allProducts.length} in High-Res Gallery
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous garment"
              className="p-2 rounded-lg border border-[#DFDFDA] bg-white hover:bg-[#ECECE8] text-[#111111] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next garment"
              className="p-2 rounded-lg border border-[#DFDFDA] bg-white hover:bg-[#ECECE8] text-[#111111] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product gallery"
              className="p-2 rounded-lg text-[#52524E] hover:text-[#111111] hover:bg-[#ECECE8] transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[84vh] overflow-y-auto">
          {/* Left: High-Resolution Gallery Viewer */}
          <div className="lg:col-span-7 bg-[#ECECE8] p-4 sm:p-6 flex flex-col justify-between">
            <div
              onMouseMove={handleMouseMove}
              onClick={() => galleryMode === 'photo' && setIsZoomed((z) => !z)}
              className={`relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-white border border-[#DFDFDA] ${
                galleryMode === 'photo'
                  ? isZoomed
                    ? 'cursor-zoom-out'
                    : 'cursor-zoom-in'
                  : ''
              }`}
            >
              {galleryMode === 'photo' ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  style={
                    isZoomed
                      ? {
                          transform: 'scale(2.1)',
                          transformOrigin: `${panOrigin.x}% ${panOrigin.y}%`,
                        }
                      : undefined
                  }
                  className={`w-full h-full object-cover transition-transform duration-200 ease-out ${
                    product.imageFilterClass || ''
                  }`}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-4 bg-[#F2F2EE]">
                  <GarmentBlueprintSvg type={product.flatPatternType} />
                </div>
              )}

              {galleryMode === 'photo' && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomed((z) => !z);
                  }}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 border border-[#DFDFDA] rounded-lg text-xs font-medium text-[#111111] shadow-sm hover:bg-white transition-colors"
                >
                  {isZoomed ? (
                    <>
                      <ZoomOut className="w-3.5 h-3.5" /> Reset Zoom
                    </>
                  ) : (
                    <>
                      <ZoomIn className="w-3.5 h-3.5" /> Inspect Fabric (2.1x)
                    </>
                  )}
                </button>
              )}
            </div>

            {/* View Switcher & Thumbnail Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
              <div className="inline-flex items-center gap-1 p-1 bg-white border border-[#DFDFDA] rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setGalleryMode('photo');
                    setIsZoomed(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    galleryMode === 'photo'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#52524E] hover:text-[#111111]'
                  }`}
                >
                  Studio High-Res
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGalleryMode('blueprint');
                    setIsZoomed(false);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    galleryMode === 'blueprint'
                      ? 'bg-[#111111] text-white'
                      : 'text-[#52524E] hover:text-[#111111]'
                  }`}
                >
                  Cut & Proportions
                </button>
              </div>

              <span className="text-xs text-[#52524E]">
                Click image to toggle high-res fabric loupe
              </span>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5 bg-white p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#DFDFDA]">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#52524E] mb-1.5">
                  <span>{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.colorName}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#15803D] font-medium">In Stock</span>
                </div>
                <h2 id="pdp-title" className="text-2xl font-semibold text-[#111111] leading-snug">
                  {product.name}
                </h2>
                <div className="flex items-baseline gap-3 mt-2.5">
                  <span className="text-2xl font-semibold font-mono tabular-nums text-[#111111]">
                    ₹{product.price}
                  </span>
                  <span className="text-sm font-mono tabular-nums text-[#71716B] line-through">
                    ₹{product.compareAtPrice}
                  </span>
                  <span className="text-xs font-medium text-[#1D4ED8]">
                    Student Price ({discountPct}% off mall MRP)
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#3F3F3B] leading-relaxed">{product.description}</p>

              {/* Size Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#111111]">
                    Select Size: <span className="font-mono text-[#1D4ED8]">{activeSize}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSizeGuide(product.category === 'tees' ? 'tees' : 'jeans')
                    }
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Size Guide & Calculator
                  </button>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = activeSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`py-2.5 text-xs font-mono font-medium rounded-lg border transition-colors whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#111111] text-white border-[#111111]'
                            : 'bg-[#F7F7F5] text-[#111111] border-[#DFDFDA] hover:border-[#111111]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technical Specs */}
              <div className="border-t border-[#DFDFDA] pt-4 space-y-2 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#52524E]">Fabric</span>
                  <span className="text-[#111111] font-medium text-right">
                    {product.specs.fabric}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#52524E]">Silhouette</span>
                  <span className="text-[#111111] font-medium text-right">{product.specs.fit}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#52524E]">Origin</span>
                  <span className="text-[#111111] font-medium text-right">
                    {product.specs.origin}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#52524E]">Wash Care</span>
                  <span className="text-[#111111] font-medium text-right">
                    {product.specs.washCare}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#DFDFDA] space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeSize);
                  onClose();
                }}
                className="w-full py-3.5 px-5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-medium text-sm rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag — ₹{product.price}
              </button>
              <p className="text-xs text-center text-[#52524E]">
                UPI & Zero-Fee Cash on Delivery in Mughalsarai (232101) & Chandauli
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
