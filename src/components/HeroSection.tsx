import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { SHOWREEL } from '../data/studioData';
import { ExpandIcon, MutedIcon, PauseIcon, PlayIcon, SoundIcon } from './Icons';

interface HeroSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  muted: boolean;
  onToggleMute: () => void;
  onExpandShowreel: (currentTime: number) => void;
  pausedByModal?: boolean;
}

export function HeroSection({
  sectionRef,
  muted,
  onToggleMute,
  onExpandShowreel,
  pausedByModal = false,
}: HeroSectionProps) {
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
      // Fallback: ensure muted autoplay if browser rejected unmuted playback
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

  // Keep video muted property synced
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = muted;
    }
  }, [muted]);

  // Pause when scrolled out of view to save CPU; resume when back in view
  useEffect(() => {
    const heroEl = sectionRef.current;
    if (!heroEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [sectionRef]);

  // Coordinate autoplay / pause across user toggle, viewport visibility, tab visibility, and modals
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

      {/* Minimal icon-only controls tucked at bottom-left, clear of bottom-right chat button */}
      <div
        role="group"
        aria-label="Showreel controls"
        className="absolute bottom-6 left-[var(--edge)] z-20 flex items-center gap-2.5 max-[720px]:bottom-5 max-[720px]:gap-2"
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
            // Ensure video stays playing when user interacts to unmute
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
