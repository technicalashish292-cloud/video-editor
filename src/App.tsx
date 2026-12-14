import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  PROFILE,
  VIDEO_PROJECTS,
  type ProjectCategory,
  type VideoProject,
} from './data/portfolioData';
import { filterProjects, getAdjacentProjectId } from './utils/portfolioLogic';
import { ConstellationBackground } from './components/ConstellationBackground';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectVault } from './components/ProjectVault';
import { ServicesProcessSection } from './components/ServicesProcessSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { VideoLightbox } from './components/VideoLightbox';

const THEME_STORAGE_KEY = 'ram_ashish_portfolio_theme_v2';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [activeToolFilter, setActiveToolFilter] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const filteredProjects = useMemo(
    () => filterProjects(VIDEO_PROJECTS, activeCategory, activeToolFilter),
    [activeCategory, activeToolFilter]
  );

  const activeProject: VideoProject | null = useMemo(() => {
    if (!activeProjectId) return null;
    return VIDEO_PROJECTS.find((p) => p.id === activeProjectId) ?? null;
  }, [activeProjectId]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleWatchShowreel = useCallback((project?: VideoProject) => {
    setActiveProjectId(project?.id ?? VIDEO_PROJECTS[0].id);
  }, []);

  const handleSelectTool = useCallback(
    (toolKey: string) => {
      setActiveToolFilter((prev) => {
        const next = prev === toolKey ? null : toolKey;
        if (next) {
          setActiveCategory('all');
          window.setTimeout(() => scrollToSection('projects'), 80);
        }
        return next;
      });
    },
    [scrollToSection]
  );

  const handleJumpToCategory = useCallback(
    (category: ProjectCategory, toolKey?: string | null) => {
      setActiveCategory(category);
      setActiveToolFilter(toolKey ?? null);
      window.setTimeout(() => scrollToSection('projects'), 60);
    },
    [scrollToSection]
  );

  const handleNavigateLightbox = useCallback(
    (direction: 'prev' | 'next') => {
      if (!activeProjectId) return;
      const pool = filteredProjects.length > 0 ? filteredProjects : VIDEO_PROJECTS;
      const nextId = getAdjacentProjectId(pool, activeProjectId, direction);
      if (nextId) setActiveProjectId(nextId);
    },
    [activeProjectId, filteredProjects]
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f7f5f0] text-[#111114] transition-colors duration-200 dark:bg-[#070709] dark:text-[#f7f5f0]">
      <ConstellationBackground theme={theme} />

      <Header onNavigateContact={() => scrollToSection('contact')} />

      <main className="relative z-10">
        <HeroSection
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onWatchShowreel={handleWatchShowreel}
        />

        <ProjectVault
          projects={filteredProjects}
          activeCategory={activeCategory}
          activeToolFilter={activeToolFilter}
          onSelectCategory={setActiveCategory}
          onClearToolFilter={() => setActiveToolFilter(null)}
          onOpenProject={(project) => setActiveProjectId(project.id)}
        />

        <ServicesProcessSection
          activeToolFilter={activeToolFilter}
          onSelectTool={handleSelectTool}
          onJumpToCategory={handleJumpToCategory}
        />

        <FaqSection />

        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-stone-300/80 px-4 py-8 dark:border-white/[0.07] sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400 sm:flex-row">
          <p>
            © 2026 {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
          </p>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 font-medium text-stone-600 transition-colors hover:text-stone-950 dark:text-stone-400 dark:hover:text-amber-400"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <VideoLightbox
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onNavigate={handleNavigateLightbox}
      />
    </div>
  );
}
