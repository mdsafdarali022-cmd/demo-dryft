import React, { useEffect, useState } from 'react';
import { Play, Pause, Heart, Instagram, ExternalLink, ShoppingBag, Volume2, VolumeX } from 'lucide-react';
import { INSTAGRAM_URL } from '../data/storeData';
import { Product, VideoReel } from '../types';

interface VideoReelsSectionProps {
  reels: VideoReel[];
  products: Product[];
  onInspectProduct: (product: Product) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export const VideoReelsSection: React.FC<VideoReelsSectionProps> = ({
  reels,
  products,
  onInspectProduct,
  onAddToCart,
}) => {
  const [activeReelId, setActiveReelId] = useState<string>(reels[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progressSec, setProgressSec] = useState<number>(6);
  const [likedReels, setLikedReels] = useState<Record<string, boolean>>({});

  const activeReel = reels.find((r) => r.id === activeReelId) || reels[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgressSec((prev) => {
        if (prev + 1 >= activeReel.durationSec) {
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeReel.durationSec, activeReel.id]);

  const handleSelectReel = (reelId: string) => {
    setActiveReelId(reelId);
    setProgressSec(0);
    setIsPlaying(true);
  };

  const toggleLike = (id: string) => {
    setLikedReels((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const progressPct = Math.min(100, (progressSec / activeReel.durationSec) * 100);
  const activeStepIdx = Math.min(
    activeReel.stylingSteps.length - 1,
    Math.floor((progressSec / activeReel.durationSec) * activeReel.stylingSteps.length)
  );

  // Swap visual frame midway through the reel for authentic storyboard motion
  const showSecondaryFrame = progressPct > 48;
  const featuredProducts = activeReel.featuredProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  return (
    <section id="reels" className="py-16 border-t border-[#DFDFDA] bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8] mb-1.5">
              Instagram Video Feed · @dryft_studio
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#111111] text-balance">
              Creative process, fabric checks & styling reels
            </h2>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111111] hover:bg-[#27272A] text-white text-xs font-medium rounded-lg transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" />
            Follow @dryft_studio on Instagram
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Vertical 9:16 Active Reel Player */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-xl overflow-hidden bg-[#111111] border border-[#DFDFDA] shadow-lg select-none">
              {/* Animated Video Sequence Frame */}
              <img
                src={showSecondaryFrame ? activeReel.secondaryImage : activeReel.posterImage}
                alt={activeReel.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-all duration-700 ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              />

              {/* Measured readability scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45 pointer-events-none" />

              {/* Top Progress Bar & Controls */}
              <div className="absolute top-0 inset-x-0 p-3.5 space-y-2.5">
                <div className="w-full h-1 bg-white/25 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white transition-all duration-300 ease-linear"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-white">
                  <div className="text-xs font-medium">
                    <span>{activeReel.handle}</span>
                    <span className="mx-1.5 opacity-60">·</span>
                    <span className="opacity-85">{activeReel.category}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsMuted((m) => !m)}
                      aria-label={isMuted ? 'Unmute reel captions sound' : 'Mute reel'}
                      className="p-1.5 rounded-lg bg-black/40 hover:bg-black/60 text-white transition-colors"
                    >
                      {isMuted ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      aria-label={isPlaying ? 'Pause reel' : 'Play reel'}
                      className="p-1.5 rounded-lg bg-black/40 hover:bg-black/60 text-white transition-colors"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Center Play/Pause Tap Zone */}
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause video reel' : 'Play video reel'}
                className="absolute inset-x-0 top-16 bottom-36 flex items-center justify-center group"
              >
                {!isPlaying && (
                  <span className="w-14 h-14 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-xs">
                    <Play className="w-6 h-6 ml-0.5" />
                  </span>
                )}
              </button>

              {/* Bottom Caption & Timeline Step Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-4 text-white space-y-2.5">
                <div className="bg-black/55 backdrop-blur-xs border border-white/15 rounded-lg px-3 py-2 text-xs font-mono">
                  {activeReel.stylingSteps[activeStepIdx]}
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug text-white">
                      {activeReel.title}
                    </h3>
                    <p className="text-xs text-white/80 mt-0.5 font-mono tabular-nums">
                      0:{String(progressSec).padStart(2, '0')} / 0:
                      {String(activeReel.durationSec).padStart(2, '0')} · {activeReel.viewsLabel}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleLike(activeReel.id)}
                    aria-label="Like reel"
                    className="flex flex-col items-center gap-0.5 shrink-0 text-white hover:scale-105 transition-transform"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedReels[activeReel.id] ? 'fill-red-500 text-red-500' : 'text-white'
                      }`}
                    />
                    <span className="text-[11px] font-mono tabular-nums">
                      {activeReel.likesCount + (likedReels[activeReel.id] ? 1 : 0)}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Reel Selector Playlist + Creative Process Breakdown + Shop Featured Fit */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* Reel Playlist Grid */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#111111]">
                  Select Studio Reel ({reels.length} Episodes)
                </span>
                <span className="text-xs text-[#52524E]">
                  Click any clip to preview & shop the fit
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {reels.map((reel, idx) => {
                  const isActive = reel.id === activeReel.id;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => handleSelectReel(reel.id)}
                      className={`text-left p-3 rounded-xl border transition-colors flex items-center gap-3 ${
                        isActive
                          ? 'bg-[#EFF4FF] border-[#1D4ED8]'
                          : 'bg-[#F7F7F5] border-[#DFDFDA] hover:border-[#111111]'
                      }`}
                    >
                      <div className="w-14 h-20 rounded-lg overflow-hidden bg-[#111111] shrink-0 relative">
                        <img
                          src={reel.posterImage}
                          alt={reel.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white" />
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-mono text-[#52524E]">
                          0{idx + 1} · {reel.category}
                        </div>
                        <div className="text-sm font-semibold text-[#111111] mt-0.5 line-clamp-2 leading-snug">
                          {reel.title}
                        </div>
                        <div className="text-[11px] font-mono text-[#52524E] mt-1">
                          {reel.viewsLabel} · 0:{reel.durationSec}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Reel Notes & Scrubber */}
            <div className="bg-[#F7F7F5] border border-[#DFDFDA] rounded-xl p-5 space-y-4">
              <div>
                <div className="text-xs font-medium text-[#52524E] mb-1">
                  Styling Notes from Mughalsarai Studio
                </div>
                <p className="text-sm text-[#27272A] leading-relaxed">{activeReel.caption}</p>
              </div>

              <div className="space-y-1.5">
                {activeReel.stylingSteps.map((step, idx) => {
                  const jumpSec = Math.floor(
                    (idx / activeReel.stylingSteps.length) * activeReel.durationSec
                  );
                  return (
                    <button
                      key={step}
                      type="button"
                      onClick={() => {
                        setProgressSec(jumpSec);
                        setIsPlaying(true);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-colors ${
                        activeStepIdx === idx
                          ? 'bg-white text-[#1D4ED8] border border-[#1D4ED8]'
                          : 'text-[#52524E] hover:bg-white'
                      }`}
                    >
                      {step}
                    </button>
                  );
                })}
              </div>

              {/* Shop Featured Pieces */}
              <div className="pt-3 border-t border-[#DFDFDA]">
                <div className="text-xs font-semibold text-[#111111] mb-2.5">
                  Shop Pieces Featured in This Reel
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featuredProducts.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-[#DFDFDA] rounded-lg p-2.5 flex items-center gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onInspectProduct(item)}
                        className="w-14 h-12 rounded-md overflow-hidden bg-[#ECECE8] shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${item.imageFilterClass || ''}`}
                        />
                      </button>
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onInspectProduct(item)}
                          className="text-xs font-semibold text-[#111111] hover:underline truncate block w-full text-left"
                        >
                          {item.name}
                        </button>
                        <div className="text-xs font-mono tabular-nums text-[#52524E]">
                          ₹{item.price}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart(item, item.sizes[Math.min(2, item.sizes.length - 1)])
                        }
                        aria-label={`Add ${item.name} to bag`}
                        className="p-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white rounded-lg transition-colors shrink-0"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
