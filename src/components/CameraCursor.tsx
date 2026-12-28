import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, summary, input, textarea, select, [role="button"], [data-cursor="interactive"]';

/**
 * Custom camera recording reticle cursor for fine-pointer desktop devices.
 * Renders a blinking red REC dot locked to the pointer inside a smooth-following
 * viewfinder circle ring. Automatically disables itself on touch screens and hides
 * when leaving the window or hovering cross-origin iframes.
 */
export function CameraCursor({ suspended = false }: { suspended?: boolean }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled || suspended) {
      document.documentElement.classList.remove('yava-custom-cursor');
      return;
    }

    document.documentElement.classList.add('yava-custom-cursor');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let activeHover = false;
    let pressed = false;
    let rafId: number | null = null;

    const applyVisuals = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      dot.style.opacity = visible ? '1' : '0';
      ring.style.opacity = visible ? '1' : '0';

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${
        pressed ? 0.78 : activeHover ? 1.18 : 1
      })`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${
        pressed ? 0.76 : activeHover ? 1.42 : 1
      })`;
      ring.dataset.hover = activeHover ? 'true' : 'false';
      ring.dataset.pressed = pressed ? 'true' : 'false';
    };

    const tick = () => {
      const ease = prefersReduced ? 1 : 0.2;
      ringX += (mouseX - ringX) * ease;
      ringY += (mouseY - ringY) * ease;
      applyVisuals();

      if (Math.abs(mouseX - ringX) > 0.2 || Math.abs(mouseY - ringY) > 0.2) {
        rafId = requestAnimationFrame(tick);
      } else {
        ringX = mouseX;
        ringY = mouseY;
        applyVisuals();
        rafId = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.tagName === 'IFRAME') {
        visible = false;
        applyVisuals();
        return;
      }

      if (!visible) {
        ringX = e.clientX;
        ringY = e.clientY;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;
      visible = true;
      activeHover = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      scheduleTick();
    };

    const onMouseDown = () => {
      pressed = true;
      applyVisuals();
    };

    const onMouseUp = () => {
      pressed = false;
      applyVisuals();
    };

    const onMouseLeave = () => {
      visible = false;
      applyVisuals();
    };

    const onBlur = () => {
      visible = false;
      pressed = false;
      applyVisuals();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('blur', onBlur);

    return () => {
      document.documentElement.classList.remove('yava-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('blur', onBlur);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [enabled, suspended]);

  if (!enabled || suspended) {
    return null;
  }

  return (
    <div aria-hidden="true" data-testid="camera-cursor" className="pointer-events-none fixed inset-0 z-[120]">
      <div
        ref={ringRef}
        className="rec-cursor-ring fixed top-0 left-0 w-[28px] h-[28px] rounded-full opacity-0 will-change-transform"
      />
      <div
        ref={dotRef}
        className="rec-cursor-dot fixed top-0 left-0 w-[8px] h-[8px] rounded-full opacity-0 will-change-transform"
      />
    </div>
  );
}
