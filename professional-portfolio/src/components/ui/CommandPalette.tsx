import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Bookmark, Compass, Copy, Download, FolderGit2, Search } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectEntry } from '../../data/portfolio';

interface CommandAction {
  id: string;
  label: string;
  group: string;
  keywords: string;
  icon: ReactNode;
  run: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onInspectProject: (project: ProjectEntry) => void;
  onPinLandmark: () => void;
  onCopyEmail: () => void;
}

/**
 * High-frequency Command Palette (⌘K / Ctrl+K):
 * Appears instantaneously with zero entry animation, scrolls active results into view,
 * briefly flashes the selected item for confirmation, and runs actions after close
 * so focus restoration never cancels section scrolling.
 */
export function CommandPalette({
  open,
  onOpenChange,
  onInspectProject,
  onPinLandmark,
  onCopyEmail,
}: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [confirmedId, setConfirmedId] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const actions = useMemo<CommandAction[]>(() => {
    const jumpTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const triggerResumeDownload = () => {
      const link = document.createElement('a');
      link.href = './resume.pdf';
      link.download = 'Muhammad-Akmal-Hakim-Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
    };

    const sectionItems: CommandAction[] = [
      {
        id: 'nav-work',
        label: 'Jump to Selected Work',
        group: 'Section',
        keywords: 'projects systems case studies',
        icon: <Compass size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: () => jumpTo('work'),
      },
      {
        id: 'nav-experience',
        label: 'Jump to Experience & Stack',
        group: 'Section',
        keywords: 'career dosm utp skills tech stack',
        icon: <Compass size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: () => jumpTo('experience'),
      },
      {
        id: 'nav-research',
        label: 'Jump to Education & Research',
        group: 'Section',
        keywords: 'uitm thesis publications papers journal conference',
        icon: <Compass size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: () => jumpTo('research'),
      },
      {
        id: 'nav-connect',
        label: 'Jump to Connect & References',
        group: 'Section',
        keywords: 'contact email linkedin references',
        icon: <Compass size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: () => jumpTo('connect'),
      },
    ];

    const projectItems: CommandAction[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      label: `Inspect: ${project.title}`,
      group: 'Case Study',
      keywords: `${project.subtitle} ${project.tags.join(' ')}`,
      icon: <FolderGit2 size={14} strokeWidth={1.75} aria-hidden="true" />,
      run: () => onInspectProject(project),
    }));

    const quickItems: CommandAction[] = [
      {
        id: 'act-resume',
        label: 'Download Resume (PDF)',
        group: 'Action',
        keywords: 'cv pdf resume download',
        icon: <Download size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: triggerResumeDownload,
      },
      {
        id: 'act-copy-email',
        label: `Copy email (${PROFILE.email})`,
        group: 'Action',
        keywords: 'contact mail clipboard',
        icon: <Copy size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: onCopyEmail,
      },
      {
        id: 'act-linkedin',
        label: 'Open LinkedIn profile',
        group: 'Action',
        keywords: 'social profile external',
        icon: <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-3d-room',
        label: 'Open 3D Isometric Room portfolio',
        group: 'Action',
        keywords: 'interactive craft 3d bedroom',
        icon: <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: () => window.open('https://akmalxz.github.io/portfolio/', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-pin',
        label: 'Pin current scroll landmark',
        group: 'Action',
        keywords: 'bookmark scroll position return',
        icon: <Bookmark size={14} strokeWidth={1.75} aria-hidden="true" />,
        run: onPinLandmark,
      },
    ];

    return [...projectItems, ...sectionItems, ...quickItems];
  }, [onCopyEmail, onInspectProject, onPinLandmark]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  // Keep keyboard-selected item visible inside the scrollable list
  useEffect(() => {
    if (!open) return;
    const selectedEl = listRef.current?.querySelector<HTMLElement>('[data-selected="true"]');
    selectedEl?.scrollIntoView({ block: 'nearest' });
  }, [open, selectedIndex]);

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenChange, open]);

  // Sync <dialog> open/close state cleanly
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setQuery('');
      setConfirmedId(null);
      setIsClosing(false);
      if (!dialog.open) {
        dialog.showModal();
      }
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Native close event + mandatory Safari closedby fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      onOpenChange(false);
    };
    dialog.addEventListener('close', handleNativeClose);

    let handleBackdropClick: ((event: MouseEvent) => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        dialog.close();
      };
      dialog.addEventListener('click', handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      if (handleBackdropClick) {
        dialog.removeEventListener('click', handleBackdropClick);
      }
    };
  }, [onOpenChange]);

  const executeWithFeedback = useCallback((item: CommandAction) => {
    const runAfterClose = () => {
      dialogRef.current?.close();
      requestAnimationFrame(() => {
        item.run();
      });
    };

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      runAfterClose();
      return;
    }

    setConfirmedId(item.id);
    setTimeout(() => {
      setIsClosing(true);
      setTimeout(() => {
        setIsClosing(false);
        setConfirmedId(null);
        runAfterClose();
      }, 125);
    }, 105);
  }, []);

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filtered[selectedIndex];
      if (target) {
        executeWithFeedback(target);
      }
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className={`cmd-dialog${isClosing ? ' is-closing' : ''}`}
      aria-label="Command palette"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="cmd-search-row">
        <Search size={16} strokeWidth={1.75} aria-hidden="true" />
        <input
          ref={inputRef}
          className="cmd-input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder="Search projects, resume, sections, or actions..."
          aria-label="Search commands"
        />
        <span className="kbd-hint">ESC</span>
      </div>

      {filtered.length > 0 ? (
        <ul ref={listRef} className="cmd-list" role="listbox" aria-label="Command results">
          {filtered.map((item, idx) => (
            <li key={item.id} role="option" aria-selected={idx === selectedIndex}>
              <button
                type="button"
                className={`cmd-item-btn${confirmedId === item.id ? ' cmd-item-confirmed' : ''}`}
                data-selected={idx === selectedIndex}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => executeWithFeedback(item)}
              >
                <span className="cmd-item-main">
                  <span className="cmd-item-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className="cmd-item-group">{item.group}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="cmd-empty">No matching actions for &ldquo;{query}&rdquo;.</div>
      )}

      <div className="cmd-footer">
        <span>↑↓ Navigate · ↵ Select</span>
        <span>Instant menu</span>
      </div>
    </dialog>
  );
}
