import { CINEMATIC_VIDEOS, type YouTubeVideoItem } from '../data/studioData';
import { SpotlightCarousel } from './SpotlightCarousel';

interface CinematicSlideProps {
  onPlayVideo: (video: YouTubeVideoItem) => void;
}

export function CinematicSlide({ onPlayVideo }: CinematicSlideProps) {
  return (
    <section
      aria-labelledby="cinematic-heading"
      className="min-h-[100svh] flex flex-col justify-center bg-[#080808] border-t border-[#262626] shadow-[0_-28px_72px_rgba(0,0,0,0.92)] pt-[calc(var(--mast)+0.75rem)] pb-[clamp(1.25rem,2.5vw,2.25rem)] overflow-x-clip"
    >
      <div className="wrap">
        <div className="relative z-20 flex items-end justify-between gap-8 mb-[clamp(0.65rem,1.2vw,1.1rem)] max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-1.5">
          <div>
            <div className="inline-flex items-center gap-[1em] font-mono text-[0.78rem] uppercase tracking-[0.14em] text-[#e6e6e6] mb-2">
              <span className="slashes" aria-hidden="true" />
              <span>Widescreen edits · {CINEMATIC_VIDEOS.length} films</span>
            </div>
            <h2
              id="cinematic-heading"
              className="font-display uppercase font-bold text-[clamp(2.7rem,4.5vw,5rem)] leading-[1.01] tracking-[-0.043em] -ml-[0.024em] max-[845px]:text-[2.6rem] max-[720px]:text-[clamp(2.2rem,9.6vw,3.1rem)]"
            >
              Cinematic films<span className="text-[#ff2c21]">.</span>
            </h2>
          </div>

          <p className="text-[0.96rem] text-[#bdbdbd] max-w-[38ch] leading-[1.45]">
            Commercial films, color grades, music videos and event edits shaped in widescreen 16:9.
          </p>
        </div>

        <SpotlightCarousel
          videos={CINEMATIC_VIDEOS}
          orientation="landscape"
          label="Cinematic films"
          testId="cinematic-carousel"
          onPlayVideo={onPlayVideo}
        />
      </div>
    </section>
  );
}
