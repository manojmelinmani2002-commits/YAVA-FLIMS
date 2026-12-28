import {
  CINEMATIC_VIDEOS,
  CONTACT_DETAILS,
  REELS_SHOWCASE_VIDEOS,
} from '../data/studioData';

export type GuideAction =
  | { type: 'brief'; label: string; format: 'Trial reel · $20' | 'Project enquiry' }
  | { type: 'scroll'; label: string; targetId: 'reels' | 'cinematic' | 'contact' }
  | { type: 'tab'; label: string; tab: 'about' | 'ask' };

export interface StudioAnswer {
  id: string;
  text: string;
  actions?: GuideAction[];
}

export const QUICK_QUESTIONS: string[] = [
  'How much does it cost?',
  'How much time will it take?',
  'How do I edit a video?',
  'What is the name of the website?',
  'About YAVA',
  'How do I contact you?',
];

export const INITIAL_GREETING: StudioAnswer = {
  id: 'greeting',
  text: `Welcome to YAVA — Video Editing Studio. Ask me anything about pricing, turnaround time, how to send your footage, our reels & films, or switch to About Us.`,
  actions: [{ type: 'tab', label: 'About Us', tab: 'about' }],
};

function matchesAny(normalized: string, phrases: string[]): boolean {
  return phrases.some((phrase) => normalized.includes(phrase));
}

