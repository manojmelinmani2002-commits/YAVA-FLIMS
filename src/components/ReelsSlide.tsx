import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import { useCallback, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { REELS_SHOWCASE_VIDEOS, type YouTubeVideoItem } from '../data/studioData';
import { wrapCarouselIndex } from '../utils/studioLogic';
import { PlayIcon } from './Icons';
import { SpotlightCarousel } from './SpotlightCarousel';

interface ReelsSlideProps {
  onPlayVideo: (video: YouTubeVideoItem) => void;
}

interface ReelThumbProps {
  video: YouTubeVideoItem;
  className?: string;
}

function ReelThumb({ video, className = '' }: ReelThumbProps) {
  const [imgSrc, setImgSrc] = useState(video.thumbnail);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#231010] via-[#121212] to-[#080808] p-3 text-center font-display uppercase text-sm text-white/80 ${className}`}
      >
        {video.title}
      </span>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={video.rawTitle}
      loading="lazy"
      decoding="async"
      draggable={false}
      referrerPolicy="no-referrer"
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth <= 120) {
          if (imgSrc !== video.fallbackThumbnail) {
            setImgSrc(video.fallbackThumbnail);
          } else {
            setFailed(true);
          }
        }
      }}
      onError={() => {
        if (imgSrc !== video.fallbackThumbnail) {
          setImgSrc(video.fallbackThumbnail);
        } else {
          setFailed(true);
        }
      }}
      className={`absolute inset-0 w-full h-full object-cover select-none ${className}`}
    />
  );
}

const DESKTOP_INITIAL_SIDE_COUNT = 6; // 3 and 3

