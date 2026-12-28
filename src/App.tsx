import { useCallback, useEffect, useRef, useState } from 'react';
import { BriefDialog } from './components/BriefDialog';
import { CameraCursor } from './components/CameraCursor';
import { CinemaDialog, type ActiveFilmModal } from './components/CinemaDialog';
import { CinematicSlide } from './components/CinematicSlide';
import { CloserAndFooter } from './components/CloserAndFooter';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IntroCurtain } from './components/IntroCurtain';
import { ProcessSection } from './components/ProcessSection';
import { ReelsSlide } from './components/ReelsSlide';
import { ServicesSection } from './components/ServicesSection';
import { StackSlide } from './components/StackSlide';
import { StudioGuideWidget } from './components/StudioGuideWidget';
import {
  SHOWREEL,
  type BriefFormat,
  type YouTubeVideoItem,
} from './data/studioData';

export default function App() {
  const heroRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [muted, setMuted] = useState(true);
  const [activeFilm, setActiveFilm] = useState<ActiveFilmModal | null>(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefFormat, setBriefFormat] = useState<BriefFormat>('Project enquiry');

  // Global Escape key closes menu when dialogs are closed
  useEffect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (activeFilm || briefOpen) return;
      if (menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeydown);
    return () => document.removeEventListener('keydown', handleKeydown);
  }, [activeFilm, briefOpen, menuOpen]);

  const handleOpenBrief = useCallback((format: BriefFormat) => {
    setMenuOpen(false);
    setActiveFilm(null);
    setBriefFormat(format);
    setBriefOpen(true);
  }, []);

  const handlePlayYouTube = useCallback((video: YouTubeVideoItem) => {
    setMenuOpen(false);
    setActiveFilm({
      key: video.id,
      name: video.title,
      line: video.line,
      ask: video.ask,
      portrait: video.orientation === 'portrait',
      youtubeId: video.youtubeId,
      sourceUrl: video.sourceUrl,
    });
  }, []);

  const handleExpandShowreel = useCallback((currentTime: number) => {
    setMenuOpen(false);
    setActiveFilm({
      key: 'showreel',
      name: SHOWREEL.name,
      line: SHOWREEL.line,
      ask: SHOWREEL.ask,
      durationSeconds: SHOWREEL.durationSeconds,
      startTime: currentTime,
      poster: SHOWREEL.poster,
      videoSrc: SHOWREEL.videoSrc,
    });
  }, []);

  return (
    <>
      <CameraCursor suspended={Boolean(activeFilm?.youtubeId)} />
      <IntroCurtain />

      <a href="#reels" className="skip">
        Skip to scroll-stopping reels
      </a>

      <Header
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
        onOpenBrief={handleOpenBrief}
      />

      <main className="relative bg-[#060606]">
        {/* Slide 1: Full-bleed looping showreel */}
        <StackSlide zIndex={10} flip={false}>
          <HeroSection
            sectionRef={heroRef}
            muted={muted}
            onToggleMute={() => setMuted((prev) => !prev)}
            onExpandShowreel={handleExpandShowreel}
            pausedByModal={Boolean(activeFilm)}
          />
        </StackSlide>

        {/* Slide 2: Scroll-stopping reels (3D spotlight carousel — all 6 unique Shorts) */}
        <StackSlide zIndex={12} id="reels">
          <ReelsSlide onPlayVideo={handlePlayYouTube} />
        </StackSlide>

        {/* Slide 3: Widescreen Cinematic Films (3D spotlight carousel — all 5 unique landscape videos) */}
        <StackSlide zIndex={14} id="cinematic">
          <CinematicSlide onPlayVideo={handlePlayYouTube} />
        </StackSlide>

        {/* Slide 4: What we edit */}
        <StackSlide zIndex={16}>
          <ServicesSection />
        </StackSlide>

        {/* Slide 5: How it works */}
        <StackSlide zIndex={18}>
          <ProcessSection />
        </StackSlide>

        {/* Slide 6: FAQ */}
        <StackSlide zIndex={20}>
          <FaqSection />
        </StackSlide>

        {/* Slide 7: Contact Details & Inquiry Form */}
        <StackSlide zIndex={22} id="contact">
          <ContactSection />
        </StackSlide>

        {/* Slide 8: Red Closer CTA & Footer */}
        <StackSlide zIndex={24}>
          <CloserAndFooter onOpenBrief={handleOpenBrief} />
        </StackSlide>
      </main>

      <CinemaDialog
        film={activeFilm}
        muted={muted}
        onToggleMute={() => setMuted((prev) => !prev)}
        onClose={() => setActiveFilm(null)}
        onStartProject={handleOpenBrief}
      />

      <BriefDialog
        open={briefOpen}
        initialFormat={briefFormat}
        onClose={() => setBriefOpen(false)}
      />

      <StudioGuideWidget
        onOpenBrief={handleOpenBrief}
        hidden={Boolean(activeFilm) || briefOpen}
      />
    </>
  );
}