export function answerStudioQuestion(rawQuestion: string): StudioAnswer {
  const q = rawQuestion.trim().toLowerCase().replace(/\s+/g, ' ');

  if (!q) {
    return {
      id: 'empty',
      text: 'Type a question or tap one of the quick prompts below — for example, pricing, turnaround time, or how to get a video edited.',
    };
  }

  // 1. Website / Brand Name
  if (
    matchesAny(q, [
      'name of the website',
      'website name',
      'site name',
      'what is this website',
      'what is this site',
      'your name',
      'studio name',
      'brand name',
      'called',
      'adı ne',
      'ismi ne',
    ])
  ) {
    return {
      id: 'name',
      text: `This website is YAVA — Video Editing Studio, founded by ${CONTACT_DETAILS.owner} (${CONTACT_DETAILS.role}). We edit scroll-stopping Reels & Shorts, cinematic 16:9 films, YouTube videos, and brand ads.`,
      actions: [{ type: 'tab', label: 'View About Us', tab: 'about' }],
    };
  }

  // 2. Turnaround / Time / Delivery (must precede pricing so "how much time" matches here)
  if (
    matchesAny(q, [
      'how much time',
      'how long',
      'turnaround',
      'deliver',
      'delivery',
      'deadline',
      'hour',
      'hours',
      'day',
      'days',
      'fast',
      'when can i get',
      'when will',
      'time will it take',
      'take to edit',
      'süre',
      'sure',
      'zaman',
      'kaç gün',
      'kac gun',
    ]) ||
    (/\btime\b/.test(q) && !matchesAny(q, ['one-time', 'part time', 'full time']))
  ) {
    return {
      id: 'turnaround',
      text: `Your first cut is typically delivered within 24–72 hours after we receive your footage and confirm the scope. Send your deadline with your brief and we’ll schedule the first cut and revision window around your publish date.`,
      actions: [{ type: 'brief', label: 'Start a project', format: 'Project enquiry' }],
    };
  }

  // 3. Pricing / Cost / Money / Trial / Turkish "ne kadar"
  if (
    matchesAny(q, [
      'price',
      'cost',
      'money',
      'how much',
      'rate',
      'fee',
      'charge',
      'budget',
      'quote',
      'pay',
      'payment',
      'dollar',
      '$20',
      '20',
      'trial',
      'ne kadar',
      'kaç para',
      'kac para',
      'fiyat',
      'ücret',
      'ucret',
      'para',
    ])
  ) {
    return {
      id: 'pricing',
      text: `You can start with our $20 introductory trial reel (one vertical edit up to 30 seconds with captions, basic sound cleanup, and one revision). Larger projects, YouTube videos, brand ads, and monthly retainers are quoted based on footage length, number of edits, and motion graphics — always confirmed before editing starts.`,
      actions: [
        { type: 'brief', label: 'Try a reel · $20', format: 'Trial reel · $20' },
        { type: 'scroll', label: 'Go to Contact', targetId: 'contact' },
      ],
    };
  }

  // 4. How to edit a video / Start / Process / Upload footage
  if (
    matchesAny(q, [
      'edit a video',
      'edit my video',
      'want an edit',
      'how it works',
      'how to start',
      'get started',
      'send footage',
      'upload',
      'process',
      'drive',
      'dropbox',
      'book',
      'hire',
      'order',
      'start a project',
      'video düzenle',
      'nasıl başla',
    ])
  ) {
    return {
      id: 'process',
      text: `It’s 3 simple steps: 1) Share a Google Drive, Dropbox, or YouTube reference link with your deadline. 2) Review the first cut and send one timestamped list of notes. 3) Download your approved final exports formatted for every platform.`,
      actions: [
        { type: 'brief', label: 'Send a brief', format: 'Project enquiry' },
        { type: 'scroll', label: 'Jump to Contact', targetId: 'contact' },
      ],
    };
  }

  // 5. Revisions / Changes / Feedback
  if (
    matchesAny(q, ['revision', 'change', 'redo', 'feedback', 'timestamp', 'update', 'fix'])
  ) {
    return {
      id: 'revisions',
      text: `Every $20 trial reel includes one round of revisions. After watching your first cut, share one timestamped list of changes and we’ll apply the agreed tweaks before final export.`,
    };
  }

  // 6. Monthly Retainers / Agencies
  if (
    matchesAny(q, ['monthly', 'retainer', 'agency', 'agencies', 'recurring', 'regular', 'package'])
  ) {
    return {
      id: 'monthly',
      text: `Yes — we work with creators, brands, and agencies on recurring monthly editing schedules. Share your expected monthly volume, formats, and reference styles for a custom retainer plan.`,
      actions: [{ type: 'brief', label: 'Request retainer quote', format: 'Project enquiry' }],
    };
  }

  // 7. Contact / Email / WhatsApp / Reach out
  if (
    matchesAny(q, [
      'contact',
      'email',
      'e-mail',
      'mail',
      'gmail',
      'whatsapp',
      'whats app',
      'phone',
      'number',
      'reach',
      'message',
      'call',
      'talk',
      'iletişim',
      'iletisim',
    ])
  ) {
    return {
      id: 'contact',
      text: `You can reach ${CONTACT_DETAILS.owner} directly by email at ${CONTACT_DETAILS.email}, on WhatsApp at ${CONTACT_DETAILS.whatsapp}, or via the project form in the Contact section.`,
      actions: [{ type: 'scroll', label: 'Go to Contact', targetId: 'contact' }],
    };
  }

  // 8. Reels / Portfolio / Cinematic / Showreel / Examples
  if (
    matchesAny(q, [
      'reel',
      'short',
      'cinematic',
      'film',
      'portfolio',
      'work',
      'example',
      'sample',
      'showreel',
      'watch',
      'showcase',
    ])
  ) {
    return {
      id: 'portfolio',
      text: `YAVA showcases ${REELS_SHOWCASE_VIDEOS.length} edits in Scroll-stopping reels (including Agent Negotiation, real estate tours, and IFFI BTS 2026) and ${CINEMATIC_VIDEOS.length} widescreen 16:9 films in Cinematic films (commercial, color grading, real estate, music video, and event edits).`,
      actions: [
        { type: 'scroll', label: 'Watch Reels', targetId: 'reels' },
        { type: 'scroll', label: 'Watch Cinematic', targetId: 'cinematic' },
      ],
    };
  }

  // 9. Services / What do you edit
  if (
    matchesAny(q, [
      'service',
      'what do you edit',
      'what you do',
      'youtube',
      'ad',
      'commercial',
      'color grad',
      'music video',
      'real estate',
      'wedding',
      'event',
    ])
  ) {
    return {
      id: 'services',
      text: `We edit vertical Reels & Shorts (hook-first pacing + captions), long-form YouTube videos (B-roll + clean dialogue), brand & product ads, real estate tours, color grades, music videos, and event films.`,
      actions: [{ type: 'brief', label: 'Book an edit', format: 'Project enquiry' }],
    };
  }

  // 10. About Us / Founder / Location
  if (
    matchesAny(q, [
      'about',
      'who are you',
      'owner',
      'founder',
      'manoj',
      'melinmani',
      'location',
      'where',
      'india',
      'country',
      'worldwide',
      'hakkında',
      'kim',
    ])
  ) {
    return {
      id: 'about',
      text: `YAVA is a video editing studio led by ${CONTACT_DETAILS.owner} (${CONTACT_DETAILS.role}), based in India and working with creators, brands, and agencies worldwide. You shoot — we handle the cut, pacing, captions, color, and final exports.`,
      actions: [{ type: 'tab', label: 'Open About Us', tab: 'about' }],
    };
  }

  // 11. Greetings & thanks
  if (
    matchesAny(q, ['hello', 'hi ', 'hey', 'namaste', 'merhaba', 'selam']) ||
    q === 'hi' ||
    q === 'yo'
  ) {
    return {
      id: 'hello',
      text: `Hi! Welcome to YAVA. I can help with pricing (starting at $20 for a trial reel), turnaround time (24–72 hrs), sending footage, or our portfolio. What would you like to know?`,
    };
  }

  if (matchesAny(q, ['thank', 'thanks', 'teşekkür', 'tesekkur', 'awesome', 'great'])) {
    return {
      id: 'thanks',
      text: `You’re welcome! Whenever you’re ready to edit your next video, email ${CONTACT_DETAILS.email} or open the project brief right here.`,
      actions: [{ type: 'brief', label: 'Start a project', format: 'Project enquiry' }],
    };
  }

  // Fallback
  return {
    id: 'fallback',
    text: `I can answer questions about YAVA’s website, pricing ($20 trial reel & custom quotes), turnaround time (24–72 hours), how to send footage, services, reels, and contact email (${CONTACT_DETAILS.email}). Try asking one of those or email Manoj directly.`,
    actions: [{ type: 'scroll', label: 'Go to Contact', targetId: 'contact' }],
  };
}
