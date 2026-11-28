import { useCallback, useMemo, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ConnectBento } from './components/ConnectBento';
import { ExperienceSkillsBento } from './components/ExperienceSkillsBento';
import { HeroBento } from './components/HeroBento';
import { ResearchBento } from './components/ResearchBento';
import { SideNav } from './components/SideNav';
import { WorkBento } from './components/WorkBento';
import { CaseStudyDialog, type CaseStudyEntry, type DialogOrigin } from './components/ui/CaseStudyDialog';
import { CommandPalette } from './components/ui/CommandPalette';
import {
  getNearestSectionLabel,
  ScrollLandmark,
  type PinnedLandmark,
} from './components/ui/ScrollLandmark';
import { EXPERIENCE, PROFILE, PROJECTS, type ExperienceEntry, type ProjectEntry } from './data/portfolio';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<CaseStudyEntry | null>(null);
  const [dialogOrigin, setDialogOrigin] = useState<DialogOrigin | null>(null);
  const [landmark, setLandmark] = useState<PinnedLandmark | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeCollection: readonly CaseStudyEntry[] = useMemo(() => {
    if (selectedEntry?.category === 'experience') return EXPERIENCE;
    return PROJECTS;
  }, [selectedEntry]);

  const selectedIndex = useMemo(
    () => (selectedEntry ? activeCollection.findIndex((item) => item.id === selectedEntry.id) : -1),
    [selectedEntry, activeCollection]
  );

  const prevEntry = useMemo(() => {
    if (selectedIndex < 0) return null;
    return activeCollection[(selectedIndex - 1 + activeCollection.length) % activeCollection.length] ?? null;
  }, [selectedIndex, activeCollection]);

  const nextEntry = useMemo(() => {
    if (selectedIndex < 0) return null;
    return activeCollection[(selectedIndex + 1) % activeCollection.length] ?? null;
  }, [selectedIndex, activeCollection]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }, []);

  const handleInspectEntry = useCallback(
    (entry: CaseStudyEntry, origin: DialogOrigin | null = null) => {
      setDialogOrigin(origin);
      setSelectedEntry(entry);
    },
    []
  );

  const handleInspectProject = useCallback(
    (project: ProjectEntry, origin: DialogOrigin | null = null) => {
      handleInspectEntry(project, origin);
    },
    [handleInspectEntry]
  );

  const handleInspectExperience = useCallback(
    (entry: ExperienceEntry, origin: DialogOrigin | null = null) => {
      handleInspectEntry(entry, origin);
    },
    [handleInspectEntry]
  );

  const handlePinLandmark = useCallback(() => {
    setLandmark({
      y: window.scrollY,
      label: getNearestSectionLabel(),
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="page-shell">
        <SideNav onOpenCommandPalette={() => setCommandOpen(true)} />

        <div className="bento-content">
          <main id="main-content" className="bento-main">
            <div className="bento-chapters">
              <HeroBento copied={copiedEmail} onCopyEmail={handleCopyEmail} />

              <WorkBento onInspectProject={handleInspectProject} />

              <ExperienceSkillsBento onInspectExperience={handleInspectExperience} />

              <ResearchBento />

              <ConnectBento copied={copiedEmail} onCopyEmail={handleCopyEmail} />
            </div>
          </main>

          <footer className="site-footer">
            <div className="footer-inner">
              <p className="footer-note">
                &copy; {new Date().getFullYear()} {PROFILE.name}
              </p>
              <p className="footer-note">Built with Antigravity · Hosted on GitHub Pages</p>
            </div>
          </footer>
        </div>
      </div>

      <CaseStudyDialog
        project={selectedEntry}
        projectIndex={selectedIndex}
        totalProjects={activeCollection.length}
        origin={dialogOrigin}
        prevProject={prevEntry}
        nextProject={nextEntry}
        onSelectProject={(entry) => handleInspectEntry(entry, null)}
        onClose={() => setSelectedEntry(null)}
      />

      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onInspectProject={(project) => handleInspectProject(project, null)}
        onPinLandmark={handlePinLandmark}
        onCopyEmail={handleCopyEmail}
      />

      <ScrollLandmark
        landmark={landmark}
        onPin={setLandmark}
        onClear={() => setLandmark(null)}
      />
    </MotionConfig>
  );
}
