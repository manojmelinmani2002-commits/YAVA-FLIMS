import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import type { YouTubeVideoItem } from '../data/studioData';
import { getCircularOffset, wrapCarouselIndex } from '../utils/studioLogic';
import { PlayIcon } from './Icons';

interface SpotlightCarouselProps {
  videos: YouTubeVideoItem[];
  orientation: 'portrait' | 'landscape';
  label: string;
  testId: string;
  onPlayVideo: (video: YouTubeVideoItem) => void;
}

interface CardThumbProps {
  video: YouTubeVideoItem;
}

function CardThumb({ video }: CardThumbProps) {
  const [imgSrc, setImgSrc] = useState(video.thumbnail);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#231010] via-[#121212] to-[#080808] p-4 text-center font-display uppercase text-xl text-white/80"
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
      className="absolute inset-0 w-full h-full object-cover select-none"
    />
  );
}

/**
 * 3D coverflow / spotlight carousel.
 * The active selected clip comes forward in full color and scale with subtle
 * 3D mouse-tilt hover feedback, while every other clip recedes smaller in
 * monochrome grayscale into the dark stage.
 */
export function SpotlightCarousel({
  videos,
  orientation,
  label,
  testId,
  onPlayVideo,
}: SpotlightCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredOffset, setHoveredOffset] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const pointerStartX = useRef<number | null>(null);

  const total = videos.length;
  const isPortrait = orientation === 'portrait';
  const activeVideo = videos[activeIndex] ?? videos[0];

  const step = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => wrapCarouselIndex(prev + delta, total));
      setTilt({ rx: 0, ry: 0 });
    },
    [total]
  );

  const selectIndex = useCallback(
    (nextIndex: number) => {
      setActiveIndex(wrapCarouselIndex(nextIndex, total));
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
    } else if (e.key === 'Enter' || e.key === ' ') {
      if ((e.target as HTMLElement).getAttribute('data-spotlight-stage') === 'true') {
        e.preventDefault();
        if (activeVideo) onPlayVideo(activeVideo);
      }
    }
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) > 48) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const handleActiveMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  return (
    <div
      data-testid={testId}
      data-active-index={activeIndex}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      data-spotlight-stage="true"
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative w-full focus:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded-[8px]"
    >
      {/* Soft spotlight glow behind active colored clip (fades seamlessly to transparent) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(ellipse_50%_62%_at_50%_46%,rgba(255,44,33,0.16)_0%,rgba(255,44,33,0.04)_42%,transparent_72%)]"
      />

      {/* 3D Perspective Stage */}
      <div
        className={`relative z-10 flex items-center justify-center overflow-hidden ${
          isPortrait
            ? 'h-[clamp(300px,45svh,420px)]'
            : 'h-[clamp(240px,46svh,430px)]'
        }`}
        style={{ perspective: '1300px', transformStyle: 'preserve-3d' }}
      >
        {videos.map((video, index) => {
          const offset = getCircularOffset(index, activeIndex, total);
          const abs = Math.abs(offset);
          const isActive = offset === 0;
          const isVisible = abs <= (isPortrait ? 2 : 1);
          const isHovered = hoveredOffset === index;

          // 3D hourglass / coverflow geometry
          const translateXPercent = isPortrait
            ? offset * (abs === 1 ? 82 : 142)
            : offset * 76;
          const translateZ = isActive ? 90 : abs === 1 ? -110 : -240;
          const rotateY = isActive
            ? tilt.ry
            : offset < 0
              ? Math.min(46, 28 + (abs - 1) * 14)
              : Math.max(-46, -28 - (abs - 1) * 14);
          const rotateX = isActive ? tilt.rx : 0;
          const scale = isActive
            ? isHovered
              ? 1.03
              : 1
            : abs === 1
              ? isHovered
                ? 0.81
                : 0.74
              : isHovered
                ? 0.62
                : 0.56;

          const opacity = !isVisible ? 0 : isActive ? 1 : abs === 1 ? (isHovered ? 0.92 : 0.76) : 0.42;
          const filter = isActive
            ? 'grayscale(0) brightness(1) contrast(1.03)'
            : abs === 1
              ? isHovered
                ? 'grayscale(0.65) brightness(0.68) contrast(1.08)'
                : 'grayscale(1) brightness(0.4) contrast(1.12)'
              : 'grayscale(1) brightness(0.24) contrast(1.15)';

          return (
            <button
              key={video.id}
              type="button"
              data-testid={`${testId}-card-${index}`}
              data-active={isActive ? 'true' : 'false'}
              data-offset={offset}
              aria-label={
                isActive
                  ? `Play ${video.title}, ${video.categoryLabel}`
                  : `Select ${video.title}, ${video.categoryLabel}`
              }
              aria-current={isActive ? 'true' : undefined}
              tabIndex={isVisible ? 0 : -1}
              onMouseEnter={() => setHoveredOffset(index)}
              onMouseLeave={() => {
                setHoveredOffset(null);
                if (isActive) setTilt({ rx: 0, ry: 0 });
              }}
              onMouseMove={isActive ? handleActiveMouseMove : undefined}
              onClick={() => {
                if (isActive) {
                  onPlayVideo(video);
                } else {
                  selectIndex(index);
                }
              }}
              style={{
                zIndex: isActive ? 30 : 20 - abs * 4,
                opacity,
                filter,
                pointerEvents: isVisible ? 'auto' : 'none',
                transform: `translate3d(${translateXPercent}%, 0, ${translateZ}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(${scale})`,
                transition:
                  isActive && hoveredOffset === index && (tilt.rx !== 0 || tilt.ry !== 0)
                    ? 'transform 0.12s ease-out, filter 0.48s ease, opacity 0.48s ease, box-shadow 0.35s ease'
                    : 'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), filter 0.55s ease, opacity 0.5s ease, box-shadow 0.4s ease',
              }}
              className={`group absolute overflow-hidden rounded-[8px] bg-[#0d0d0d] text-left will-change-transform ${
                isPortrait
                  ? 'h-[84%] aspect-[9/16]'
                  : 'w-[min(64vw,590px)] max-[640px]:w-[82vw] aspect-video'
              } ${
                isActive
                  ? 'ring-1 ring-white/45 shadow-[0_28px_72px_rgba(0,0,0,0.92),0_0_42px_rgba(255,44,33,0.18)]'
                  : 'ring-1 ring-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.8)]'
              }`}
            >
              <CardThumb video={video} />

              {/* Bottom editorial scrim */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent"
              />

              {/* Active card play badge & crisp red corner mark */}
              {isActive ? (
                <>
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-[3px] bg-black/75 border border-white/15 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#f7f7f4]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff2c21]" />
                    {video.durationLabel}
                  </span>

                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center w-[58px] h-[58px] rounded-full border border-white/95 bg-black/45 text-white backdrop-blur-[2px] transition-all duration-200 group-hover:scale-110 group-hover:bg-[#ff2c21] group-hover:border-[#ff2c21]">
                      <PlayIcon className="w-[38%] h-[38%] ml-[3px]" />
                    </span>
                  </span>
                </>
              ) : (
                <span className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-white/80">
                  <span className="font-mono text-[0.7rem] uppercase tracking-[0.09em] truncate">
                    {video.title}
                  </span>
                </span>
              )}
            </button>
          );
        })}

        {/* Left & Right Stage Arrows */}
        <button
          type="button"
          data-testid={`${testId}-prev`}
          aria-label={`Previous ${isPortrait ? 'reel' : 'film'}`}
          onClick={() => step(-1)}
          className="absolute left-[clamp(4px,2vw,28px)] top-1/2 -translate-y-1/2 z-40 inline-flex items-center justify-center w-12 h-12 max-[640px]:w-10 max-[640px]:h-10 rounded-full bg-black/75 border border-white/30 text-white backdrop-blur-sm transition-all duration-200 hover:bg-[#ff2c21] hover:border-[#ff2c21] hover:scale-105 active:scale-95"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          data-testid={`${testId}-next`}
          aria-label={`Next ${isPortrait ? 'reel' : 'film'}`}
          onClick={() => step(1)}
          className="absolute right-[clamp(4px,2vw,28px)] top-1/2 -translate-y-1/2 z-40 inline-flex items-center justify-center w-12 h-12 max-[640px]:w-10 max-[640px]:h-10 rounded-full bg-black/75 border border-white/30 text-white backdrop-blur-sm transition-all duration-200 hover:bg-[#ff2c21] hover:border-[#ff2c21] hover:scale-105 active:scale-95"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Selected clip caption, Watch action, and dot rail */}
      {activeVideo && (
        <div className="relative z-10 mt-3.5 flex flex-col items-center text-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <h3
              data-testid={`${testId}-active-title`}
              className="font-display uppercase font-bold text-[clamp(1.45rem,2.3vw,2.1rem)] leading-none tracking-[-0.03em] text-[#f7f7f4]"
            >
              {activeVideo.title}
            </h3>
            <span className="text-[#ff2c21] font-mono text-[0.78rem] uppercase tracking-[0.1em]">
              {activeVideo.categoryLabel}
            </span>
          </div>

          <p className="text-[0.95rem] text-[#bdbdbd] max-w-[46ch] leading-[1.45]">
            {activeVideo.line}
          </p>

          <div className="mt-0.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => onPlayVideo(activeVideo)}
              className="inline-flex items-center gap-2.5 bg-[#dd2018] text-white font-bold text-[0.92rem] tracking-[-0.015em] min-h-[42px] px-5 py-2 rounded-[5px] transition-all duration-150 hover:bg-[#ff352a] active:scale-[0.97]"
            >
              <PlayIcon className="w-3.5 h-3.5" />
              <span>Watch clip</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5" role="tablist" aria-label={`Choose ${label}`}>
              {videos.map((v, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={v.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Spotlight ${v.title}`}
                    onClick={() => selectIndex(idx)}
                    className={`h-[3px] rounded-full transition-all duration-300 ${
                      selected
                        ? 'w-7 bg-[#ff2c21]'
                        : 'w-2 bg-white/25 hover:bg-white/60'
                    }`}
                  />
                );
              })}
              <span className="ml-2 font-mono tabular-nums text-[0.76rem] text-[#9e9e9e]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
