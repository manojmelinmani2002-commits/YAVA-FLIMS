import { REELS_SHOWCASE_VIDEOS, type YouTubeVideoItem } from '../data/studioData';
import { SpotlightCarousel } from './SpotlightCarousel';

interface ReelsSlideProps {
  onPlayVideo: (video: YouTubeVideoItem) => void;
}

export function ReelsSlide({ onPlayVideo }: ReelsSlideProps) {
  return (
    <section
      aria-labelledby="reels-heading"
      className="min-h-[100svh] flex flex-col justify-center bg-[#060606] border-t border-[#262626] shadow-[0_-28px_72px_rgba(0,0,0,0.92)] pt-[calc(var(--mast)+0.75rem)] pb-[clamp(1.25rem,2.5vw,2.25rem)] overflow-x-clip"
    >
      <div className="wrap">
        <div className="relative z-20 flex items-end justify-between gap-8 mb-[clamp(0.65rem,1.2vw,1.1rem)] max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-1.5">
          <div>
            <div className="inline-flex items-center gap-[1em] font-mono text-[0.78rem] uppercase tracking-[0.14em] text-[#e6e6e6] mb-2">
              <span className="slashes" aria-hidden="true" />
              <span>Full showcase · {REELS_SHOWCASE_VIDEOS.length} edits</span>
            </div>
            <h2
              id="reels-heading"
              className="font-display uppercase font-bold text-[clamp(2.7rem,4.5vw,5rem)] leading-[1.01] tracking-[-0.043em] -ml-[0.024em] max-[845px]:text-[2.6rem] max-[720px]:text-[clamp(2.2rem,9.6vw,3.1rem)]"
            >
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
