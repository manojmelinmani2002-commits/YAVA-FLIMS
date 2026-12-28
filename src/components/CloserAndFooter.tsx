import { STUDIO_EMAIL, type BriefFormat } from '../data/studioData';
import { YavaWordmark } from './Icons';

interface CloserAndFooterProps {
  onOpenBrief: (format: BriefFormat) => void;
}

export function CloserAndFooter({ onOpenBrief }: CloserAndFooterProps) {
  return (
    <div className="bg-[#090909] shadow-[0_-28px_72px_rgba(0,0,0,0.92)]">
      <section className="bg-[#ed271d] text-white py-[clamp(3rem,5vw,5.5rem)]">
        <div className="wrap flex items-center justify-between gap-8 max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-[1.55rem]">
          <div>
            <h2 className="font-display uppercase font-bold text-[clamp(3.16rem,4.7vw,5.65rem)] leading-[1.07] tracking-[-0.043em] -mt-[0.11em] -ml-[0.024em] max-[845px]:text-[2.95rem] max-[720px]:text-[clamp(2.65rem,10.9vw,3.6rem)]">
              Start with one reel.
            </h2>
            <p className="mt-[0.92em] text-[clamp(1rem,1.3vw,1.4rem)] leading-[1.55] tracking-[-0.012em] text-white max-w-[54ch] max-[720px]:max-w-[34ch]">
              $20 for a vertical edit up to 30 seconds, with one revision.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBrief('Trial reel · $20')}
            className="inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[#090909] text-white font-bold text-[1.1rem] max-[720px]:text-[1rem] leading-[1.1] tracking-[-0.027em] min-w-[12rem] max-[720px]:min-w-0 min-h-[3.45rem] max-[720px]:min-h-[3.1rem] px-[1.7rem] py-[0.875rem] rounded-[5px] transition-colors duration-200 hover:bg-white hover:text-[#090909] active:scale-[0.97]"
          >
            Get my trial reel
          </button>
        </div>
      </section>

      <footer className="wrap py-[2.45rem] flex items-center justify-between gap-[1.15rem] max-[720px]:grid max-[720px]:grid-cols-[1fr_auto] max-[720px]:gap-[1.7rem] max-[720px]:py-8">
        <a
          href="#top"
          aria-label="YAVA home"
          className="block w-[6rem] text-[#f7f7f4] transition-opacity duration-200 hover:opacity-75"
        >
          <YavaWordmark />
        </a>
        <div className="flex items-center gap-6 max-[720px]:row-start-2 max-[720px]:col-span-full">
          <a
            href="#contact"
            className="text-[0.95rem] text-[#bdbdbd] transition-colors duration-150 hover:text-[#ff2c21]"
          >
            Contact
          </a>
          <a
            href={`mailto:${STUDIO_EMAIL}`}
            className="text-[0.95rem] text-[#bdbdbd] transition-colors duration-150 hover:text-[#ff2c21]"
          >
            Email the studio
          </a>
        </div>
        <a
          href="#top"
          className="text-[0.95rem] text-[#f7f7f4] transition-colors duration-150 hover:text-[#ff2c21]"
        >
          Back to top
        </a>
      </footer>
    </div>
  );
}