export function ReelsSlide({ onPlayVideo }: ReelsSlideProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showAllReels, setShowAllReels] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const total = REELS_SHOWCASE_VIDEOS.length;
  const activeVideo = REELS_SHOWCASE_VIDEOS[activeIndex] ?? REELS_SHOWCASE_VIDEOS[0];

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => wrapCarouselIndex(prev + delta, total));
      setTilt({ rx: 0, ry: 0 });
    },
    [total]
  );

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  const handlePreviewMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  // All reels except the currently spotlighted one, shown small & monochrome on the left (desktop)
  const sideReels = REELS_SHOWCASE_VIDEOS.map((video, index) => ({ video, index })).filter(
    ({ index }) => index !== activeIndex
  );
  const visibleSideReels = showAllReels
    ? sideReels
    : sideReels.slice(0, DESKTOP_INITIAL_SIDE_COUNT);
  const hiddenCount = Math.max(0, sideReels.length - DESKTOP_INITIAL_SIDE_COUNT);

  return (
    <section
      aria-labelledby="reels-heading"
      className="min-h-[100svh] flex flex-col justify-center bg-[#060606] border-t border-[#262626] shadow-[0_-28px_72px_rgba(0,0,0,0.92)] pt-[calc(var(--mast)+0.65rem)] pb-[clamp(1.25rem,2.4vw,2rem)] overflow-x-clip"
    >
      {/* Desktop-only asymmetric split sharing exact .wrap alignment with every other slide */}
      <div
        data-testid="reels-desktop-split"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="wrap hidden min-[1024px]:grid grid-cols-[minmax(0,490px)_auto] justify-between items-center gap-10 lg:gap-14 xl:gap-20 min-[1280px]:pr-4 xl:pr-6 focus:outline-none"
      >
        {/* LEFT COLUMN: Heading and 3x2 small B&W grid + View more */}
        <div className="flex flex-col gap-5 min-w-0">
          <div>
            <div className="inline-flex items-center gap-[1em] font-mono text-[0.78rem] uppercase tracking-[0.14em] text-[#e6e6e6] mb-1.5">
              <span className="slashes" aria-hidden="true" />
              <span>Full showcase · {total} edits</span>
            </div>
            <h2
              id="reels-heading"
              className="font-display uppercase font-bold text-[clamp(2.4rem,3.4vw,3.95rem)] leading-[0.98] tracking-[-0.043em] -ml-[0.024em]"
            >
              Scroll-stopping <span className="text-[#ff2c21]">reels</span>.
            </h2>
          </div>

          {/* Small 3x2 monochrome selector grid on the left side */}
          <div>
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#8f8f8f]">
                Select any reel to preview in color
              </span>
              {hiddenCount > 0 && (
                <button
                  type="button"
                  data-testid="reels-desktop-view-more"
                  aria-expanded={showAllReels}
                  onClick={() => setShowAllReels((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#161616] border border-white/20 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#f7f7f4] hover:border-[#ff2c21] hover:text-[#ff6b63] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{showAllReels ? 'Show less' : `View more (+${hiddenCount})`}</span>
                  {showAllReels ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>

            <div
              data-testid="reels-desktop-small-grid"
              className="grid grid-cols-3 gap-2.5 w-full"
            >
              {visibleSideReels.map(({ video, index }) => (
                <button
                  key={video.id}
                  type="button"
                  data-testid={`reels-desktop-thumb-${index}`}
                  aria-label={`Preview ${video.title}, ${video.categoryLabel}`}
                  onClick={() => {
                    setActiveIndex(index);
                    setTilt({ rx: 0, ry: 0 });
                  }}
                  className="group relative h-[clamp(142px,20.5svh,192px)] overflow-hidden rounded-[6px] bg-[#121212] ring-1 ring-white/12 text-left transition-all duration-300 hover:ring-[#ff2c21]/80 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
                >
                  <ReelThumb
                    video={video}
                    className="grayscale brightness-[0.5] contrast-[1.12] transition-all duration-300 group-hover:grayscale-[0.15] group-hover:brightness-[0.9] group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/88 via-black/15 to-transparent"
                  />
                  <span className="absolute top-1.5 left-1.5 font-mono text-[0.62rem] tabular-nums text-white/65">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute inset-x-2.5 bottom-2 text-[0.68rem] font-mono uppercase tracking-[0.06em] leading-[1.18] text-white/88 group-hover:text-white line-clamp-2">
                    {video.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT GROUP: Larger active reel text paired tightly with the big full-color preview */}
        {activeVideo && (
          <div className="flex items-center gap-6 lg:gap-7 xl:gap-8 shrink-0">
            <div
              data-testid="reels-desktop-active-info"
              className="flex flex-col justify-center gap-3.5 w-[clamp(220px,20.5vw,296px)] min-w-0 border-l border-white/15 pl-6 lg:pl-7 py-2"
            >
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.78rem] uppercase tracking-[0.12em]">
                <span
                  data-testid="reels-desktop-counter"
                  className="tabular-nums text-white/70"
                >
                  {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-[#ff2c21]">{activeVideo.categoryLabel}</span>
              </div>

              <h3
                data-testid="reels-desktop-active-title"
                className="font-display uppercase font-bold text-[clamp(2rem,2.75vw,2.75rem)] leading-[0.95] tracking-[-0.032em] text-[#f7f7f4]"
              >
                {activeVideo.title}
              </h3>

              <p className="text-[1rem] text-[#c7c7c7] leading-[1.5] max-w-[26ch]">
                {activeVideo.line}
              </p>

              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onPlayVideo(activeVideo)}
                  className="inline-flex items-center gap-2.5 bg-[#dd2018] text-white font-bold text-[0.96rem] tracking-[-0.015em] min-h-[44px] px-5.5 py-2.5 rounded-[5px] transition-all duration-150 hover:bg-[#ff352a] active:scale-[0.97] whitespace-nowrap"
                >
                  <PlayIcon className="w-4 h-4" />
                  <span>Watch clip</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-testid="reels-desktop-prev"
                    aria-label="Previous reel"
                    onClick={() => step(-1)}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#141414] border border-white/25 text-white transition-all duration-150 hover:bg-[#ff2c21] hover:border-[#ff2c21] active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    data-testid="reels-desktop-next"
                    aria-label="Next reel"
                    onClick={() => step(1)}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#141414] border border-white/25 text-white transition-all duration-150 hover:bg-[#ff2c21] hover:border-[#ff2c21] active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div
              className="relative flex items-center justify-center shrink-0"
              style={{ perspective: '1200px' }}
            >
              {/* Subtle crimson spotlight glow behind the active right-side preview */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-12 -z-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgba(255,44,33,0.22)_0%,rgba(255,44,33,0.06)_48%,transparent_76%)]"
              />

              <button
                key={activeVideo.id}
                type="button"
                data-testid="reels-desktop-spotlight"
                aria-label={`Play ${activeVideo.title}, ${activeVideo.categoryLabel}`}
                onMouseMove={handlePreviewMove}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                onClick={() => onPlayVideo(activeVideo)}
                style={{
                  transform: `rotateY(${tilt.ry}deg) rotateX(${tilt.rx}deg)`,
                  transition:
                    tilt.rx !== 0 || tilt.ry !== 0
                      ? 'transform 0.12s ease-out, box-shadow 0.3s ease'
                      : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease',
                }}
                className="group relative z-10 h-[min(72svh,640px)] aspect-[9/16] overflow-hidden rounded-[10px] bg-[#0d0d0d] ring-1 ring-white/40 shadow-[0_32px_84px_rgba(0,0,0,0.94),0_0_48px_rgba(255,44,33,0.22)] animate-[yavaFlipOpen_0.4s_cubic-bezier(0.22,1,0.36,1)]"
              >
                <ReelThumb video={activeVideo} />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/78 via-transparent to-black/20"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-black/75 border border-white/15 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-[#f7f7f4]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff2c21]" />
                  {activeVideo.durationLabel}
                </span>

                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-[76px] h-[76px] rounded-full border border-white/95 bg-black/45 text-white backdrop-blur-[2px] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#ff2c21] group-hover:border-[#ff2c21]">
                    <PlayIcon className="w-[38%] h-[38%] ml-[4px]" />
                  </span>
                </span>

                <span className="absolute inset-x-4 bottom-4 flex flex-col gap-0.5 text-left">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#ff6b63]">
                    {String(activeIndex + 1).padStart(2, '0')} · {activeVideo.categoryLabel}
                  </span>
                  <span className="font-display uppercase font-bold text-[1.5rem] leading-[1.05] text-white tracking-[-0.02em]">
                    {activeVideo.title}
                  </span>
                </span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile & Tablet (< 1024px): keep centered 3D spotlight carousel intact */}
      <div className="wrap min-[1024px]:hidden">
        <div className="relative z-20 flex flex-col items-start gap-1.5 mb-[clamp(0.65rem,1.2vw,1.1rem)]">
          <div>
            <div className="inline-flex items-center gap-[1em] font-mono text-[0.78rem] uppercase tracking-[0.14em] text-[#e6e6e6] mb-2">
              <span className="slashes" aria-hidden="true" />
              <span>Full showcase · {total} edits</span>
            </div>
            <h2 className="font-display uppercase font-bold text-[clamp(2.2rem,9.6vw,3.1rem)] leading-[1.01] tracking-[-0.043em] -ml-[0.024em]">
              Scroll-stopping <span className="text-[#ff2c21]">reels</span>.
            </h2>
          </div>

          <p className="text-[0.96rem] text-[#bdbdbd] max-w-[36ch] leading-[1.45]">
            Use the arrows or click any side reel to bring it forward in full color, then click again to watch.
          </p>
        </div>

        <SpotlightCarousel
          videos={REELS_SHOWCASE_VIDEOS}
          orientation="portrait"
          label="Scroll-stopping reels"
          testId="reels-carousel"
          onPlayVideo={onPlayVideo}
        />
      </div>
    </section>
  );
}
