import { useEffect, useRef, useState, type ReactNode } from 'react';

interface StackSlideProps {
  zIndex: number;
  className?: string;
  children: ReactNode;
  id?: string;
  ariaLabelledBy?: string;
  flip?: boolean;
}

/**
 * Sticky overlapping slide container. Measures its own height against the
 * viewport so slides taller than 100vh remain completely scrollable before
 * pinning cleanly while the next slide glides and flips over them.
 */
export function StackSlide({
  zIndex,
  className = '',
  children,
  id,
  ariaLabelledBy,
  flip = true,
}: StackSlideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState(0);
  const [flipped, setFlipped] = useState(!flip);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateTop = () => {
      const vh = window.innerHeight;
      const height = el.offsetHeight;
      const nextTop = height > vh ? Math.round(vh - height) : 0;
      setStickyTop((prev) => (prev === nextTop ? prev : nextTop));
    };

    updateTop();
    const ro = new ResizeObserver(updateTop);
    ro.observe(el);
    window.addEventListener('resize', updateTop);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateTop);
    };
  }, []);

  useEffect(() => {
    if (!flip || flipped) return;
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFlipped(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setFlipped(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [flip, flipped]);

  return (
    <div
      ref={ref}
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`stack-slide sticky will-change-transform ${className}`}
      style={{ top: `${stickyTop}px`, zIndex }}
    >
      {flip ? (
        <div
          className="slide-flip-shell"
          data-flipped={flipped ? 'true' : 'false'}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
