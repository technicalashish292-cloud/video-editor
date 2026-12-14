export type ProjectCategory = 'all' | 'ai-film' | 'documentary' | 'reels';
export type MediaPlatform = 'youtube' | 'instagram';

export interface VideoProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  platform: MediaPlatform;
  externalUrl: string;
  youtubeId?: string;
  instagramId?: string;
  description: string;
  primaryTool: string;
  softwareStack: string[];
  durationLabel: string;
  resolution: string;
  client: string;
  statsLabel?: string;
  year: string;
  thumbnail: string;
  fallbackThumbnail?: string;
  accentTone: string;
}

export interface StatMetric {
  value: string;
  label: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  highlights: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SkillTool {
  id: string;
  name: string;
  subtitle: string;
  toolKey: string;
  iconKey: 'film' | 'cpu' | 'sparkles' | 'audio';
  specialty: string;
}

export interface ProfileData {
  name: string;
  role: string;
  age: number;
  location: string;
  availability: string;
  headlineStart: string;
  headlineAccent: string;
  bio: string;
  experienceTitle: string;
  experienceSubtitle: string;
  email: string;
  phoneDisplay: string;
  phoneDigits: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  typewriterPhrases: string[];
}

export const PROFILE: ProfileData = {
  name: 'Ram Ashish Yadav',
  role: 'Video Editor',
  age: 17,
  location: 'Ghazipur, Uttar Pradesh',
  availability: 'Available for Freelance · Ghazipur, Uttar Pradesh',
  headlineStart: 'Video edits that ',
  headlineAccent: 'stop the scroll.',
  bio: 'I’m Ram Ashish Yadav, a 17-year-old video editor from Ghazipur, Uttar Pradesh. I make reels, promos, AI short films, and documentary-style videos.',
  experienceTitle: '964K+ Views Milestone',
  experienceSubtitle: 'Premiere Pro & Claude AI',
  email: 'technicalashish292@gmail.com',
  phoneDisplay: '+91 63931 21488',
  phoneDigits: '916393121488',
  whatsappUrl: 'https://wa.me/916393121488',
  instagramHandle: '@ram_ashish_das17',
  instagramUrl: 'https://www.instagram.com/ram_ashish_das17/',
  typewriterPhrases: [
    'RAM ASHISH YADAV · EDIT SUITE',
    'PREMIERE PRO & CLAUDE AI WORKFLOW',
    'REELS · PROMOS · DOCUMENTARIES',
  ],
};

export const HERO_STATS: StatMetric[] = [
  { value: '964K+', label: 'Top AI Film Views' },
  { value: '15', label: 'Featured Videos & Reels' },
  { value: '17', label: 'Age · Ghazipur, UP' },
  { value: 'PR + AI', label: 'Premiere Pro & Claude' },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Short reels',
    description:
      'Vertical videos with a strong hook, synced captions, zooms and sound effects.',
    highlights: '9:16 Vertical · Retention Hooks · Hindi & English Captions',
  },
  {
    number: '02',
    title: 'Promo videos',
    description:
      'Titles and motion text for events, debates and announcements.',
    highlights: 'Claude AI Motion Text · Event Teasers · Bold Pacing',
  },
  {
    number: '03',
    title: 'Documentary edits',
    description:
      'Visuals, pacing and music built around your voiceover.',
    highlights: 'AI Short Films · Ground Stories · Emotive Scoring',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'You send',
    description: 'Script or voiceover, footage and a reference video.',
  },
  {
    number: '02',
    title: 'We fix the style',
    description: 'We agree on the look and captions before editing.',
  },
  {
    number: '03',
    title: 'Edit and revise',
    description: 'First draft, your feedback, then the final file.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-to-send',
    question: 'What do I need to send?',
    answer:
      'Share your raw clips or script/voiceover, any brand logo or Hindi/English text you want on screen, and one reference video or reel whose pacing you like. You can send files over Google Drive or directly on WhatsApp.',
  },
  {
    id: 'time-and-cost',
    question: 'How long does it take and what does it cost?',
    answer:
      'Short reels and event promo videos are usually delivered within 24 to 48 hours. Long-form documentaries and AI short films take 3 to 7 days depending on length and scene complexity. Pricing depends on video runtime and edit style—message me on WhatsApp with your idea for a quick, clear quote.',
  },
  {
    id: 'revisions',
    question: 'How do revisions work?',
    answer:
      'Before cutting the full timeline, we lock the caption font, pacing, and visual tone together. Once you review the first draft, I make clean adjustments based on your feedback before exporting the final HD/4K file.',
  },
  {
    id: 'tools-used',
    question: 'Which tools do you use for editing?',
    answer:
      'Every timeline, cut, zoom, caption sync, and audio mix is built in Adobe Premiere Pro, paired with Claude AI for custom motion text, promo visuals, and AI short-film storytelling workflows.',
  },
];

