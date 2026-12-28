export type FilmKey = 'showreel' | string;
export type VideoOrientation = 'portrait' | 'landscape';
export type VideoCategory = 'reels' | 'cinematic';
export type FilterGenre = 'all' | VideoCategory;

export type BriefFormat =
  | 'Project enquiry'
  | 'Trial reel · $20'
  | 'Reels & Shorts'
  | 'YouTube video'
  | 'Brand or product ad'
  | 'Monthly editing';

export interface YouTubeVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  rawTitle: string;
  category: VideoCategory;
  categoryLabel: string;
  orientation: VideoOrientation;
  durationLabel: string;
  line: string;
  ask: BriefFormat;
  thumbnail: string;
  fallbackThumbnail: string;
  sourceUrl: string;
  featured?: boolean;
}

export interface ShowreelInfo {
  key: 'showreel';
  name: string;
  durationSeconds: number;
  durationLabel: string;
  line: string;
  ask: BriefFormat;
  poster: string;
  videoSrc: string;
}

export const STUDIO_EMAIL = 'manojmelinmani@gmail.com';
export const STUDIO_WHATSAPP = '8421620835';
export const STUDIO_WHATSAPP_DISPLAY = '+91 84216 20835';
export const STUDIO_WHATSAPP_URL = 'https://wa.me/918421620835';
export const STUDIO_OWNER = 'Manoj Melinmani';
export const STUDIO_LOCATION = 'India · Working worldwide';
export const FPS = 24;

export const STUDIO_ASSETS = {
  banner: '/assets/aistudio/YAVA-Home-Banner_5eda08f7.webp',
  apex: '/src/assets/images/hero_apex_motorsport_1798446800743.jpg',
  paceWide: '/src/assets/images/cut_pace_runner_1798446799565.jpg',
  pacePortrait: '/src/assets/images/cut_pace_portrait_1798446800171.jpg',
  north: '/src/assets/images/cut_fjord_hiker_1798446801539.jpg',
  amber: '/src/assets/images/cut_amber_fragrance_1798446802738.jpg',
} as const;

export const SHOWREEL: ShowreelInfo = {
  key: 'showreel',
  name: 'YAVA showreel',
  durationSeconds: 16,
  durationLabel: '00:16:00',
  line: 'Studio montage · Concept edits and motion graphics',
  ask: 'Project enquiry',
  poster: STUDIO_ASSETS.banner,
  videoSrc: '/assets/aistudio/YAVA-Showreel_56f938fa.mp4',
};

