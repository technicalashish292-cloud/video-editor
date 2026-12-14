import { useState } from 'react';
import { ArrowUpRight, Film, Instagram, Layers, Play, X, Youtube } from 'lucide-react';
import {
  CATEGORY_FILTERS,
  type ProjectCategory,
  type VideoProject,
} from '../data/portfolioData';

interface ProjectVaultProps {
  projects: VideoProject[];
  activeCategory: ProjectCategory;
  activeToolFilter: string | null;
  onSelectCategory: (category: ProjectCategory) => void;
  onClearToolFilter: () => void;
  onOpenProject: (project: VideoProject) => void;
}

function YouTubeProjectCard({
  project,
  onOpen,
}: {
  project: VideoProject;
  onOpen: (project: VideoProject) => void;
}) {
  const [imgSrc, setImgSrc] = useState(project.thumbnail);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImgError = () => {
    if (project.fallbackThumbnail && imgSrc !== project.fallbackThumbnail) {
      setImgSrc(project.fallbackThumbnail);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-300/75 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] dark:border-white/[0.08] dark:bg-[#0e0f14] dark:hover:border-amber-400/35 dark:hover:shadow-[0_22px_50px_rgba(0,0,0,0.6)]">
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Play YouTube video: ${project.title}`}
        className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500 cursor-pointer"
      >
        {/* 16:9 Real YouTube Thumbnail */}
        <div className="relative aspect-video w-full overflow-hidden bg-stone-950">
          {!imgFailed ? (
            <img
              src={imgSrc}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={handleImgError}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.accentTone} p-6 text-center text-white`}
            >
              <Film className="mb-2 h-8 w-8 text-amber-400" aria-hidden="true" />
              <span className="text-xs font-medium text-stone-300">{project.categoryLabel}</span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-75 transition-opacity duration-200 group-hover:opacity-95" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-amber-300 group-hover:bg-amber-400 group-hover:text-stone-950">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </span>
          </div>

          <span className="font-mono-code absolute right-3 bottom-2.5 text-[11px] font-medium tracking-wider text-white/95 drop-shadow">
            {project.client} · {project.durationLabel}
          </span>
        </div>

        {/* Card Editorial Body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="text-[11px] font-semibold tracking-[0.12em] text-amber-700 uppercase dark:text-amber-400">
            {project.categoryLabel}
          </p>

          <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-stone-950 transition-colors group-hover:text-amber-700 dark:text-[#f7f5f0] dark:group-hover:text-amber-400 sm:text-[17px]">
            {project.title}
          </h3>

          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
            {project.description}
          </p>

          <div className="mt-auto pt-5">
            <div className="flex items-center justify-between border-t border-stone-200/80 pt-4 text-xs dark:border-white/[0.06]">
              <span className="inline-flex items-center gap-1.5 font-medium text-stone-500 dark:text-stone-400">
                <Layers className="h-3.5 w-3.5 text-stone-400 dark:text-stone-500" aria-hidden="true" />
                <span>{project.primaryTool}</span>
              </span>

              <span className="inline-flex items-center gap-1 font-semibold text-stone-900 transition-colors group-hover:text-amber-700 dark:text-stone-100 dark:group-hover:text-amber-400">
                <span>Play Video</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}

function InstagramReelCard({
  project,
  onOpen,
}: {
  project: VideoProject;
  onOpen: (project: VideoProject) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-300/75 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] dark:border-white/[0.08] dark:bg-[#0e0f14] dark:hover:border-amber-400/35 dark:hover:shadow-[0_22px_50px_rgba(0,0,0,0.6)]">
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Play Instagram Reel: ${project.title}`}
        className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500 cursor-pointer"
      >
        {/* 4:5 Vertical Real Instagram Reel Thumbnail */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-950">
          {!imgFailed ? (
            <img
              src={project.thumbnail}
              alt={project.title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.accentTone} p-5 text-center text-white`}
            >
              <Instagram className="mb-2 h-8 w-8 text-amber-400" aria-hidden="true" />
              <span className="text-xs font-medium text-stone-300">{project.client}</span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25 opacity-80 transition-opacity duration-200 group-hover:opacity-95" />

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:border-amber-300 group-hover:bg-amber-400 group-hover:text-stone-950">
              <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
            </span>
          </div>

          <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2 text-[11px] font-medium text-white/95">
            <span className="truncate">{project.client}</span>
            {project.statsLabel && (
              <span className="font-mono-code shrink-0 text-amber-300">{project.statsLabel}</span>
            )}
          </div>
        </div>

        {/* Compact Reel Info */}
        <div className="flex flex-1 flex-col p-4">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-amber-700 uppercase dark:text-amber-400">
            {project.categoryLabel}
          </p>
          <h3 className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-stone-950 transition-colors group-hover:text-amber-700 dark:text-[#f7f5f0] dark:group-hover:text-amber-400">
            {project.title}
          </h3>
          <div className="mt-auto pt-3">
            <div className="flex items-center justify-between border-t border-stone-200/80 pt-3 text-[11px] dark:border-white/[0.06]">
              <span className="text-stone-500 dark:text-stone-400">{project.primaryTool}</span>
              <span className="inline-flex items-center gap-1 font-semibold text-stone-900 group-hover:text-amber-700 dark:text-stone-100 dark:group-hover:text-amber-400">
                <span>Watch Reel</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </button>
    </article>
  );
}

export function ProjectVault({
  projects,
  activeCategory,
  activeToolFilter,
  onSelectCategory,
  onClearToolFilter,
  onOpenProject,
}: ProjectVaultProps) {
  const youtubeProjects = projects.filter((p) => p.platform === 'youtube');
  const reelProjects = projects.filter((p) => p.platform === 'instagram');

  return (
    <section id="projects" className="relative z-10 px-4 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        {/* Centered Editorial Header */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase dark:text-amber-400">
            Selected Work
          </p>
          <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-stone-950 dark:text-[#f7f5f0] sm:text-4xl [text-wrap:balance]">
            Films, Documentaries &amp; <span className="italic">Scroll-Stopping</span> Reels
          </h2>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter portfolio projects by category"
        >
          {CATEGORY_FILTERS.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 whitespace-nowrap shrink-0 cursor-pointer sm:px-5 sm:text-sm ${
                  isActive
                    ? 'bg-stone-950 text-[#f7f5f0] shadow-sm dark:bg-amber-400 dark:text-stone-950'
                    : 'border border-stone-300/80 bg-white/80 text-stone-600 hover:border-stone-400 hover:text-stone-950 dark:border-white/[0.09] dark:bg-[#0e0f14] dark:text-stone-400 dark:hover:border-white/20 dark:hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Software Filter Notice */}
        {activeToolFilter && (
          <div className="mt-5 flex items-center justify-center gap-3 text-xs text-stone-600 dark:text-stone-400">
            <span>
              Filtered by{' '}
              <strong className="font-semibold text-stone-950 dark:text-white">
                {activeToolFilter}
              </strong>
            </span>
            <button
              type="button"
              onClick={onClearToolFilter}
              className="inline-flex items-center gap-1 font-semibold text-amber-700 underline underline-offset-4 hover:text-amber-600 dark:text-amber-400 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear filter</span>
            </button>
          </div>
        )}

        {projects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-stone-300/80 bg-white/80 px-6 py-12 text-center dark:border-white/[0.08] dark:bg-[#0e0f14]">
            <p className="font-editorial text-lg font-semibold text-stone-950 dark:text-white">
              No projects match this filter combination
            </p>
            <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
              Reset the category or tool filter to browse all YouTube films and Instagram Reels.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                onClearToolFilter();
              }}
              className="mt-5 rounded-full bg-stone-950 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 cursor-pointer"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-14" data-testid="projects-grid">
            {/* YouTube 16:9 Films & Documentaries Grid */}
            {youtubeProjects.length > 0 && (
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-stone-300/70 pb-3 dark:border-white/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <Youtube className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <h3 className="font-editorial text-xl font-semibold text-stone-950 dark:text-[#f7f5f0]">
                      YouTube AI Short Films &amp; Documentaries
                    </h3>
                  </div>
                  <span className="font-mono-code text-xs text-stone-500 dark:text-stone-400">
                    {youtubeProjects.length} Videos
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {youtubeProjects.map((project) => (
                    <YouTubeProjectCard
                      key={project.id}
                      project={project}
                      onOpen={onOpenProject}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Vertical 4:5 Instagram Reels Grid */}
            {reelProjects.length > 0 && (
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-stone-300/70 pb-3 dark:border-white/[0.08]">
                  <div className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                    <h3 className="font-editorial text-xl font-semibold text-stone-950 dark:text-[#f7f5f0]">
                      Instagram Reels &amp; Claude AI Promos
                    </h3>
                  </div>
                  <span className="font-mono-code text-xs text-stone-500 dark:text-stone-400">
                    {reelProjects.length} Unique Reels
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {reelProjects.map((project) => (
                    <InstagramReelCard
                      key={project.id}
                      project={project}
                      onOpen={onOpenProject}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
