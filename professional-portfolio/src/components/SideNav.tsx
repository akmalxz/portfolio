import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Command, Download, Menu, Search } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'top', label: 'Intro' },
  { id: 'work', label: 'Selected Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'connect', label: 'Connect' },
] as const;

const ROOM_URL = './3d/';

function formatMalaysiaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

function detectApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return true;
  return /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
}

export interface SideNavProps {
  onOpenCommandPalette: () => void;
}

export function SideNav({ onOpenCommandPalette }: SideNavProps) {
  const menuRef = useRef<HTMLUListElement>(null);
  const [activeId, setActiveId] = useState<string>('top');
  const [fallbackOpen, setFallbackOpen] = useState(false);
  const [mytTime, setMytTime] = useState<string>(formatMalaysiaTime);
  const [isApple] = useState<boolean>(detectApplePlatform);

  const supportsPopover =
    typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');

  // Update live Malaysia clock every 30s
  useEffect(() => {
    const interval = setInterval(() => {
      setMytTime(formatMalaysiaTime());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Attach popover="auto" only on narrow viewports where the mobile menu collapses
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || typeof window === 'undefined' || !window.matchMedia) return;

    const mql = window.matchMedia('(max-width: 960px)');

    const syncPopoverMode = (isNarrow: boolean) => {
      if (isNarrow) {
        menu.setAttribute('popover', 'auto');
      } else {
        if (supportsPopover && menu.matches(':popover-open')) {
          try {
            menu.hidePopover();
          } catch {
            // Ignore if already closed
          }
        }
        menu.removeAttribute('popover');
        setFallbackOpen(false);
      }
    };

    syncPopoverMode(mql.matches);

    const onChange = (event: MediaQueryListEvent) => syncPopoverMode(event.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [supportsPopover]);

  // Track active section in viewport including bottom-of-page fallback
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const isAtBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 100) {
          setActiveId('top');
          return;
        }
        if (isAtBottom()) {
          setActiveId('connect');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -60% 0px', threshold: [0.08, 0.3, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));

    const onScrollEdge = () => {
      if (window.scrollY < 80) {
        setActiveId('top');
      } else if (isAtBottom()) {
        setActiveId('connect');
      }
    };
    window.addEventListener('scroll', onScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollEdge);
    };
  }, []);

  const handleNavClick = (id?: string) => {
    if (id) {
      setActiveId(id);
    }
    const menu = menuRef.current;
    if (!menu) return;
    if (menu.hasAttribute('popover')) {
      if (supportsPopover && menu.matches(':popover-open')) {
        menu.hidePopover();
      } else {
        setFallbackOpen(false);
      }
    }
  };

  const handleFallbackMenuButton = () => {
    if (!supportsPopover) {
      setFallbackOpen((prev) => !prev);
    }
  };

  const shortcutTitle = isApple ? 'Command palette (⌘K)' : 'Command palette (Ctrl+K)';

  return (
    <aside className="side-nav-rail" aria-label="Site navigation">
      <div className="side-nav-inner">
        <div className="side-nav-brand-group">
          <a className="side-nav-brand" href="#top" onClick={() => handleNavClick('top')}>
            {PROFILE.shortName}
          </a>
          <span className="side-nav-role">Data &amp; AI</span>
        </div>

        <div className="side-nav-controls">
          <nav className="side-nav" aria-label="Primary">
            <button
              className="menu-button"
              type="button"
              popoverTarget="primary-nav"
              popoverTargetAction="toggle"
              aria-controls="primary-nav"
              onClick={handleFallbackMenuButton}
            >
              <Menu size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Menu</span>
            </button>

            <ul
              ref={menuRef}
              id="primary-nav"
              className={`site-menu${fallbackOpen ? ' :popover-open' : ''}`}
            >
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={activeId === item.id ? 'location' : undefined}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="side-nav-resume-item">
                <a
                  className="side-resume-link"
                  href="./resume.pdf"
                  download="Muhammad-Akmal-Hakim-Resume.pdf"
                  onClick={() => handleNavClick()}
                >
                  <span>Resume</span>
                  <Download size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  className="side-resume-link"
                  href={ROOM_URL}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => handleNavClick()}
                >
                  <span>3D Room</span>
                  <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="side-cmd-btn"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            title={shortcutTitle}
          >
            <span className="side-cmd-mobile-icon" aria-hidden="true">
              <Search size={14} strokeWidth={1.75} />
            </span>
            <span className="side-cmd-label">Search</span>
            <span className="side-cmd-keys">
              {isApple ? (
                <>
                  <Command size={12} strokeWidth={1.75} aria-hidden="true" />
                  <span>K</span>
                </>
              ) : (
                <span>Ctrl K</span>
              )}
            </span>
          </button>

          <span className="side-nav-clock" title="Malaysia Time (UTC+8)">
            MYT · {mytTime}
          </span>
        </div>
      </div>
    </aside>
  );
}
