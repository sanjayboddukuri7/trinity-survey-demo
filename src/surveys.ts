// The four survey models. Every business here is made up for the prototype.

export type QType = 'stars' | 'emoji' | 'nps' | 'choice' | 'multi' | 'yesno' | 'text';
export type Answer = number | string | string[] | boolean;

export interface Question {
  id: string;
  type: QType;
  title: string;
  help?: string;
  required: boolean;
  options?: string[];
  placeholder?: string;
  /** Weights used to make believable sample responses for the owner dashboard. */
  sample?: number[];
}

export interface Survey {
  slug: string;
  kind: string;
  usedFor: string;
  shareVia: string;
  business: string;
  logoIcon: string;
  theme: { brand: string; brandDark: string; brandSoft: string; paper: string };
  title: string;
  intro: string;
  minutes: number;
  thanks: string;
  questions: Question[];
  sampleCount: number;
  sampleComments: Record<string, string[]>;
}

export const EMOJI = ['😞', '🙁', '😐', '🙂', '😍'];
export const EMOJI_LABELS = ['Very bad', 'Bad', 'Okay', 'Good', 'Excellent'];

export const SURVEYS: Survey[] = [
  {
    slug: 'restaurant',
    kind: 'Restaurant feedback',
    usedFor: 'Restaurants, cafes, hotels and salons',
    shareVia: 'QR code on every table and the bill',
    business: 'Spice Route Kitchen',
    logoIcon: 'utensils',
    theme: { brand: '194 78 30', brandDark: '156 58 20', brandSoft: '253 236 226', paper: '252 247 242' },
    title: 'How was your meal today?',
    intro: 'Tell us in under a minute. Every reply is read by our head chef.',
    minutes: 1,
    thanks: 'Thank you! Show this screen at the counter for a free dessert on your next visit.',
    questions: [
      { id: 'overall', type: 'emoji', title: 'How was your overall experience?', required: true, sample: [2, 4, 10, 38, 46] },
      { id: 'food', type: 'stars', title: 'How did the food taste?', required: true, sample: [2, 3, 9, 36, 50] },
      { id: 'service', type: 'stars', title: 'How was the service?', required: true, sample: [3, 6, 14, 40, 37] },
      { id: 'ambience', type: 'stars', title: 'How were cleanliness and ambience?', required: false, sample: [1, 4, 12, 41, 42] },
      { id: 'ordered', type: 'multi', title: 'What did you order?', help: 'Pick all that apply.', required: false, options: ['Biryani', 'Thali / Meals', 'Starters', 'Tandoor', 'Desserts', 'Drinks'], sample: [62, 35, 48, 30, 26, 40] },
      { id: 'ontime', type: 'yesno', title: 'Was your food served on time?', required: true, sample: [84] },
      { id: 'nps', type: 'nps', title: 'How likely are you to recommend us to a friend?', help: '0 = not at all, 10 = definitely', required: true, sample: [1, 1, 1, 2, 2, 3, 4, 8, 14, 22, 42] },
      { id: 'better', type: 'text', title: 'Anything we could do better?', required: false, placeholder: 'Your suggestion…' },
    ],
    sampleCount: 64,
    sampleComments: {
      better: [
        'Biryani was amazing, but parking is difficult on weekends.',
        'Service was a bit slow when the restaurant was full.',
        'Please add more vegetarian starters.',
        'Loved the ambience. The music could be a little softer.',
        'Everything was perfect, the waiter Ravi was very friendly.',
        'Portion size of the thali could be bigger.',
        'Add a kids menu please!',
      ],
    },
  },
  {
    slug: 'event',
    kind: 'Event feedback',
    usedFor: 'Colleges, conferences, workshops and organisers',
    shareVia: 'WhatsApp group and email after the event',
    business: 'TechFest 2026',
    logoIcon: 'ticket',
    theme: { brand: '37 99 235', brandDark: '29 78 216', brandSoft: '224 236 255', paper: '243 246 255' },
    title: 'How was TechFest 2026?',
    intro: 'Help us make next year even better. It takes about two minutes.',
    minutes: 2,
    thanks: 'Thanks for coming! Your certificate of participation will be emailed this week.',
    questions: [
      { id: 'overall', type: 'stars', title: 'How would you rate TechFest overall?', required: true, sample: [2, 4, 12, 42, 40] },
      { id: 'events', type: 'multi', title: 'Which events did you attend?', required: true, options: ['Hackathon', 'Robo war', 'Coding contest', 'Workshops', 'Gaming arena', 'Pro show'], sample: [30, 25, 40, 55, 35, 70] },
      { id: 'source', type: 'choice', title: 'How did you hear about TechFest?', required: true, options: ['Instagram', 'Friends', 'College notice board', 'WhatsApp group', 'Other'], sample: [38, 26, 12, 20, 4] },
      { id: 'organisation', type: 'stars', title: 'How well was the fest organised?', required: true, sample: [4, 8, 20, 40, 28] },
      { id: 'food', type: 'stars', title: 'How were the food and facilities?', required: false, sample: [6, 12, 30, 34, 18] },
      { id: 'again', type: 'yesno', title: 'Would you come again next year?', required: true, sample: [91] },
      { id: 'nps', type: 'nps', title: 'How likely are you to recommend TechFest to a friend?', help: '0 = not at all, 10 = definitely', required: true, sample: [1, 1, 1, 1, 2, 3, 5, 10, 16, 22, 38] },
      { id: 'next', type: 'text', title: 'What should we add next year?', required: false, placeholder: 'Events, speakers, food…' },
    ],
    sampleCount: 120,
    sampleComments: {
      next: [
        'A drone racing event would be awesome.',
        'More seating near the main stage.',
        'Workshops on AI agents and cloud.',
        'Longer hackathon, 36 hours!',
        'Better food options for vegetarians.',
        'Invite startup founders for a talk.',
      ],
    },
  },
  {
    slug: 'course',
    kind: 'Course feedback',
    usedFor: 'Coaching centres, schools, trainers and online courses',
    shareVia: 'Link on the last day of the batch',
    business: 'SpeakUp Academy',
    logoIcon: 'graduation',
    theme: { brand: '13 148 136', brandDark: '15 118 110', brandSoft: '224 247 243', paper: '240 250 248' },
    title: 'How was your 30-day course?',
    intro: 'Your honest feedback helps your trainer and the next batch.',
    minutes: 2,
    thanks: 'Thank you! Your course certificate is ready to download from your dashboard.',
    questions: [
      { id: 'trainer', type: 'stars', title: 'How would you rate your trainer?', required: true, sample: [1, 2, 7, 35, 55] },
      { id: 'pace', type: 'choice', title: 'How was the pace of the classes?', required: true, options: ['Too slow', 'Just right', 'Too fast'], sample: [10, 76, 14] },
      { id: 'confidence', type: 'emoji', title: 'How confident do you feel speaking English now?', required: true, sample: [2, 5, 18, 45, 30] },
      { id: 'helped', type: 'multi', title: 'Which parts helped you the most?', required: false, options: ['Speaking rounds', 'Grammar lessons', 'Interview practice', 'Class recordings', 'Small batch size'], sample: [78, 40, 52, 34, 45] },
      { id: 'timing', type: 'yesno', title: 'Did the class timings suit you?', required: true, sample: [80] },
      { id: 'nps', type: 'nps', title: 'How likely are you to recommend SpeakUp Academy?', help: '0 = not at all, 10 = definitely', required: true, sample: [0, 1, 1, 1, 1, 2, 3, 7, 15, 25, 44] },
      { id: 'suggestion', type: 'text', title: 'Any suggestion for your trainer?', required: false, placeholder: 'Your suggestion…' },
    ],
    sampleCount: 48,
    sampleComments: {
      suggestion: [
        'More group discussions please.',
        'Interview practice should start earlier in the course.',
        'Best trainer! Very patient with beginners.',
        'Weekend batch would be helpful for working people.',
        'Share notes after every class.',
      ],
    },
  },
  {
    slug: 'product',
    kind: 'Product survey',
    usedFor: 'Startups, apps, product brands and market research',
    shareVia: 'In-app link, email and Instagram story',
    business: 'Pulse (habit app)',
    logoIcon: 'activity',
    theme: { brand: '109 74 255', brandDark: '83 50 224', brandSoft: '238 233 255', paper: '246 244 255' },
    title: 'Help us shape Pulse',
    intro: 'Six quick questions for our early testers. Takes about a minute.',
    minutes: 1,
    thanks: 'Thank you! As a thank-you, you get one month of Pulse Pro free at launch.',
    questions: [
      { id: 'often', type: 'choice', title: 'How often do you use Pulse?', required: true, options: ['Every day', 'A few times a week', 'Once a week', 'Rarely'], sample: [46, 32, 14, 8] },
      { id: 'features', type: 'multi', title: 'Which features do you use?', required: true, options: ['Streaks', 'Reminders', 'Progress charts', 'Accountability buddies', 'Home-screen widgets'], sample: [85, 70, 45, 22, 30] },
      { id: 'easy', type: 'stars', title: 'How easy is Pulse to use?', required: true, sample: [1, 3, 10, 38, 48] },
      { id: 'pay', type: 'choice', title: 'Would you pay ₹149 a month for Pulse Pro?', required: true, options: ['Yes', 'Maybe, if it were cheaper', 'No, the free plan is enough'], sample: [28, 47, 25] },
      { id: 'nps', type: 'nps', title: 'How likely are you to recommend Pulse to a friend?', help: '0 = not at all, 10 = definitely', required: true, sample: [1, 1, 2, 2, 3, 5, 6, 12, 18, 20, 30] },
      { id: 'build', type: 'text', title: 'What one feature should we build next?', required: false, placeholder: 'Your idea…' },
    ],
    sampleCount: 86,
    sampleComments: {
      build: [
        'Apple Watch app!',
        'Dark mode for night owls.',
        'Group challenges with friends.',
        'Export my streak history.',
        'Habit templates for students.',
        'Let me pause a habit when I travel.',
      ],
    },
  },
];

