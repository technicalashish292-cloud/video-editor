import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  Instagram,
  Layers,
  X,
  Youtube,
} from 'lucide-react';
import type { VideoProject } from '../data/portfolioData';

interface VideoLightboxProps {
  project: VideoProject | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function VideoLightbox({ project, onClose, onNavigate }: VideoLightboxProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  // Keyboard shortcuts: Escape to close, Left/Right to switch projects
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate('next');
      } else if (e.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const isInstagram = project.platform === 'instagram' && Boolean(project.instagramId);
  const isYouTube = project.platform === 'youtube' && Boolean(project.youtubeId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative flex max-h-[92vh] w-full flex-col overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#0b0c10] text-white shadow-[0_32px_90px_rgba(0,0,0,0.85)] ${
          isInstagram ? 'max-w-3xl' : 'max-w-4xl'
        }`}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-amber-400 uppercase">
              {project.categoryLabel} · {project.client} · {project.year}
            </p>
            <h2
              id="lightbox-project-title"
              className="font-editorial mt-0.5 truncate text-base font-semibold text-white sm:text-xl"
            >
              {project.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-stone-300 transition-colors hover:bg-white/[0.12] hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-stone-300 transition-colors hover:bg-white/[0.12] hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.08] text-white transition-colors hover:border-amber-400 hover:bg-amber-400 hover:text-stone-950 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded Player Area */}
        {isYouTube ? (
          <div className="relative aspect-video w-full bg-black" data-testid="youtube-player">
            <iframe
              key={project.youtubeId}
              src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
              title={project.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : isInstagram ? (
          <div
            className="grid grid-cols-1 gap-6 bg-black/50 p-5 sm:p-6 md:grid-cols-12"
            data-testid="instagram-player"
          >
            <div className="flex justify-center md:col-span-7">
              <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-white/[0.1] bg-black">
                <iframe
                  key={project.instagramId}
                  src={`https://www.instagram.com/reel/${project.instagramId}/embed/`}
                  title={project.title}
                  className="h-[520px] w-full border-0 bg-black"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 md:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-amber-400 uppercase">
                  Reel Breakdown
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  {project.description}
                </p>

                <div className="mt-5 space-y-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-stone-500">Account</span>
                    <span className="font-semibold text-white">{project.client}</span>
                  </div>
                  {project.statsLabel && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-stone-500">Engagement</span>
                      <span className="font-mono-code font-semibold text-amber-400">
                        {project.statsLabel}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-stone-500">Primary Tool</span>
                    <span className="font-semibold text-white">{project.primaryTool}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-stone-500">Workflow</span>
                    <span className="text-right text-stone-200">
                      {project.softwareStack.join(' · ')}
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={project.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 text-xs font-semibold text-stone-950 transition-colors hover:bg-amber-300"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Open Reel on Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ) : (
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            {!imgError ? (
              <img
                src={project.thumbnail}
                alt={project.title}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full bg-black object-contain"
              />
            ) : (
              <div
                className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.accentTone}`}
              >
                <Film className="h-12 w-12 text-amber-400" aria-hidden="true" />
              </div>
            )}
          </div>
        )}

        {/* Footer Info Bar for YouTube & Showcase Items */}
        {!isInstagram && (
          <div className="grid grid-cols-1 items-center gap-5 p-5 sm:p-6 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="text-sm leading-relaxed text-zinc-300">{project.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <Layers className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                  {project.softwareStack.join(' · ')}
                </span>
                {project.statsLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-code font-semibold text-amber-400">
                      {project.statsLabel}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex md:col-span-4 md:justify-end">
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 md:w-auto whitespace-nowrap"
              >
                <Youtube className="h-4 w-4 text-rose-600" aria-hidden="true" />
                <span>Watch on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
