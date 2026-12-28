import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { FPS, SHOWREEL, STUDIO_ASSETS, type BriefFormat } from '../data/studioData';
import { calculateProgress, clampTime, formatTimecode } from '../utils/studioLogic';
import { CloseIcon, ExpandIcon, MutedIcon, PauseIcon, PlayIcon, SoundIcon } from './Icons';

interface HeroSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  muted: boolean;
  onToggleMute: () => void;
  onOpenBrief: (format: BriefFormat) => void;
  onExpandShowreel: (currentTime: number) => void;
  pausedByModal?: boolean;
  screening: boolean;
  onScreeningChange: (active: boolean) => void;
  exitSignal: number;
}

const DESKTOP_MQ = '(min-width: 1024px)';

function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia(DESKTOP_MQ).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}

export function HeroSection(props: HeroSectionProps) {
  const isDesktop = useIsDesktop();
  const prevDesktopRef = useRef(isDesktop);
  const { screening, onScreeningChange } = props;

  // Ensure mobile screening overlay cleanly exits if viewport widens to desktop
  useEffect(() => {
    if (prevDesktopRef.current !== isDesktop) {
      prevDesktopRef.current = isDesktop;
      if (isDesktop && screening) {
        onScreeningChange(false);
      }
    }
  }, [isDesktop, screening, onScreeningChange]);

  if (isDesktop) {
    return (
      <DesktopLoopingHero
        sectionRef={props.sectionRef}
        muted={props.muted}
        onToggleMute={props.onToggleMute}
        onExpandShowreel={props.onExpandShowreel}
        pausedByModal={props.pausedByModal}
      />
    );
  }

  return (
    <MobileBannerHero
      sectionRef={props.sectionRef}
      muted={props.muted}
      onToggleMute={props.onToggleMute}
      onOpenBrief={props.onOpenBrief}
      onExpandShowreel={props.onExpandShowreel}
      screening={props.screening}
      onScreeningChange={props.onScreeningChange}
      exitSignal={props.exitSignal}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Laptop / Desktop (>= 1024px): Pure full-bleed looping showreel, zero text  */
/* -------------------------------------------------------------------------- */
function DesktopLoopingHero({
  sectionRef,
  muted,
  onToggleMute,
  onExpandShowreel,
  pausedByModal = false,
}: Pick<
  HeroSectionProps,
  'sectionRef' | 'muted' | 'onToggleMute' | 'onExpandShowreel' | 'pausedByModal'
>) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);

  const attemptPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      if (!video.muted) {
        video.muted = true;
        try {
          await video.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      } else {
        setIsPlaying(false);
      }
    }
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  useEffect(() => {
    const heroEl = sectionRef.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const shouldPlay = inView && !pausedByModal && !userPaused && !document.hidden;
    if (shouldPlay) {
      void attemptPlay();
    } else if (!video.paused) {
      video.pause();
    }

    const handleVisibility = () => {
      if (document.hidden) {
        if (!video.paused) video.pause();
      } else if (inView && !pausedByModal && !userPaused) {
        void attemptPlay();
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [attemptPlay, inView, pausedByModal, userPaused]);

  const handleTogglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      void attemptPlay();
    } else {
      setUserPaused(true);
      video.pause();
    }
  }, [attemptPlay]);

  return (
    <section
      ref={sectionRef}
      aria-label="YAVA studio showreel"
      className="relative isolate overflow-hidden bg-black min-h-[100svh] h-[100svh] w-full"
    >
      <h1 className="sr-only">YAVA — Video editing studio</h1>

      <video
        ref={videoRef}
        data-testid="hero-showreel-video"
        src={SHOWREEL.videoSrc}
        autoPlay
        loop
        muted={muted}
        playsInline
        preload="auto"
        aria-label="YAVA studio showreel looping in the background"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="absolute inset-0 w-full h-full object-cover bg-black"
      />

      <div
        role="group"
        aria-label="Showreel controls"
        className="absolute bottom-6 left-[var(--edge)] z-20 flex items-center gap-2.5"
      >
        <button
          id="togglePlay"
          type="button"
          aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
          onClick={handleTogglePlay}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white/90 transition-all duration-150 hover:bg-black/75 hover:border-white/50 hover:text-white active:scale-95"
        >
          {isPlaying ? <PauseIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4 ml-0.5" />}
        </button>

        <button
          id="soundToggle"
          type="button"
          aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}
          aria-pressed={!muted}
          onClick={() => {
            onToggleMute();
            if (muted && userPaused) {
              setUserPaused(false);
            }
          }}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white/90 transition-all duration-150 hover:bg-black/75 hover:border-white/50 hover:text-white active:scale-95"
        >
          {muted ? <MutedIcon className="w-[18px] h-[18px]" /> : <SoundIcon className="w-[18px] h-[18px]" />}
        </button>

        <button
          id="expandPlayer"
          type="button"
          aria-label="Open large showreel player"
          onClick={() => onExpandShowreel(videoRef.current?.currentTime ?? 0)}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white/90 transition-all duration-150 hover:bg-black/75 hover:border-white/50 hover:text-white active:scale-95"
        >
          <ExpandIcon className="w-[17px] h-[17px]" />
        </button>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Mobile & Tablet (< 1024px): Original banner hero, copy, CTAs & timecode    */
/* -------------------------------------------------------------------------- */
function MobileBannerHero({
  sectionRef,
  muted,
  onToggleMute,
  onOpenBrief,
  onExpandShowreel,
  screening,
  onScreeningChange,
  exitSignal,
}: Omit<HeroSectionProps, 'pausedByModal'>) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const seekRef = useRef<HTMLInputElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const watchBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const timeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const screeningRef = useRef(false);
  const resumeAfterScrubRef = useRef(false);

  screeningRef.current = screening;

  const paintTime = useCallback((t: number) => {
    const clamped = clampTime(t, SHOWREEL.durationSeconds);
    timeRef.current = clamped;
    if (timecodeRef.current) {
      timecodeRef.current.textContent = formatTimecode(clamped, FPS);
    }
    if (timelineRef.current) {
      timelineRef.current.style.setProperty(
        '--progress',
        `${calculateProgress(clamped, SHOWREEL.durationSeconds)}%`
      );
    }
    if (seekRef.current) {
      seekRef.current.value = String(clamped);
      seekRef.current.setAttribute(
        'aria-valuetext',
        `${clamped.toFixed(1)} seconds of ${SHOWREEL.durationSeconds}`
      );
    }
  }, []);

  const stopRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const advance = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    paintTime(video.currentTime);
    if (!video.paused) {
      rafRef.current = requestAnimationFrame(advance);
    }
  }, [paintTime]);

  const exitReel = useCallback(
    (restoreFocus = true) => {
      if (!screeningRef.current) return;
      const video = videoRef.current;
      stopRaf();
      if (video) {
        video.pause();
        if (video.readyState) {
          video.currentTime = 0;
        }
      }
      setIsPlaying(false);
      onScreeningChange(false);
      paintTime(0);
      if (restoreFocus && prevFocusRef.current?.focus) {
        prevFocusRef.current.focus({ preventScroll: true });
      }
    },
    [onScreeningChange, paintTime, stopRaf]
  );

  const enterReel = useCallback(() => {
    if (screeningRef.current) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    setVideoError(false);
    onScreeningChange(true);
    if (prevFocusRef.current === watchBtnRef.current) {
      window.setTimeout(() => toggleBtnRef.current?.focus({ preventScroll: true }), 0);
    }
    const heroEl = sectionRef.current;
    if (heroEl && heroEl.getBoundingClientRect().top < -36) {
      heroEl.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, [onScreeningChange, sectionRef]);

  const toggleReel = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    enterReel();
    if (video.ended || video.currentTime >= SHOWREEL.durationSeconds - 0.02) {
      video.currentTime = 0;
    }
    video.muted = muted;
    try {
      await video.play();
    } catch (error) {
      if ((error as Error)?.name === 'NotSupportedError') {
        setVideoError(true);
      }
    }
  }, [enterReel, muted]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  useEffect(() => {
    if (exitSignal > 0 && screeningRef.current) {
      exitReel(false);
    }
  }, [exitSignal, exitReel]);

  useEffect(() => {
    const heroEl = sectionRef.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && screeningRef.current) {
        exitReel(false);
      }
    });
    observer.observe(heroEl);

    const handleVisibility = () => {
      if (document.hidden && videoRef.current && !videoRef.current.paused) {
        videoRef.current.pause();
      }
    };
    const handleKeydown = (e: KeyboardEvent) => {
      if (!screeningRef.current) return;
      if (
        e.code === 'Space' &&
        !(e.target as HTMLElement)?.closest('button,a,input,textarea,select')
      ) {
        e.preventDefault();
        void toggleReel();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    document.addEventListener('keydown', handleKeydown);
    return () => {
      observer.disconnect();
      stopRaf();
      document.removeEventListener('visibilitychange', handleVisibility);
      document.removeEventListener('keydown', handleKeydown);
    };
  }, [exitReel, sectionRef, stopRaf, toggleReel]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="headline"
      className={`relative isolate overflow-hidden bg-[#030303] min-h-[100svh] flex flex-col justify-center ${
        isPlaying ? 'is-playing' : ''
      }`}
    >
      <div className="hero-stage absolute inset-0 -z-10 bg-black overflow-hidden" aria-hidden="true">
        <img
          src={STUDIO_ASSETS.banner}
          alt=""
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="hero-img"
        />
      </div>

      <div className="wrap relative flex flex-col justify-center min-h-[clamp(650px,52.4vw,1050px)] pt-[calc(var(--mast)+1.5vw)] pb-[clamp(100px,8.95vw,196px)] max-[1070px]:min-h-[620px] max-[1070px]:pt-[98px] max-[1070px]:pb-[91px] max-[845px]:min-h-[588px] max-[720px]:min-h-[clamp(635px,132vw,758px)] max-[720px]:pt-0 max-[720px]:pb-[85px] max-[720px]:justify-end max-[500px]:min-h-[clamp(640px,161vw,735px)] max-[386px]:min-h-[620px]">
        <div className="hero-intro w-fit max-w-full relative py-[1.5vh] max-[720px]:py-0">
          <div className="inline-flex items-center gap-[1em] font-mono text-[clamp(0.75rem,0.94vw,1rem)] leading-[1.1] uppercase tracking-[0.125em] text-[#e6e6e6] max-[720px]:text-[0.75rem] max-[720px]:tracking-[0.112em] max-[720px]:gap-[0.87em] max-[720px]:text-white max-[720px]:[text-shadow:0_1px_4px_#000,0_0_8px_#000]">
            <span className="slashes" aria-hidden="true" />
            <span>Video editing studio</span>
          </div>

          <h1 id="headline" className="hero-title uppercase font-bold text-[#f7f7f4]">
            <span className="hero-line-main block whitespace-nowrap">You shoot.</span>
            <span className="hero-line-accent block whitespace-nowrap text-[#ff2c21]">We edit.</span>
          </h1>

          <p className="text-[clamp(1.1rem,1.36vw,1.48rem)] font-normal text-[#dfdfdf] leading-[1.43] tracking-[-0.022em] max-w-[27em] [text-wrap:pretty] max-[1070px]:text-[1.1rem] max-[845px]:max-w-[320px] max-[720px]:text-[1.0625rem] max-[720px]:max-w-[22rem] max-[720px]:text-[#ececec] max-[500px]:max-w-[20rem] max-[386px]:text-[1rem]">
            Reels, YouTube videos and ads for creators,
            <br className="max-[845px]:hidden" /> brands and agencies.
          </p>

          <div className="flex items-center gap-[clamp(1.6rem,2.5vw,3rem)] mt-[clamp(1.55rem,2.15vw,2.6rem)] max-[845px]:gap-[1.4rem] max-[720px]:mt-[1.35rem] max-[720px]:gap-[1.6rem] max-[386px]:gap-[1.05rem]">
            <button
              ref={watchBtnRef}
              id="watch"
              type="button"
              onClick={() => void toggleReel()}
              className="inline-flex items-center justify-center gap-[0.7em] font-bold text-[clamp(1rem,1.17vw,1.25rem)] leading-[1.1] tracking-[-0.027em] min-h-[3.39em] px-[1.59em] py-[0.875rem] whitespace-nowrap rounded-[5px] bg-[#dd2018] text-white transition-all duration-150 hover:bg-[#ff352a] active:scale-[0.97] active:bg-[#bd110e] max-[845px]:px-[1.25rem] max-[720px]:text-[0.975rem] max-[720px]:min-h-[3.16rem] max-[386px]:px-[0.96rem] max-[386px]:text-[0.91rem]"
            >
              <PlayIcon className="w-[1.15em] h-[1.15em]" />
              Play showreel
            </button>

            <button
              type="button"
              onClick={() => onOpenBrief('Trial reel · $20')}
              className="trial-underline relative inline-flex items-center justify-center whitespace-nowrap font-bold text-[clamp(0.985rem,1.13vw,1.25rem)] tracking-[-0.015em] min-h-[44px] text-[#f7f7f4] max-[720px]:text-[0.955rem] max-[386px]:text-[0.9rem]"
            >
              Try a reel for $20
            </button>
          </div>
        </div>

        {/* Interactive 24fps timecode ruler & transport bar */}
        <div
          role="group"
          aria-label="Studio showreel controls"
          className="absolute bottom-[clamp(1.3rem,1.65vw,2.45rem)] inset-x-0 min-h-[44px] flex items-center gap-[clamp(0.7rem,1.4vw,1.7rem)] z-20 max-[720px]:bottom-3 max-[720px]:gap-[0.82rem]"
        >
          <button
            ref={toggleBtnRef}
            id="togglePlay"
            type="button"
            aria-label={isPlaying ? 'Pause showreel' : 'Play studio showreel'}
            onClick={() => void toggleReel()}
            className="relative inline-flex items-center justify-center min-w-[22px] min-h-[44px] shrink-0 text-[#f7f7f4] transition-colors duration-150 hover:text-[#ff2c21] before:content-[''] before:absolute before:inset-y-0 before:-inset-x-[6px]"
          >
            {isPlaying ? <PauseIcon className="w-[18px] h-[18px]" /> : <PlayIcon className="w-[18px] h-[18px]" />}
          </button>

          <span
            ref={timecodeRef}
            aria-hidden="true"
            className="font-mono tabular-nums text-[clamp(0.78rem,0.942vw,1rem)] tracking-[0.025em] whitespace-nowrap text-[#f7f7f4] max-[720px]:text-[0.75rem]"
          >
            00:00:00
          </span>

          <div
            ref={timelineRef}
            className="timeline flex-1 relative min-w-0 mx-[0.4vw] h-[44px] grid items-center"
          >
            <div className="ruler-ticks" aria-hidden="true" />
            <div className="ruler-pin" aria-hidden="true" />
            <input
              ref={seekRef}
              id="seek"
              type="range"
              aria-label="Seek through showreel"
              min={0}
              max={SHOWREEL.durationSeconds}
              step={1 / FPS}
              defaultValue={0}
              aria-valuetext={`0 seconds of ${SHOWREEL.durationSeconds}`}
              onPointerDown={() => {
                const video = videoRef.current;
                if (!video) return;
                resumeAfterScrubRef.current = !video.paused;
                video.pause();
              }}
              onInput={(e) => {
                enterReel();
                const value = Math.min(15.958, Number((e.target as HTMLInputElement).value));
                if (videoRef.current) {
                  videoRef.current.currentTime = value;
                }
                paintTime(value);
              }}
              onChange={() => {
                if (resumeAfterScrubRef.current && videoRef.current?.paused) {
                  void toggleReel();
                }
                resumeAfterScrubRef.current = false;
              }}
              onPointerCancel={() => {
                resumeAfterScrubRef.current = false;
              }}
              className="absolute inset-0 m-0 w-full h-full cursor-ew-resize opacity-0 touch-pan-y"
            />
          </div>

          <span className="font-mono tabular-nums text-[clamp(0.78rem,0.942vw,1rem)] tracking-[0.025em] whitespace-nowrap text-[#ccc] max-[845px]:hidden">
            {SHOWREEL.durationLabel}
          </span>

          <button
            id="soundToggle"
            type="button"
            aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}
            aria-pressed={muted}
            onClick={onToggleMute}
            className="relative inline-flex items-center justify-center min-w-[22px] min-h-[44px] shrink-0 text-[#f7f7f4] transition-colors duration-150 hover:text-[#ff2c21] before:content-[''] before:absolute before:inset-y-0 before:-inset-x-[6px]"
          >
            {muted ? (
              <MutedIcon className="w-[22px] h-[22px] max-[720px]:w-[19px] max-[720px]:h-[19px]" />
            ) : (
              <SoundIcon className="w-[22px] h-[22px] max-[720px]:w-[19px] max-[720px]:h-[19px]" />
            )}
          </button>

          <button
            id="expandPlayer"
            type="button"
            aria-label="Open large showreel player"
            onClick={() => onExpandShowreel(videoRef.current?.currentTime ?? timeRef.current)}
            className="relative inline-flex items-center justify-center min-w-[22px] min-h-[44px] shrink-0 text-[#f7f7f4] transition-colors duration-150 hover:text-[#ff2c21] before:content-[''] before:absolute before:inset-y-0 before:-inset-x-[6px]"
          >
            <ExpandIcon className="w-[22px] h-[22px] max-[720px]:w-[19px] max-[720px]:h-[19px]" />
          </button>
        </div>
      </div>

      {/* Full-bleed mobile screening mode when user taps Play showreel */}
      <div
        hidden={!screening}
        className="hero-screening-overlay absolute inset-0 z-10 grid place-items-center bg-black"
      >
        <video
          ref={videoRef}
          data-testid="mobile-hero-showreel-video"
          playsInline
          preload="none"
          src={SHOWREEL.videoSrc}
          poster={SHOWREEL.poster}
          aria-label="YAVA studio concept reel. A kinetic montage of motorsport, running, travel and fragrance imagery with instrumental music."
          onClick={() => void toggleReel()}
          onPlay={() => {
            setIsPlaying(true);
            setVideoError(false);
            stopRaf();
            advance();
          }}
          onPause={() => {
            setIsPlaying(false);
            stopRaf();
            if (screeningRef.current && videoRef.current) {
              paintTime(videoRef.current.currentTime);
            }
          }}
          onEnded={() => exitReel(true)}
          onError={() => setVideoError(true)}
          className="absolute inset-0 w-full h-full object-contain cursor-pointer bg-black"
        />

        <button
          type="button"
          aria-label="Close showreel"
          onClick={() => exitReel(true)}
          className="absolute top-[1.3rem] right-[var(--edge)] z-20 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full bg-[#0a0a0a]/60 border border-white/40 text-white transition-colors duration-150 hover:text-[#ff2c21] hover:border-white"
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {!isPlaying && !videoError && (
          <button
            type="button"
            aria-label="Resume showreel"
            onClick={() => void toggleReel()}
            className="relative z-20 inline-flex items-center justify-center w-[82px] h-[82px] rounded-full border border-white/90 bg-black/35 text-white transition-transform duration-150 hover:bg-white hover:text-black active:scale-95"
          >
            <PlayIcon className="w-[29px] h-[29px] ml-1" />
          </button>
        )}

        {videoError && (
          <p className="relative z-20 bg-black px-4 py-3 text-[#f7f7f4]">
            Playback unavailable.{' '}
            <a href={SHOWREEL.videoSrc} className="underline hover:text-[#ff2c21]">
              Open the MP4 file
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
