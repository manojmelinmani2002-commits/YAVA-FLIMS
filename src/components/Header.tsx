import { useEffect, useRef, useState } from 'react';
import type { BriefFormat } from '../data/studioData';
import { YavaWordmark } from './Icons';

interface HeaderProps {
  menuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onOpenBrief: (format: BriefFormat) => void;
}

const NAV_LINKS = [
  { href: '#reels', label: 'Reels' },
  { href: '#cinematic', label: 'Cinematic' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ menuOpen, onToggleMenu, onCloseMenu, onOpenBrief }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        onCloseMenu();
      }
    };
    const mq = window.matchMedia('(min-width: 721px)');
    const handleMq = () => {
      if (mq.matches) onCloseMenu();
    };
    document.addEventListener('click', handleOutsideClick);
    mq.addEventListener('change', handleMq);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      mq.removeEventListener('change', handleMq);
    };
  }, [onCloseMenu]);

  return (
    <header
      ref={headerRef}
      id="top"
      className={`masthead fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        menuOpen
          ? 'open bg-[#090909]'
          : scrolled
            ? 'bg-[#080808]/92 backdrop-blur-md border-b border-white/[0.08]'
            : 'bg-gradient-to-b from-[#060606]/90 via-[#060606]/45 to-transparent'
      }`}
    >
      <div className="wrap h-[var(--mast)] grid grid-cols-[1fr_auto_1fr] items-center max-[720px]:flex max-[720px]:justify-between max-[720px]:gap-4 max-[386px]:gap-2.5">
        <a
          href="#top"
          aria-label="YAVA home"
          onClick={onCloseMenu}
          className="block w-[clamp(111px,8.3vw,156px)] max-[845px]:w-[99px] max-[720px]:w-[97px] max-[386px]:w-[85px] shrink-0 transition-opacity duration-200 hover:opacity-75 text-[#f7f7f4]"
        >
          <YavaWordmark />
        </a>

        <nav
          id="navigation"
          aria-label="Main"
          className={`${
            menuOpen
              ? 'max-[720px]:block max-[720px]:absolute max-[720px]:top-full max-[720px]:left-0 max-[720px]:w-full max-[720px]:px-[var(--edge)] max-[720px]:pb-4 max-[720px]:bg-[#090909] max-[720px]:border-b max-[720px]:border-[#303030]'
              : 'max-[720px]:hidden'
          } flex gap-[clamp(1.3rem,2.4vw,3.1rem)] max-[845px]:gap-[1.1rem] max-[720px]:gap-0`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onCloseMenu}
              className="nav-underline relative flex items-center h-[44px] text-[0.956rem] tracking-[-0.018em] whitespace-nowrap shrink-0 [text-shadow:0_1px_5px_#000] max-[720px]:border-t max-[720px]:border-[#2a2a2a] max-[720px]:h-[54px] max-[720px]:text-[1.1rem] max-[720px]:after:hidden"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => onOpenBrief('Project enquiry')}
          className="justify-self-end inline-flex items-center justify-center whitespace-nowrap shrink-0 bg-[rgba(12,8,7,0.39)] border border-white/70 text-white font-bold text-[0.956rem] tracking-[-0.027em] min-h-[2.8rem] px-[1.4rem] py-[0.7rem] rounded-[5px] transition-colors duration-200 hover:bg-white hover:text-[#0a0a0a] hover:border-white max-[845px]:px-4 max-[845px]:py-[0.6rem] max-[720px]:ml-auto max-[720px]:min-h-[40px] max-[720px]:px-[0.96rem] max-[720px]:py-[0.65rem] max-[720px]:text-[0.875rem]"
        >
          Start a project
        </button>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-controls="navigation"
          aria-expanded={menuOpen}
          onClick={onToggleMenu}
          className="hidden max-[720px]:flex flex-col items-center justify-center gap-[6px] w-[36px] h-[44px] -mr-[6px] shrink-0"
        >
          <span
            className={`w-[23px] h-[2px] bg-white transition-transform duration-200 ${
              menuOpen ? 'translate-y-[4px] rotate-45' : ''
            }`}
          />
          <span
            className={`w-[23px] h-[2px] bg-white transition-transform duration-200 ${
              menuOpen ? '-translate-y-[4px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>
    </header>
  );
}
