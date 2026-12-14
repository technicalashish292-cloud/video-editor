import { ArrowUpRight, AudioLines, Cpu, Film, Sparkles } from 'lucide-react';
import {
  PROCESS_STEPS,
  SERVICES,
  SKILLS_ARSENAL,
  type ProjectCategory,
  type SkillTool,
} from '../data/portfolioData';

interface ServicesProcessSectionProps {
  activeToolFilter: string | null;
  onSelectTool: (toolKey: string) => void;
  onJumpToCategory: (category: ProjectCategory, toolKey?: string | null) => void;
}

function ToolIcon({ iconKey }: { iconKey: SkillTool['iconKey'] }) {
  switch (iconKey) {
    case 'film':
      return <Film className="h-5 w-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case 'audio':
      return <AudioLines className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ServicesProcessSection({
  activeToolFilter,
  onSelectTool,
  onJumpToCategory,
}: ServicesProcessSectionProps) {
  const handleServiceExplore = (title: string) => {
    const lower = title.toLowerCase();
    if (lower.includes('reel')) {
      onJumpToCategory('reels', null);
    } else if (lower.includes('promo')) {
      onJumpToCategory('all', 'Claude AI');
    } else {
      onJumpToCategory('documentary', null);
    }
  };

  return (
    <>
      {/* Services Section */}
      <section id="services" className="relative z-10 px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 border-b border-stone-300/80 pb-6 dark:border-white/[0.08] md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase dark:text-amber-400">
                Services
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-stone-950 dark:text-[#f7f5f0] sm:text-4xl [text-wrap:balance]">
                What I cut &amp; deliver
              </h2>
            </div>
            <p className="max-w-md text-sm text-stone-600 dark:text-stone-400">
              Focused formats built for viewer retention—edited in Premiere Pro and enhanced with
              Claude AI motion text.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="flex flex-col justify-between rounded-2xl border border-stone-300/75 bg-white/85 p-6 transition-colors hover:border-amber-500/50 dark:border-white/[0.08] dark:bg-[#0e0f14]/90 dark:hover:border-amber-400/35 sm:p-7"
              >
                <div>
                  <span className="font-mono-code text-xs font-semibold text-amber-700 dark:text-amber-400">
                    {service.number}.
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-stone-950 dark:text-[#f7f5f0]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-stone-200/80 pt-4 dark:border-white/[0.06]">
                  <p className="text-xs text-stone-500 dark:text-stone-400">{service.highlights}</p>
                  <button
                    type="button"
                    onClick={() => handleServiceExplore(service.title)}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-stone-950 transition-colors hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300 cursor-pointer"
                  >
                    <span>See related work</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works + Honest Tools Section */}
      <section id="process" className="relative z-10 px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-16">
          {/* How it works — 3 clean editorial steps */}
          <div>
            <div className="text-center">
              <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase dark:text-amber-400">
                How it works
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-stone-950 dark:text-[#f7f5f0] sm:text-4xl [text-wrap:balance]">
                Simple, clear 3-step workflow
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-stone-300/75 bg-white/80 p-6 dark:border-white/[0.08] dark:bg-[#0e0f14]/85 sm:p-7"
                >
                  <span className="font-mono-code text-xs font-semibold tracking-wider text-amber-700 dark:text-amber-400">
                    STEP {step.number}
                  </span>
                  <h3 className="font-editorial mt-3 text-xl font-semibold text-stone-950 dark:text-[#f7f5f0]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Honest Toolkit (Premiere Pro & Claude AI — zero DaVinci/After Effects) */}
          <div id="skills">
            <div className="flex flex-col justify-between gap-3 border-b border-stone-300/80 pb-5 dark:border-white/[0.08] sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase dark:text-amber-400">
                  Editing Stack
                </p>
                <h2 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-stone-950 dark:text-[#f7f5f0] sm:text-3xl">
                  Built with Premiere Pro &amp; Claude AI
                </h2>
              </div>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Click any tool to filter the Visual Vault
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SKILLS_ARSENAL.map((skill) => {
                const isSelected = activeToolFilter === skill.toolKey;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => onSelectTool(skill.toolKey)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-start gap-3 rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer ${
                      isSelected
                        ? 'border-amber-500 bg-amber-500/10 dark:border-amber-400/70 dark:bg-amber-400/10'
                        : 'border-stone-300/75 bg-white/85 hover:border-amber-500/50 dark:border-white/[0.08] dark:bg-[#0e0f14]/90 dark:hover:border-amber-400/35'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-amber-500 text-stone-950'
                          : 'bg-stone-100 text-stone-700 group-hover:bg-stone-950 group-hover:text-white dark:bg-white/[0.06] dark:text-amber-400 dark:group-hover:bg-amber-400 dark:group-hover:text-stone-950'
                      }`}
                    >
                      <ToolIcon iconKey={skill.iconKey} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-stone-950 dark:text-[#f7f5f0]">
                        {skill.name}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-amber-700 dark:text-amber-400/90">
                        {skill.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                        {skill.specialty}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