export const CATEGORY_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-film', label: 'AI Short Films' },
  { id: 'documentary', label: 'Documentaries' },
  { id: 'reels', label: 'Instagram Reels' },
];

export const VIDEO_PROJECTS: VideoProject[] = [
  // === 7 REAL YOUTUBE VIDEOS (INCLUDING RISHI MARKANDEYA 964K HIT) ===
  {
    id: 'yt-LyfPS6miOvk',
    title: 'ऋषि मार्कंडेय और इन्द्र की पत्नी उर्वशी की कथा | AI Short Film',
    category: 'ai-film',
    categoryLabel: 'AI Short Film · 964K Views',
    platform: 'youtube',
    youtubeId: 'LyfPS6miOvk',
    externalUrl: 'https://youtu.be/LyfPS6miOvk',
    description:
      '30-minute mythological AI short film built with cohesive visual scenes, emotive voiceover pacing, and full Premiere Pro assembly — crossing 964K+ views.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro', 'AI Video Tools', 'Claude AI'],
    durationLabel: '30:44 · 964K Views',
    resolution: 'YouTube HD',
    client: 'Satlok Ashram Sitapur UP',
    statsLabel: '964K+ Views',
    year: '2026',
    thumbnail: '/assets/thumbs/yt-LyfPS6miOvk.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/LyfPS6miOvk/hqdefault.jpg',
    accentTone: 'from-amber-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'yt-RT9xEGT1Cl4',
    title: 'मुनीन्द्र ऋषि द्वारा हनुमान जी को बोध | AI Short Film',
    category: 'ai-film',
    categoryLabel: 'AI Short Film · Animation',
    platform: 'youtube',
    youtubeId: 'RT9xEGT1Cl4',
    externalUrl: 'https://youtu.be/RT9xEGT1Cl4',
    description:
      'High-retention AI animated storytelling combining expressive visual scenes, cinematic voiceover pacing, and layered sound effects in Premiere Pro.',
    primaryTool: 'AI Video Tools',
    softwareStack: ['AI Video Tools', 'Premiere Pro'],
    durationLabel: 'YouTube HD',
    resolution: 'YouTube',
    client: 'SA Virtual Story',
    year: '2026',
    thumbnail: '/assets/thumbs/yt-RT9xEGT1Cl4.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/RT9xEGT1Cl4/hqdefault.jpg',
    accentTone: 'from-amber-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'yt-auzj8eoMmgU',
    title: 'ऋषि दुर्वासा की कारगुजारी | AI Short Animation Film',
    category: 'ai-film',
    categoryLabel: 'AI Short Film · Animation',
    platform: 'youtube',
    youtubeId: 'auzj8eoMmgU',
    externalUrl: 'https://youtu.be/auzj8eoMmgU',
    description:
      'Complete AI animation edit assembled in Premiere Pro with synchronized dialogue pacing, smooth transitions, and balanced background score.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro', 'AI Video Tools'],
    durationLabel: 'YouTube HD',
    resolution: 'YouTube',
    client: 'Satlok Ashram Sitapur UP',
    year: '2026',
    thumbnail: '/assets/thumbs/yt-auzj8eoMmgU.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/auzj8eoMmgU/hqdefault.jpg',
    accentTone: 'from-orange-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'yt-FTkIA0wvHuE',
    title: 'त्रेतायुग में किसने बनवाया था रामसेतु ? | AI Short Film',
    category: 'ai-film',
    categoryLabel: 'AI Short Film · Mythological',
    platform: 'youtube',
    youtubeId: 'FTkIA0wvHuE',
    externalUrl: 'https://youtu.be/FTkIA0wvHuE',
    description:
      'Epic AI visual narrative cut for viewer retention with seamless scene flow, dramatic audio cues, and clean chapter pacing.',
    primaryTool: 'AI Video Tools',
    softwareStack: ['AI Video Tools', 'Premiere Pro'],
    durationLabel: 'YouTube HD',
    resolution: 'YouTube',
    client: 'Satlok Ashram Sitapur UP',
    year: '2026',
    thumbnail: '/assets/thumbs/yt-FTkIA0wvHuE.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/FTkIA0wvHuE/hqdefault.jpg',
    accentTone: 'from-yellow-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'yt-UU9V9I7Ir_0',
    title: 'तैमूर लंग की कहानी । कैसे मिला 7 पीढ़ी का राज ? | AI Short Film',
    category: 'ai-film',
    categoryLabel: 'AI Short Film · Historical',
    platform: 'youtube',
    youtubeId: 'UU9V9I7Ir_0',
    externalUrl: 'https://youtu.be/UU9V9I7Ir_0',
    description:
      'Historical AI animated story structured around voiceover beats, intense sound effects, and tight Premiere Pro timeline cuts.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro', 'AI Video Tools', 'Claude AI'],
    durationLabel: 'YouTube HD',
    resolution: 'YouTube',
    client: 'Satlok Ashram Sitapur UP',
    year: '2026',
    thumbnail: '/assets/thumbs/yt-UU9V9I7Ir_0.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/UU9V9I7Ir_0/hqdefault.jpg',
    accentTone: 'from-stone-900/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'yt-nMSuJJ-K07c',
    title: 'सुल्तानठेर, अमरोहा (UP): झोपड़ी से पक्के मकान तक की भावुक कहानी',
    category: 'documentary',
    categoryLabel: 'Documentary · Ground Story',
    platform: 'youtube',
    youtubeId: 'nMSuJJ-K07c',
    externalUrl: 'https://youtu.be/nMSuJJ-K07c',
    description:
      'Emotional real-life ground documentary cut in Premiere Pro with clean interview sequencing, natural B-roll flow, and emotive background music.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro'],
    durationLabel: 'YouTube HD',
    resolution: 'YouTube',
    client: 'Satlok Ashram',
    year: '2026',
    thumbnail: '/assets/thumbs/yt-nMSuJJ-K07c.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/nMSuJJ-K07c/hqdefault.jpg',
    accentTone: 'from-emerald-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'yt-rZuShBhkGoQ',
    title: 'जोतराज, आगरा (UP): बरसात से डरता परिवार अब नए पक्के घर में सुरक्षित',
    category: 'documentary',
    categoryLabel: 'Documentary · Social Welfare',
    platform: 'youtube',
    youtubeId: 'rZuShBhkGoQ',
    externalUrl: 'https://youtu.be/rZuShBhkGoQ',
    description:
      'Heartfelt ground documentary combining before-and-after visual storytelling, clean dialogue audio, and clear Hindi titling in Premiere Pro.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro'],
    durationLabel: 'YouTube HD',
    resolution: 'YouTube',
    client: 'Satlok Ashram',
    year: '2026',
    thumbnail: '/assets/thumbs/yt-rZuShBhkGoQ.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/rZuShBhkGoQ/hqdefault.jpg',
    accentTone: 'from-sky-950/80 via-neutral-950 to-neutral-950',
  },

  // === 8 UNIQUE INSTAGRAM REELS (DEDUPLICATED — ZERO DUPLICATES) ===
  {
    id: 'ig-Des3XH7D-1a',
    title: 'त्रेता युग का अनसुना रहस्य — Viral Reel Edit',
    category: 'reels',
    categoryLabel: 'Short Reel · Viral Cut',
    platform: 'instagram',
    instagramId: 'Des3XH7D-1a',
    externalUrl: 'https://www.instagram.com/reel/Des3XH7D-1a/',
    description:
      'Fast-paced vertical reel featuring a strong 3-second hook, synced Hindi captions, zooms, and punchy sound effects.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro', 'AI Video Tools'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@satlokashramshamliup',
    statsLabel: '6.5K+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-Des3XH7D-1a.jpg',
    accentTone: 'from-amber-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'ig-DejVXfnqFOF',
    title: 'शास्त्रों के अनुसार माता दुर्गा की सही भक्ति — Reel',
    category: 'reels',
    categoryLabel: 'Short Reel · High Engagement',
    platform: 'instagram',
    instagramId: 'DejVXfnqFOF',
    externalUrl: 'https://www.instagram.com/reel/DejVXfnqFOF/',
    description:
      'High-engagement vertical reel crafted in Premiere Pro with clear scripture callouts, clean voice leveling, and rhythmic zooms.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro', 'AI Video Tools'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@sanewsuttarpradesh',
    statsLabel: '8.3K+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-DejVXfnqFOF.jpg',
    accentTone: 'from-amber-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'ig-DfE8MjmqaYD',
    title: 'करवा चौथ का कड़वा सच — Retention Reel Edit',
    category: 'reels',
    categoryLabel: 'Short Reel · Explainer',
    platform: 'instagram',
    instagramId: 'DfE8MjmqaYD',
    externalUrl: 'https://www.instagram.com/reel/DfE8MjmqaYD/',
    description:
      'Scroll-stopping explainer reel built for watch time with synced captions, zooms, and crisp B-roll cutaways.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@sanewsuttarpradesh',
    statsLabel: '2.5K+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-DfE8MjmqaYD.jpg',
    accentTone: 'from-stone-900/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'ig-DclXTJpiGoe',
    title: 'रक्षाबंधन स्पेशल वीडियो — Festive Reel Edit',
    category: 'reels',
    categoryLabel: 'Short Reel · Special Cut',
    platform: 'instagram',
    instagramId: 'DclXTJpiGoe',
    externalUrl: 'https://www.instagram.com/reel/DclXTJpiGoe/',
    description:
      'Festive vertical edit with smooth Premiere Pro transitions, crisp text timing, and emotive music pacing.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@satlokashramshamliup',
    statsLabel: '1.2K+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-DclXTJpiGoe.jpg',
    accentTone: 'from-amber-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'ig-DYrGFMGpqx3',
    title: 'खुलासा: झूठ का पर्दाफाश — Fast News Reel',
    category: 'reels',
    categoryLabel: 'Promo & News Reel',
    platform: 'instagram',
    instagramId: 'DYrGFMGpqx3',
    externalUrl: 'https://www.instagram.com/reel/DYrGFMGpqx3/',
    description:
      'Punchy news-style reel with bold headlines, rapid cut-ins, and high-impact sound effects edited in Premiere Pro.',
    primaryTool: 'Premiere Pro',
    softwareStack: ['Premiere Pro'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@sanewsuttarpradesh',
    statsLabel: '3.2K+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-DYrGFMGpqx3.jpg',
    accentTone: 'from-zinc-900/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'ig-DfbQaHNK4Rb',
    title: 'शास्त्रार्थ का शंखनाद (किस्त 11 & 12) — Claude AI Promo Reel',
    category: 'reels',
    categoryLabel: 'Claude AI · Promo Reel',
    platform: 'instagram',
    instagramId: 'DfbQaHNK4Rb',
    externalUrl: 'https://www.instagram.com/reel/DfbQaHNK4Rb/',
    description:
      'Event & debate promo reel crafted with Claude AI motion text animations and finalized with beat-synced audio in Premiere Pro.',
    primaryTool: 'Claude AI',
    softwareStack: ['Claude AI', 'Premiere Pro'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@sanewsuttarpradesh',
    statsLabel: '1.1K+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-DfbQaHNK4Rb.jpg',
    accentTone: 'from-amber-950/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'ig-Dg2bDQoR94b',
    title: 'भागवत कथा और राजा परीक्षित प्रसंग — Claude AI Reel',
    category: 'reels',
    categoryLabel: 'Claude AI · Motion Reel',
    platform: 'instagram',
    instagramId: 'Dg2bDQoR94b',
    externalUrl: 'https://www.instagram.com/reel/Dg2bDQoR94b/',
    description:
      'Storytelling vertical reel combining Claude AI motion typography with clean Premiere Pro pacing and balanced voiceover audio.',
    primaryTool: 'Claude AI',
    softwareStack: ['Claude AI', 'Premiere Pro'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@satlokashramshamliup',
    statsLabel: '735+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-Dg2bDQoR94b.jpg',
    accentTone: 'from-stone-900/80 via-neutral-950 to-neutral-950',
  },
  {
    id: 'ig-Dg4b7Sdx-ua',
    title: 'संत रविदास जी की वाणी व प्रमाण — Claude AI Promo Reel',
    category: 'reels',
    categoryLabel: 'Claude AI · Announcement',
    platform: 'instagram',
    instagramId: 'Dg4b7Sdx-ua',
    externalUrl: 'https://www.instagram.com/reel/Dg4b7Sdx-ua/',
    description:
      'Announcement promo reel built with Claude AI animated titles and finished in Premiere Pro for sharp mobile playback.',
    primaryTool: 'Claude AI',
    softwareStack: ['Claude AI', 'Premiere Pro'],
    durationLabel: 'Reel 9:16',
    resolution: 'Instagram',
    client: '@satlokashramshamliup',
    statsLabel: '1.2K+ Likes',
    year: '2026',
    thumbnail: '/assets/thumbs/ig-Dg4b7Sdx-ua.jpg',
    accentTone: 'from-amber-950/80 via-neutral-950 to-neutral-950',
  },
];

export const SKILLS_ARSENAL: SkillTool[] = [
  {
    id: 'premiere',
    name: 'Adobe Premiere Pro',
    subtitle: 'Primary Timeline, Cuts & Audio',
    toolKey: 'Premiere Pro',
    iconKey: 'film',
    specialty: 'Hooks, synced captions, zooms, documentary pacing, sound effects & final export',
  },
  {
    id: 'claude-ai',
    name: 'Claude AI',
    subtitle: 'Motion Text & Promo Visuals',
    toolKey: 'Claude AI',
    iconKey: 'sparkles',
    specialty: 'Custom animated titles, announcement promos, kinetic layouts & reel graphics',
  },
  {
    id: 'ai-video',
    name: 'AI Video & Scene Tools',
    subtitle: 'AI Short Film Production',
    toolKey: 'AI Video Tools',
    iconKey: 'cpu',
    specialty: 'Character-consistent AI short films, mythological scenes & visual storytelling',
  },
  {
    id: 'audio-captions',
    name: 'Captions & Sound Polish',
    subtitle: 'Retention & Voice Clarity',
    toolKey: 'Premiere Pro',
    iconKey: 'audio',
    specialty: 'Hindi & English synced subtitles, risers, whooshes & clean voiceover mix',
  },
];
