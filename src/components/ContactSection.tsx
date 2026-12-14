import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildWhatsAppInquiryUrl,
  loadSavedInquiries,
  saveInquiryToStorage,
  validateInquiry,
  type InquiryFormData,
  type StoredInquiry,
} from '../utils/portfolioLogic';

const INITIAL_FORM: InquiryFormData = {
  name: '',
  projectType: 'Reel',
  details: '',
};

const VIDEO_TYPES = [
  'Reel',
  'Promo video',
  'Documentary edit',
  'AI short film',
];

export function ContactSection() {
  const [form, setForm] = useState<InquiryFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormData, string>>>({});
  const [copiedField, setCopiedField] = useState<'email' | 'message' | null>(null);
  const [submittedInquiries, setSubmittedInquiries] = useState<StoredInquiry[]>([]);
  const [readyBrief, setReadyBrief] = useState<{
    inquiry: StoredInquiry;
    waUrl: string;
    plainMessage: string;
  } | null>(null);

  useEffect(() => {
    setSubmittedInquiries(loadSavedInquiries(window.localStorage));
  }, []);

  const handleCopy = async (value: string, field: 'email' | 'message') => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      }
    } catch {
      // Ignore clipboard permission restrictions
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateInquiry(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const cleanInquiry: StoredInquiry = {
      name: form.name.trim(),
      projectType: form.projectType,
      details: form.details.trim(),
      id: `inq-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };

    const nextList = saveInquiryToStorage(window.localStorage, cleanInquiry);
    setSubmittedInquiries(nextList);

    const waUrl = buildWhatsAppInquiryUrl(PROFILE.phoneDigits, cleanInquiry);
    const plainMessage = `Hi Ram Ashish, I'm ${cleanInquiry.name}. Project type: ${cleanInquiry.projectType}. Details: ${cleanInquiry.details}`;

    setReadyBrief({
      inquiry: cleanInquiry,
      waUrl,
      plainMessage,
    });
    setErrors({});
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="relative z-10 px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl border border-stone-300/80 bg-white/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.06)] dark:border-white/[0.08] dark:bg-[#0e0f14]/95 dark:shadow-[0_28px_80px_rgba(0,0,0,0.6)] sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Direct Contact Hub */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-amber-700 uppercase dark:text-amber-400">
                  Start a project
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-stone-950 dark:text-[#f7f5f0] sm:text-4xl [text-wrap:balance]">
                  Let&apos;s cut your next <span className="italic">standout</span> video.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400 sm:text-base">
                  Share your reel, promo, or documentary idea on WhatsApp or reach out directly.
                </p>

                <div className="mt-8 space-y-3.5">
                  {/* Direct Email — Click to Copy */}
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label={`Copy email address ${PROFILE.email}`}
                    className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-stone-300/80 bg-stone-50/80 px-4 py-4 text-left transition-colors hover:border-amber-500/50 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-amber-400/35 dark:hover:bg-white/[0.06] cursor-pointer"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-white dark:bg-white/[0.08] dark:text-amber-400">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                          {copiedField === 'email'
                            ? 'Email copied to clipboard'
                            : 'Email (Click to copy)'}
                        </p>
                        <p className="truncate text-sm font-semibold text-stone-950 dark:text-[#f7f5f0]">
                          {PROFILE.email}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-stone-400 transition-colors group-hover:text-stone-900 dark:group-hover:text-amber-400">
                      {copiedField === 'email' ? (
                        <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  {/* Call / WhatsApp */}
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-stone-300/80 bg-stone-50/80 px-4 py-4 text-left transition-colors hover:border-amber-500/50 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-amber-400/35 dark:hover:bg-white/[0.06]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-white dark:bg-white/[0.08] dark:text-amber-400">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                          WhatsApp &amp; Call · {PROFILE.location}
                        </p>
                        <p className="font-mono-code truncate text-sm font-semibold text-stone-950 dark:text-[#f7f5f0]">
                          {PROFILE.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-stone-900 dark:group-hover:text-amber-400"
                      aria-hidden="true"
                    />
                  </a>

                  {/* Instagram */}
                  <a
                    href={PROFILE.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-stone-300/80 bg-stone-50/80 px-4 py-4 transition-colors hover:border-amber-500/50 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-amber-400/35 dark:hover:bg-white/[0.06]"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-white dark:bg-white/[0.08] dark:text-amber-400">
                        <Instagram className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
                          Instagram
                        </p>
                        <p className="truncate text-sm font-semibold text-stone-950 dark:text-[#f7f5f0]">
                          {PROFILE.instagramHandle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-stone-900 dark:group-hover:text-amber-400"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {submittedInquiries.length > 0 && (
                <div
                  className="mt-6 border-t border-stone-300/70 pt-4 text-xs text-stone-500 dark:border-white/[0.07] dark:text-stone-400"
                  data-testid="saved-inquiries-summary"
                >
                  Saved project briefs on this device:{' '}
                  <strong className="font-mono-code font-semibold text-stone-900 dark:text-white">
                    {submittedInquiries.length}
                  </strong>{' '}
                  · Latest: {submittedInquiries[0].name} ({submittedInquiries[0].projectType})
                </div>
              )}
            </div>

            {/* Right Column: Streamlined Send on WhatsApp Form */}
            <div className="lg:col-span-7">
              {readyBrief ? (
                <div
                  className="flex h-full flex-col justify-center rounded-2xl border border-amber-500/35 bg-amber-500/[0.06] p-6 sm:p-8"
                  role="status"
                  data-testid="inquiry-confirmation"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500 text-stone-950">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-editorial mt-4 text-2xl font-semibold text-stone-950 dark:text-[#f7f5f0]">
                    Your WhatsApp brief is ready, {readyBrief.inquiry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                    Project type:{' '}
                    <strong className="font-semibold text-stone-950 dark:text-white">
                      {readyBrief.inquiry.projectType}
                    </strong>
                    . Tap below to send this pre-filled message directly to Ram Ashish on WhatsApp.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={readyBrief.waUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-testid="whatsapp-launch-link"
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Open WhatsApp &amp; Send</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(readyBrief.plainMessage, 'message')}
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 dark:border-white/15 dark:bg-white/[0.05] dark:text-stone-200 dark:hover:bg-white/10 cursor-pointer"
                    >
                      {copiedField === 'message' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setReadyBrief(null)}
                      className="text-xs font-semibold text-stone-500 underline underline-offset-4 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white cursor-pointer"
                    >
                      Edit another brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-1.5 block text-xs font-medium text-stone-700 dark:text-stone-300"
                    >
                      Your name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, name: e.target.value }));
                        if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                      }}
                      placeholder="e.g. Rahul Sharma"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full rounded-xl border border-stone-300/90 bg-stone-50/70 px-4 py-3 text-sm text-stone-950 placeholder:text-stone-400 transition-colors focus:border-amber-500 focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-white dark:placeholder:text-stone-500 dark:focus:border-amber-400 dark:focus:bg-white/[0.05]"
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Interactive Project Format Selector */}
                  <div>
                    <span className="mb-2 block text-xs font-medium text-stone-700 dark:text-stone-300">
                      Video format
                    </span>
                    <div
                      className="flex flex-wrap gap-2"
                      role="radiogroup"
                      aria-label="Select video format"
                    >
                      {VIDEO_TYPES.map((type) => {
                        const selected = form.projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setForm((f) => ({ ...f, projectType: type }))}
                            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'bg-stone-950 text-[#f7f5f0] dark:bg-amber-400 dark:text-stone-950'
                                : 'border border-stone-300/80 bg-stone-50/70 text-stone-600 hover:border-stone-400 hover:text-stone-950 dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-stone-300 dark:hover:border-white/20 dark:hover:text-white'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-details"
                      className="mb-1.5 block text-xs font-medium text-stone-700 dark:text-stone-300"
                    >
                      Tell me about your video
                    </label>
                    <textarea
                      id="inquiry-details"
                      rows={4}
                      value={form.details}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, details: e.target.value }));
                        if (errors.details) setErrors((err) => ({ ...err, details: undefined }));
                      }}
                      placeholder="Share your topic, runtime, reference style, or deadline..."
                      aria-invalid={Boolean(errors.details)}
                      className="w-full resize-none rounded-xl border border-stone-300/90 bg-stone-50/70 px-4 py-3 text-sm text-stone-950 placeholder:text-stone-400 transition-colors focus:border-amber-500 focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.03] dark:text-white dark:placeholder:text-stone-500 dark:focus:border-amber-400 dark:focus:bg-white/[0.05]"
                    />
                    {errors.details && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-amber-700 dark:text-amber-400">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-stone-950 px-6 text-sm font-semibold text-[#f7f5f0] transition-all duration-150 hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
