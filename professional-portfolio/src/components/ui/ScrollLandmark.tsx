import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, Bookmark, RotateCcw, X } from 'lucide-react';

export interface PinnedLandmark {
  y: number;
  label: string;
}

export interface ScrollLandmarkProps {
  landmark: PinnedLandmark | null;
  onPin: (landmark: PinnedLandmark) => void;
  onClear: () => void;
}

const SECTION_LABELS: { id: string; label: string }[] = [
  { id: 'connect', label: 'Connect' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Work' },
  { id: 'top', label: 'Intro' },
];

export function getNearestSectionLabel(): string {
  const probeY = window.scrollY + window.innerHeight * 0.3;
  for (const section of SECTION_LABELS) {
    const el = document.getElementById(section.id);
    if (el && el.offsetTop <= probeY) {
      return section.label;
    }
  }
  return 'Intro';
}

/**
 * Scroll Landmarks + Bottom-Right Fitts's Law Corner Pill:
 * Lets readers pin their current scroll position, inspect elsewhere, and return seamlessly.
 */
export function ScrollLandmark({ landmark, onPin, onClear }: ScrollLandmarkProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handlePinCurrent = useCallback(() => {
    onPin({
      y: window.scrollY,
      label: getNearestSectionLabel(),
    });
  }, [onPin]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const active = document.activeElement;
      if (
        active &&
        (active.tagName === 'INPUT' ||
          active.tagName === 'TEXTAREA' ||
          active.closest('dialog[open]'))
      ) {
        return;
      }
      if (event.key.toLowerCase() === 'm') {
        handlePinCurrent();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePinCurrent]);

  if (!visible && !landmark) return null;

  return (
    <aside className="scroll-landmark" aria-label="Scroll landmark controls">
      {landmark ? (
        <>
          <button
            type="button"
            className="landmark-btn landmark-btn-pinned"
            onClick={() => window.scrollTo({ top: landmark.y })}
            title={`Return to ${landmark.label}`}
          >
            <RotateCcw size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>Return to {landmark.label}</span>
          </button>
          <button
            type="button"
            className="landmark-icon-btn"
            onClick={onClear}
            aria-label="Clear pinned scroll landmark"
            title="Clear landmark"
          >
            <X size={13} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </>
      ) : (
        <button
          type="button"
          className="landmark-btn"
          onClick={handlePinCurrent}
          title="Pin current scroll position (Shortcut: M)"
        >
          <Bookmark size={13} strokeWidth={1.8} aria-hidden="true" />
          <span>Pin spot</span>
        </button>
      )}

      {visible && (
        <button
          type="button"
          className="landmark-icon-btn"
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp size={14} strokeWidth={1.8} aria-hidden="true" />
        </button>
      )}
    </aside>
  );
}
