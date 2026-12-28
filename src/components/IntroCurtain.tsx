import { useEffect, useState } from 'react';
import { YavaWordmark } from './Icons';

interface IntroCurtainProps {
  onComplete?: () => void;
}

export function IntroCurtain({ onComplete }: IntroCurtainProps) {
  const [phase, setPhase] = useState<'hold' | 'split' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const params = new URLSearchParams(window.location.search);
    if (params.get('skipIntro') === '1' || params.get('autostart') === '1') {
      return 'done';
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done';
    }
    return 'hold';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.();
      return;
    }

    if (phase === 'hold') {
      const holdTimer = window.setTimeout(() => setPhase('split'), 950);
      return () => window.clearTimeout(holdTimer);
    }

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 950);
    return () => window.clearTimeout(doneTimer);
  }, [phase, onComplete]);

  useEffect(() => {
    if (phase === 'hold') {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    document.body.style.overflow = '';
  }, [phase]);

  if (phase === 'done') return null;

  const isSplitting = phase === 'split';

  return (
    <div
      data-testid="intro-curtain"
      aria-label="YAVA opening intro"
      onClick={() => setPhase('split')}
      className="fixed inset-0 z-[90] overflow-hidden cursor-pointer select-none"
    >
      {/* Upper cut half — slides upward from the horizontal center seam */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-[#060606] transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          isSplitting ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="relative w-screen h-[100dvh] flex flex-col items-center justify-center px-6">
          {/* Top corner viewfinder frame ticks */}
          <div className="relative w-[min(86vw,780px)] h-[min(46dvh,380px)] flex flex-col items-center justify-center">
            <span aria-hidden="true" className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-[#ff2c21]" />
            <span aria-hidden="true" className="absolute top-0 right-0 w-7 h-7 border-t-2 border-r-2 border-[#ff2c21]" />
            <div className="w-[min(70vw,540px)] text-[#f7f7f4]">
              <YavaWordmark />
            </div>
            <p className="mt-7 font-mono text-[clamp(0.7rem,1vw,0.92rem)] uppercase tracking-[0.26em] text-[#bdbdbd]">
              Video editing studio
            </p>
          </div>
        </div>
      </div>

      {/* Lower cut half — slides downward from the horizontal center seam */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-[#060606] transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform ${
          isSplitting ? 'translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="relative -top-[50dvh] w-screen h-[100dvh] flex flex-col items-center justify-center px-6">
          <div className="relative w-[min(86vw,780px)] h-[min(46dvh,380px)] flex flex-col items-center justify-center">
            <span aria-hidden="true" className="absolute bottom-0 left-0 w-7 h-7 border-b-2 border-l-2 border-[#ff2c21]" />
            <span aria-hidden="true" className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-[#ff2c21]" />
            <div className="w-[min(70vw,540px)] text-[#f7f7f4]">
              <YavaWordmark />
            </div>
            <p className="mt-7 font-mono text-[clamp(0.7rem,1vw,0.92rem)] uppercase tracking-[0.26em] text-[#bdbdbd]">
              Video editing studio
            </p>
          </div>
        </div>
      </div>

      {/* Crisp crimson cut line slicing horizontally across the center */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-[#ff2c21] transition-all duration-300 ${
          isSplitting ? 'opacity-0 scale-x-105' : 'opacity-85 scale-x-100'
        }`}
      />
    </div>
  );
}
