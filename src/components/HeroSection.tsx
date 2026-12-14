import { useEffect, useState } from 'react';
import { Clapperboard, Film, MessageCircle, Moon, Play, Sun } from 'lucide-react';
import {
  HERO_STATS,
  PROFILE,
  VIDEO_PROJECTS,
  type VideoProject,
} from '../data/portfolioData';

interface HeroSectionProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onWatchShowreel: (project?: VideoProject) => void;
}

export function HeroSection({
  theme,
  onToggleTheme,
  onWatchShowreel,
}: HeroSectionProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(PROFILE.typewriterPhrases[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Lead directly with Rishi Markandeya (LyfPS6miOvk, 964K+ views) + next 3 YouTube hits
  const featuredReels: VideoProject[] = VIDEO_PROJECTS.filter(
    (p) => p.platform === 'youtube'
  ).slice(0, 4);
  const currentReel = featuredReels[activeReelIdx] ?? VIDEO_PROJECTS[0];

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const currentPhrase = PROFILE.typewriterPhrases[phraseIndex];
    const delay = isDeleting
      ? 35
      : charCount === currentPhrase.length
        ? 2300
        : 62;

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentPhrase.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentPhrase.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setPhraseIndex((idx) => (idx + 1) % PROFILE.typewriterPhrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, phraseIndex]);

  useEffect(() => {
    setHeroImgFailed(false);
  }, [activeReelIdx]);

  const typedText = PROFILE.typewriterPhrases[phraseIndex].slice(0, charCount);

  return (
    <section id="about" className="relative z-10 px-4 pt-7 pb-12 sm:px-6 lg:pt-9 lg:pb-16">
      <div className="mx-auto max-w-6xl">
        {/* Studio Welcome Typewriter Ribbon + Theme Toggle Utility */}
        <div className="mb-10 flex items-center justify-between gap-3 sm:mb-12">
          <div className="hidden sm:block sm:w-28" aria-hidden="true" />

          <div className="flex min-w-0 items-center gap-2 rounded-full border border-stone-300/80 bg-white/80 px-3.5 py-2 text-[11px] font-medium tracking-[0.12em] text-stone-700 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0e0f14]/85 dark:text-stone-300 sm:px-4 sm:text-xs sm:tracking-[0.14em]">
            <Film className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <span className="font-mono-code min-w-[16ch] truncate text-center sm:min-w-[30ch]">
              {typedText}
              <span className="animate-caret ml-0.5 text-amber-500" aria-hidden="true">
                |
              </span>
            </span>
          </div>

          <div className="flex shrink-0 justify-end sm:w-28">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-stone-300/80 bg-white/80 px-3.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-white/[0.09] dark:bg-[#0e0f14]/85 dark:text-stone-300 dark:hover:border-white/20 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-stone-700" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Split 2-Column Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Headline, Bio & Actions */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-xs font-semibold tracking-wide text-amber-700 dark:text-amber-400">
              {PROFILE.availability}
            </p>

            <h1 className="font-editorial text-[clamp(2.65rem,5vw,4.35rem)] font-semibold leading-[1.03] tracking-[-0.025em] text-stone-950 dark:text-[#f7f5f0] [text-wrap:balance]">
              {PROFILE.headlineStart}
              <span className="italic text-amber-700 dark:text-amber-400">
                {PROFILE.headlineAccent}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 dark:text-stone-400 sm:text-[17px]">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onWatchShowreel(currentReel)}
                className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-stone-950 px-6 text-sm font-semibold text-[#f7f5f0] shadow-[0_12px_28px_rgba(0,0,0,0.16)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-amber-400 dark:text-stone-950 dark:shadow-[0_0_28px_rgba(251,191,36,0.2)] dark:hover:bg-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Watch Featured Film</span>
              </button>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-stone-300 bg-white px-6 text-sm font-semibold text-stone-900 transition-all duration-150 hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-white/[0.12] dark:bg-[#0f1014] dark:text-[#f7f5f0] dark:hover:border-amber-400/40 dark:hover:bg-[#16171d] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Featured 964K Rishi Markandeya Film Monitor */}
          <div className="relative flex flex-col lg:col-span-5">
            <div className="group relative flex min-h-[320px] flex-1 overflow-hidden rounded-2xl border border-stone-300/80 bg-stone-950 shadow-[0_24px_60px_rgba(0,0,0,0.16)] dark:border-white/[0.1] dark:shadow-[0_28px_70px_rgba(0,0,0,0.7)] lg:min-h-[395px]">
              {!heroImgFailed ? (
                <img
                  src={currentReel.thumbnail}
                  alt={`${currentReel.title} — Featured project thumbnail`}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div
                  className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${currentReel.accentTone} p-8 text-center text-white`}
                >
                  <Film className="mb-3 h-10 w-10 text-amber-400" aria-hidden="true" />
                  <p className="font-editorial text-lg font-semibold">{currentReel.title}</p>
                </div>
              )}

              {/* Scrim for crisp readability */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/60" />

              {/* Top minimal editorial strip + scene cut switcher */}
              <div className="absolute top-4 right-4 left-4 z-10 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs text-white/90">
                  <span className="font-mono-code tracking-wider">
                    FEATURED · {currentReel.statsLabel ?? currentReel.resolution}
                  </span>
                  <span className="font-mono-code text-white/80">{currentReel.durationLabel}</span>
                </div>

                <div
                  className="flex items-center gap-1.5"
                  role="group"
                  aria-label="Preview featured videos"
                >
                  {featuredReels.map((reel, idx) => (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReelIdx(idx)}
                      aria-label={`Preview featured video ${idx + 1}: ${reel.title}`}
                      aria-pressed={idx === activeReelIdx}
                      className={`h-1.5 flex-1 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeReelIdx
                          ? 'bg-amber-400'
                          : 'bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Center interactive play trigger */}
              <button
                type="button"
                onClick={() => onWatchShowreel(currentReel)}
                aria-label={`Play featured video: ${currentReel.title}`}
                className="absolute inset-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-400 cursor-pointer"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:border-amber-300 group-hover:bg-amber-400 group-hover:text-stone-950">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
              </button>

              {/* Bottom left caption with generous right clearance for desktop floating badge */}
              <div className="pointer-events-none absolute right-4 bottom-4 left-4 z-10 sm:pr-64">
                <p className="text-[11px] font-semibold tracking-wider text-amber-400 uppercase">
                  {currentReel.categoryLabel}
                </p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white">
                  {currentReel.title}
                </p>
              </div>
            </div>

            {/* Anchored bottom-right milestone card */}
            <div className="mt-3 flex items-center gap-3 self-end rounded-xl border border-stone-300/80 bg-white px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.08)] dark:border-white/[0.1] dark:bg-[#111217]/95 dark:shadow-[0_18px_42px_rgba(0,0,0,0.6)] sm:absolute sm:-right-3 sm:-bottom-5 sm:z-20 sm:mt-0 sm:backdrop-blur-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <Clapperboard className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-950 dark:text-[#f7f5f0]">
                  {PROFILE.experienceTitle}
                </p>
                <p className="text-[11px] text-stone-500 dark:text-stone-400">
                  {PROFILE.experienceSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip directly below the split */}
        <div
          className="mt-12 grid grid-cols-2 gap-4 sm:mt-14 lg:grid-cols-4 lg:gap-5"
          data-testid="stats-grid"
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-stone-300/70 bg-white/85 px-5 py-6 text-center transition-colors duration-200 hover:border-amber-500/50 dark:border-white/[0.07] dark:bg-[#0e0f14]/90 dark:hover:border-amber-400/30"
            >
              <p className="font-mono-code text-2xl font-bold tracking-tight text-stone-950 dark:text-[#f7f5f0] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-stone-500 dark:text-stone-400 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