export const getSurvey = (slug: string) => SURVEYS.find(s => s.slug === slug);

/* ---------- believable sample responses (deterministic) ---------- */

export interface Response {
  id: string;
  at: string;
  answers: Record<string, Answer>;
  sample?: boolean;
}

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const pick = (r: () => number, weights: number[]) => {
  const total = weights.reduce((a, b) => a + b, 0);
  let x = r() * total;
  for (let i = 0; i < weights.length; i++) {
    x -= weights[i];
    if (x < 0) return i;
  }
  return weights.length - 1;
};

export function sampleResponses(s: Survey): Response[] {
  const r = rng(s.slug.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0);
  const now = Date.now();
  return Array.from({ length: s.sampleCount }, (_, n) => {
    const answers: Record<string, Answer> = {};
    for (const q of s.questions) {
      if (!q.required && r() < 0.2 && q.type !== 'text') continue;
      if (q.type === 'stars' || q.type === 'emoji') answers[q.id] = pick(r, q.sample ?? [1, 1, 1, 1, 1]) + 1;
      else if (q.type === 'nps') answers[q.id] = pick(r, q.sample ?? Array(11).fill(1));
      else if (q.type === 'choice') answers[q.id] = q.options![pick(r, q.sample ?? q.options!.map(() => 1))];
      else if (q.type === 'multi') {
        const chosen = q.options!.filter((_, i) => r() * 100 < (q.sample?.[i] ?? 30));
        answers[q.id] = chosen.length ? chosen : [q.options![0]];
      } else if (q.type === 'yesno') answers[q.id] = r() * 100 < (q.sample?.[0] ?? 70);
      else if (q.type === 'text') {
        const pool = s.sampleComments[q.id] ?? [];
        if (pool.length && r() < 0.45) answers[q.id] = pool[Math.floor(r() * pool.length)];
      }
    }
    // spread over the last 14 days, more recent days busier
    const daysAgo = Math.floor((r() ** 1.4) * 14);
    const at = new Date(now - daysAgo * 86_400_000 - Math.floor(r() * 10 * 3_600_000)).toISOString();
    return { id: `sample-${n}`, at, answers, sample: true };
  });
}