function ytThumb(youtubeId: string, orientation: VideoOrientation = 'landscape'): string {
  return orientation === 'portrait'
    ? `https://i.ytimg.com/vi/${youtubeId}/oar2.jpg`
    : `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
}

function ytFallbackThumb(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export const REELS_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'agent-negotiation',
    youtubeId: 'Y6XhgqBOOuY',
    title: 'Agent Negotiation',
    rawTitle: 'Things your agent SHOULD be negotiating for you',
    category: 'reels',
    categoryLabel: 'Creator Short',
    orientation: 'portrait',
    durationLabel: 'Reel',
    line: 'Vertical reel · Crisp talking-head captions and pacing',
    ask: 'Reels & Shorts',
    thumbnail: ytThumb('Y6XhgqBOOuY', 'portrait'),
    fallbackThumbnail: ytFallbackThumb('Y6XhgqBOOuY'),
    sourceUrl: 'https://youtube.com/shorts/Y6XhgqBOOuY',
  },
  {
    id: 'jashn-elevate',
    youtubeId: 'SRT1V5ZmCmo',
    title: 'Jashn Elevate',
    rawTitle: 'Jashn Elevate by Jashn Realty #lucknow #realestate',
    category: 'reels',
    categoryLabel: 'Real Estate Reel',
    orientation: 'portrait',
    durationLabel: 'Reel',
    line: 'Vertical reel · Jashn Realty architectural showcase',
    ask: 'Reels & Shorts',
    thumbnail: ytThumb('SRT1V5ZmCmo', 'portrait'),
    fallbackThumbnail: ytFallbackThumb('SRT1V5ZmCmo'),
    sourceUrl: 'https://youtube.com/shorts/SRT1V5ZmCmo',
  },
  {
    id: 'luxury-estate-tour',
    youtubeId: 'KlkFgAYBoqA',
    title: '$9.5M Luxury Estate',
    rawTitle: '$9,495,000 LUXURY ESTATE in Lake Nona Golf & Country Club',
    category: 'reels',
    categoryLabel: 'Property Tour',
    orientation: 'portrait',
    durationLabel: 'Reel',
    line: 'Vertical reel · Lake Nona luxury home tour hook',
    ask: 'Reels & Shorts',
    thumbnail: ytThumb('KlkFgAYBoqA', 'portrait'),
    fallbackThumbnail: ytFallbackThumb('KlkFgAYBoqA'),
    sourceUrl: 'https://youtube.com/shorts/KlkFgAYBoqA',
    featured: true,
  },
  {
    id: 'market-cycles',
    youtubeId: 'eLHvKnprGLo',
    title: 'Market Cycles',
    rawTitle: 'The market goes up, the market goes down',
    category: 'reels',
    categoryLabel: 'Talking Head',
    orientation: 'portrait',
    durationLabel: 'Reel',
    line: 'Vertical reel · Retention-first cuts and kinetic text',
    ask: 'Reels & Shorts',
    thumbnail: ytThumb('eLHvKnprGLo', 'portrait'),
    fallbackThumbnail: ytFallbackThumb('eLHvKnprGLo'),
    sourceUrl: 'https://youtube.com/shorts/eLHvKnprGLo',
  },
  {
    id: 'iffi-bts',
    youtubeId: 'fkCdsGQL63I',
    title: 'IFFI BTS 2026',
    rawTitle: 'IFFI BTS 2026',
    category: 'reels',
    categoryLabel: 'Event Reel',
    orientation: 'portrait',
    durationLabel: 'Reel',
    line: 'Vertical short · Fast-paced behind-the-scenes cut',
    ask: 'Reels & Shorts',
    thumbnail: ytThumb('fkCdsGQL63I', 'portrait'),
    fallbackThumbnail: ytFallbackThumb('fkCdsGQL63I'),
    sourceUrl: 'https://youtube.com/shorts/fkCdsGQL63I',
    featured: true,
  },
  {
    id: 'florea-raipur',
    youtubeId: 'YkCYbQOCiK8',
    title: 'Florea Raipur',
    rawTitle: 'Smart buyers buy the location — FLOREA, Saddu, Raipur',
    category: 'reels',
    categoryLabel: 'Brand Reel',
    orientation: 'portrait',
    durationLabel: 'Reel',
    line: 'Vertical reel · Location-led real estate campaign',
    ask: 'Reels & Shorts',
    thumbnail: ytThumb('YkCYbQOCiK8', 'portrait'),
    fallbackThumbnail: ytFallbackThumb('YkCYbQOCiK8'),
    sourceUrl: 'https://youtube.com/shorts/YkCYbQOCiK8',
  },
];

const ARCHIVED_REELS_FROM_CINEMATIC: YouTubeVideoItem[] = [
  {
    id: 'slovenia-austria',
    youtubeId: 'vb3PKFU-tik',
    title: 'Slovenia & Austria',
    rawTitle: 'Slovenia & Austria travel edit',
    category: 'cinematic',
    categoryLabel: 'Travel Film',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Rhythmic European travel montage',
    ask: 'YouTube video',
    thumbnail: ytThumb('vb3PKFU-tik', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('vb3PKFU-tik'),
    sourceUrl: 'https://youtu.be/vb3PKFU-tik',
    featured: true,
  },
  {
    id: 'flytravio-launch',
    youtubeId: 'vKjWaJBhESE',
    title: 'Launch Teaser',
    rawTitle: 'The most asked question in town — Launch kab hai',
    category: 'cinematic',
    categoryLabel: 'Launch Ad',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · High-energy brand launch teaser',
    ask: 'Brand or product ad',
    thumbnail: ytThumb('vKjWaJBhESE', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('vKjWaJBhESE'),
    sourceUrl: 'https://youtu.be/vKjWaJBhESE',
  },
  {
    id: 'thailand-flytravio',
    youtubeId: 'pU3Px_13MLA',
    title: 'Thailand Travel',
    rawTitle: 'Thailand trip — FlyTravio campaign',
    category: 'cinematic',
    categoryLabel: 'Brand Campaign',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · FlyTravio destination commercial',
    ask: 'Brand or product ad',
    thumbnail: ytThumb('pU3Px_13MLA', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('pU3Px_13MLA'),
    sourceUrl: 'https://youtu.be/pU3Px_13MLA',
    featured: true,
  },
  {
    id: 'kids-showcase',
    youtubeId: 'X-GZ4sRDNaE',
    title: 'Kids Film Edit',
    rawTitle: 'Kids Final showcase',
    category: 'cinematic',
    categoryLabel: 'Story Edit',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Warm narrative pacing and sound design',
    ask: 'YouTube video',
    thumbnail: ytThumb('X-GZ4sRDNaE', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('X-GZ4sRDNaE'),
    sourceUrl: 'https://youtu.be/X-GZ4sRDNaE',
  },
  {
    id: 'meet-the-makers',
    youtubeId: 'I7jUmmqY6rI',
    title: 'Meet the Makers',
    rawTitle: 'Meet the makers behind FlyTravio',
    category: 'cinematic',
    categoryLabel: 'Founder Story',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Brand documentary behind FlyTravio',
    ask: 'YouTube video',
    thumbnail: ytThumb('I7jUmmqY6rI', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('I7jUmmqY6rI'),
    sourceUrl: 'https://youtu.be/I7jUmmqY6rI',
    featured: true,
  },
];

export const REELS_SHOWCASE_VIDEOS: YouTubeVideoItem[] = [
  ...REELS_VIDEOS,
  ...ARCHIVED_REELS_FROM_CINEMATIC,
];

export const CINEMATIC_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'restaurant-fx3',
    youtubeId: 'yg5-f1y_rO0',
    title: 'Restaurant Film — FX3',
    rawTitle: 'Cinematic Restaurant Video — Sony FX3 & Sony GM 35mm f1.4',
    category: 'cinematic',
    categoryLabel: 'Commercial Film',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Sony FX3 & 35mm GM restaurant showcase',
    ask: 'Brand or product ad',
    thumbnail: ytThumb('yg5-f1y_rO0', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('yg5-f1y_rO0'),
    sourceUrl: 'https://youtu.be/yg5-f1y_rO0',
    featured: true,
  },
  {
    id: 'irvine-luxury-estate',
    youtubeId: 'uxQUZLuSvuc',
    title: 'Irvine Luxury Estate',
    rawTitle: 'Cinematic Luxury Real Estate Tour — Irvine, Sony FX3 & DJI Mavic 2 Pro',
    category: 'cinematic',
    categoryLabel: 'Real Estate Film',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Irvine luxury estate and aerial drone tour',
    ask: 'Brand or product ad',
    thumbnail: 'https://i.ytimg.com/vi/uxQUZLuSvuc/sddefault.jpg',
    fallbackThumbnail: ytFallbackThumb('uxQUZLuSvuc'),
    sourceUrl: 'https://youtu.be/uxQUZLuSvuc',
    featured: true,
  },
  {
    id: 'wide-angle-home-tour',
    youtubeId: 'rWiZxTD794w',
    title: 'Wide-Angle Home Tour',
    rawTitle: 'Cinematic Real Estate Tour — Sony FX3 & 10mm Laowa',
    category: 'cinematic',
    categoryLabel: 'Real Estate Film',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Ultra-wide 10mm architectural walkthrough',
    ask: 'Brand or product ad',
    thumbnail: 'https://i.ytimg.com/vi/rWiZxTD794w/sddefault.jpg',
    fallbackThumbnail: ytFallbackThumb('rWiZxTD794w'),
    sourceUrl: 'https://youtu.be/rWiZxTD794w',
    featured: true,
  },
  {
    id: 'power-of-color-grading',
    youtubeId: 'sRoJzawx2tw',
    title: 'Power of Color Grading',
    rawTitle: 'Power of Color Grading',
    category: 'cinematic',
    categoryLabel: 'Color Grade',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Before-and-after look development showcase',
    ask: 'YouTube video',
    thumbnail: ytThumb('sRoJzawx2tw', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('sRoJzawx2tw'),
    sourceUrl: 'https://youtu.be/sRoJzawx2tw',
    featured: true,
  },
  {
    id: 'sarva-vallabha',
    youtubeId: '12x0hdfihS4',
    title: 'Sarva Vallabha',
    rawTitle: 'Sarva Vallabha (ಸರ್ವ ವಲ್ಲಭಾ) | Supriya Shetty | SSP Ministry',
    category: 'cinematic',
    categoryLabel: 'Music Video',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Cinematic worship music video edit and grade',
    ask: 'YouTube video',
    thumbnail: ytThumb('12x0hdfihS4', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('12x0hdfihS4'),
    sourceUrl: 'https://youtu.be/12x0hdfihS4',
    featured: true,
  },
  {
    id: 'thanksgiving-service-2026',
    youtubeId: 'dV1sEV7kQdI',
    title: 'Thanksgiving Service 2026',
    rawTitle: 'Thanksgiving Service 2026 — Worship, Testimony, Healing Prayer & Word of God',
    category: 'cinematic',
    categoryLabel: 'Event Film',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · Multi-segment event film with clean audio flow',
    ask: 'YouTube video',
    thumbnail: ytThumb('dV1sEV7kQdI', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('dV1sEV7kQdI'),
    sourceUrl: 'https://youtu.be/dV1sEV7kQdI',
  },
  {
    id: 'thanksgiving-teaser',
    youtubeId: 'J7IL9sVzxR4',
    title: 'Thanksgiving Teaser',
    rawTitle: 'ThanksGiving Teaser',
    category: 'cinematic',
    categoryLabel: 'Event Teaser',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · High-energy promo teaser for live gathering',
    ask: 'Brand or product ad',
    thumbnail: 'https://i.ytimg.com/vi/J7IL9sVzxR4/sddefault.jpg',
    fallbackThumbnail: ytFallbackThumb('J7IL9sVzxR4'),
    sourceUrl: 'https://youtu.be/J7IL9sVzxR4',
  },
  {
    id: '3d-ai-logo-animation',
    youtubeId: 'JNu_DA85SRw',
    title: '3D Logo Animation',
    rawTitle: '3D AI Logo Animation',
    category: 'cinematic',
    categoryLabel: 'Motion Design',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · 3D brand logo reveal and kinetic lighting',
    ask: 'Brand or product ad',
    thumbnail: ytThumb('JNu_DA85SRw', 'landscape'),
    fallbackThumbnail: ytFallbackThumb('JNu_DA85SRw'),
    sourceUrl: 'https://youtu.be/JNu_DA85SRw',
  },
  {
    id: 'ssp-thanksgiving-edit',
    youtubeId: 'XMUFdUgEkLQ',
    title: 'SSP Thanksgiving Edit',
    rawTitle: 'SSP Thanks Giving Edit',
    category: 'cinematic',
    categoryLabel: 'Event Highlight',
    orientation: 'landscape',
    durationLabel: '16:9',
    line: 'Landscape cut · SSP Thanksgiving highlight reel edit',
    ask: 'YouTube video',
    thumbnail: ytFallbackThumb('XMUFdUgEkLQ'),
    fallbackThumbnail: ytFallbackThumb('XMUFdUgEkLQ'),
    sourceUrl: 'https://youtu.be/XMUFdUgEkLQ',
  },
];

export const ALL_YOUTUBE_VIDEOS: YouTubeVideoItem[] = [
  ...REELS_SHOWCASE_VIDEOS,
  ...CINEMATIC_VIDEOS,
];

export const SELECTED_CUTS: YouTubeVideoItem[] = ALL_YOUTUBE_VIDEOS.filter(
  (video) => video.featured
);

export const FILTER_OPTIONS: { value: FilterGenre; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'reels', label: 'Reels' },
  { value: 'cinematic', label: 'Cinematic' },
];

export const SERVICES = [
  {
    title: 'Reels & Shorts',
    description:
      'We pull the strongest moment forward, cut the pauses and time captions to your voice.',
  },
  {
    title: 'YouTube videos',
    description:
      'We shape long takes into a clear story with B-roll, clean dialogue and a tight opening.',
  },
  {
    title: 'Brand & product ads',
    description:
      'We cut your footage around one selling point, then adapt the edit for each placement.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    icon: 'folder' as const,
    title: 'Send your footage',
    description:
      'Share a folder link, a reference and your deadline. We confirm the price and timing before editing.',
  },
  {
    icon: 'sliders' as const,
    title: 'Review the cut',
    description:
      'Watch the first version and send one list of notes with timestamps. We make the agreed changes.',
  },
  {
    icon: 'video' as const,
    title: 'Get the final files',
    description:
      'Download the approved videos in the sizes and formats you need for each platform.',
  },
] as const;

export const FAQS = [
  {
    question: 'What does the $20 trial include?',
    answer:
      'One vertical reel up to 30 seconds from your selected clips, with captions, basic sound cleanup and one round of changes. It’s a one-time introductory offer.',
  },
  {
    question: 'How much do other edits cost?',
    answer:
      'We quote each project based on footage length, the number of final videos and the graphics involved. Share your scope for a price before you commit.',
  },
  {
    question: 'When can I get the first cut?',
    answer:
      'Tell us your deadline and how much footage you have. We’ll agree on a first-cut date and leave time for feedback before you need to publish.',
  },
  {
    question: 'Can you edit for my agency every month?',
    answer:
      'Yes. Send your monthly volume, formats and examples of each brand’s style. We’ll plan a recurring edit schedule around your approval process.',
  },
] as const;

export const BRIEF_FORMATS: BriefFormat[] = [
  'Project enquiry',
  'Trial reel · $20',
  'Reels & Shorts',
  'YouTube video',
  'Brand or product ad',
  'Monthly editing',
];

export const CONTACT_DETAILS = {
  owner: STUDIO_OWNER,
  role: 'Founder & Lead Video Editor',
  email: STUDIO_EMAIL,
  whatsapp: STUDIO_WHATSAPP,
  whatsappDisplay: STUDIO_WHATSAPP_DISPLAY,
  whatsappUrl: STUDIO_WHATSAPP_URL,
  location: STUDIO_LOCATION,
  turnaround: 'First cut typically in 24–72 hours',
  availability: 'Open for trials, one-off edits & monthly retainers',
} as const;
