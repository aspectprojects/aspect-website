// Website content. For now this lives in code; once the staff portal is built,
// projects and articles will come from the portal's database instead.

export type FocusArea = 'commercial' | 'learning';

export const FOCUS_AREAS: Record<FocusArea, { name: string; href: string }> = {
  commercial: { name: 'Commercial Fitouts', href: '/commercial-fitouts' },
  learning: { name: 'Learning Environments', href: '/learning-environments' },
};

export const PROMISES = [
  'Clear communication',
  'Proactive problem-solving',
  'Programme control',
  'Transparent costs',
  'Coordinated trades',
] as const;

export interface Photo {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  focusArea: FocusArea;
  facts: { label: string; value: string }[];
  hero: Photo & { position?: string };
  card: Photo;
  brief: { headline: string; paragraphs: string[] };
  delivery: { promise: (typeof PROMISES)[number]; text: string }[];
  media:
    | { layout: 'before-after'; before: Photo; after: Photo }
    | { layout: 'progress'; items: (Photo & { stage: string; date: string })[] };
  result: string;
  quote?: { text: string; name: string };
  aiEditNote?: boolean;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  focusArea: FocusArea;
  date?: string; // ISO date once published
  readMinutes: number;
  image: Photo & { position?: string };
  lede: string;
  sections: { heading: string; paragraphs: string[] }[];
  close: { heading: string; text: string; secondary: 'quote' | 'site-visit' };
}

export const projects: Project[] = [
  {
    slug: 'pnghs-flooring-upgrade',
    title: 'Transformational Flooring Upgrade',
    summary:
      'Palmerston North Girls’ High School: new flooring across 1,650 m² of learning spaces, completed during the school holidays.',
    focusArea: 'learning',
    facts: [
      { label: 'Client', value: 'Palmerston North Girls’ High School' },
      { label: 'Location', value: 'Palmerston North' },
      { label: 'Scope', value: 'Carpet tile flooring' },
      { label: 'Size', value: '1,650 m²' },
      { label: 'Focus area', value: 'Learning Environments' },
      { label: 'Completed', value: 'Term 3 holidays 2026' },
    ],
    hero: {
      src: '/images/projects/pnghs-carpet-detail.jpg',
      alt: 'Close-up of the new charcoal carpet tiles in a classroom, with desks and chairs in the background',
      position: '50% 60%',
    },
    card: { src: '/images/projects/pnghs-after.jpg', alt: 'Classroom with new charcoal carpet tiles' },
    brief: {
      headline: 'New flooring for 1,650 m² of learning spaces, without disrupting teaching.',
      paragraphs: [
        'Palmerston North Girls’ High School needed to upgrade the flooring across 1,650 m² of its learning spaces, replacing it with carpet tiles suited to everyday school use.',
        'With classrooms in daily use, all of the work was carried out during the school holidays. Part of it was originally scheduled for the Christmas break, but our team worked through the final weekend of the Term 3 holidays to complete everything early.',
      ],
    },
    delivery: [
      {
        promise: 'Programme control',
        text: 'We planned the work around the school holidays and brought the final stage forward from the Christmas break, working the last weekend of the Term 3 holidays to finish it.',
      },
      {
        promise: 'Coordinated trades',
        text: 'Furniture moves, floor preparation and installation were planned as one sequence, keeping each room out of use for as short a time as possible.',
      },
      {
        promise: 'Clear communication',
        text: 'The school had one point of contact and knew which spaces were affected, when, and when they would be back in use.',
      },
    ],
    media: {
      layout: 'before-after',
      before: { src: '/images/projects/pnghs-before.jpg', alt: 'Classroom before the upgrade, with worn carpet and a lifting seam across the floor' },
      after: { src: '/images/projects/pnghs-after.jpg', alt: 'Classroom after the upgrade, with new charcoal carpet tiles' },
    },
    result:
      'Students and staff returned for Term 4 with new carpet tiles across all 1,650 m² of learning spaces, and no work left over for the Christmas break.',
    aiEditNote: true,
  },
  {
    slug: 'feilding-intermediate-playground',
    title: 'Room to Play. Built for Students',
    summary: 'Feilding Intermediate: a new 500 m² playground and play area, completed in August 2026.',
    focusArea: 'learning',
    facts: [
      { label: 'Client', value: 'Feilding Intermediate' },
      { label: 'Location', value: 'Feilding' },
      { label: 'Scope', value: 'New playground' },
      { label: 'Size', value: '500 m² play area' },
      { label: 'Focus area', value: 'Learning Environments' },
      { label: 'Completed', value: 'August 2026' },
    ],
    hero: {
      src: '/images/projects/feilding-hero.jpg',
      alt: 'The finished playground at Feilding Intermediate, with timber play structures, two tube slides and swings on safety surfacing',
      position: '50% 55%',
    },
    card: { src: '/images/projects/feilding-hero.jpg', alt: 'The new playground at Feilding Intermediate' },
    brief: {
      headline: '[Short headline about what the school needed]',
      paragraphs: [
        '[What Feilding Intermediate needed and why: for example replacing ageing equipment, or more play space for students.]',
        '[Practical constraints: building on a working school site, keeping students safe around the works, ground conditions, or a deadline.]',
      ],
    },
    delivery: [
      { promise: 'Programme control', text: '[How the build was timed around the school term, and how the August 2026 completion was achieved.]' },
      { promise: 'Coordinated trades', text: '[How groundworks, safety surfacing, equipment installation and landscaping were coordinated.]' },
      { promise: 'Clear communication', text: '[How the school was kept informed: which areas were fenced off, when, and when the playground would open.]' },
    ],
    media: {
      layout: 'progress',
      items: [
        { src: '/images/projects/feilding-progress-1.jpg', alt: 'Timber posts and frames of the play structures being installed on the school field', stage: 'Structures and frames', date: '[Month 2026]' },
        { src: '/images/projects/feilding-progress-2.jpg', alt: 'Bark safety surfacing laid inside new timber edging, with the tube slide being fitted', stage: 'Edging, safety surfacing and slides', date: '[Month 2026]' },
        { src: '/images/projects/feilding-progress-3.jpg', alt: 'The completed play structure on its bark surfacing, ready for students', stage: 'Complete and ready for students', date: '[Month 2026]' },
      ],
    },
    result: '[What was handed over and how students use the playground now. Only facts the school has confirmed.]',
  },
];

export const articles: Article[] = [
  {
    slug: 'before-starting-a-commercial-fitout',
    title: 'What to sort out before starting a commercial fitout',
    summary: 'The key decisions to work through before any work starts, from approvals and budget to who makes the calls.',
    focusArea: 'commercial',
    readMinutes: 4,
    image: { src: '/images/commercial-fitouts.jpg', alt: 'Office reception with a curved oak-battened desk and a glass-walled meeting room', position: '50% 55%' },
    lede: 'A fitout runs more smoothly when a few key decisions are made before any work starts. These are the things we suggest working through early, whether you are moving into a new tenancy or refitting the space you already have.',
    sections: [
      {
        heading: 'Be clear on what the space needs to do',
        paragraphs: [
          'Start with how the space will be used, not how it will look. How many people will work there? What happens in each area, and what needs to sit close together? Is there anything that must stay, such as existing joinery, services or equipment?',
          'A short written brief, even a page, gives everyone the same starting point and makes design and pricing more accurate.',
        ],
      },
      {
        heading: 'Know which dates are fixed',
        paragraphs: [
          'Most fitouts are driven by a date that can’t move: a lease start, the end of an existing lease, or a planned opening. Identify that date first and work back from it.',
          'Allow time for design, approvals, ordering and the build itself. Some items, such as specialist joinery, glazing or equipment, can take several weeks to arrive.',
        ],
      },
      {
        heading: 'Check approvals early',
        paragraphs: [
          'If you lease the building, you will usually need your landlord’s approval for the work. Some fitouts also need a building consent from the council, depending on what is being changed.',
          'Building management may have rules about working hours, access, noise and lift use. Finding these out early avoids delays once work is under way.',
        ],
      },
      {
        heading: 'Set a realistic budget, with a contingency',
        paragraphs: [
          'Agree a budget that covers the whole fitout, including design, consents, furniture and IT, not just the build. Keep a contingency for things that only show up once work starts, especially in older buildings.',
          'It also helps to decide in advance what matters most, so that if trade-offs are needed, they can be made quickly and with confidence.',
        ],
      },
      {
        heading: 'Plan for the building being in use',
        paragraphs: [
          'If your business, or other tenants, will be operating during the work, talk about it up front. Noisy work, deliveries and shutdowns of power or water can often be scheduled after hours or staged to keep disruption down.',
        ],
      },
      {
        heading: 'Decide who makes the decisions',
        paragraphs: [
          'Fitouts involve many small decisions. Having one person on your side who can answer questions and approve changes keeps the programme moving and avoids mixed messages.',
        ],
      },
    ],
    close: { heading: 'Planning a fitout?', text: 'We are happy to talk through your scope, timing and approvals before preparing a quote.', secondary: 'quote' },
  },
  {
    slug: 'school-building-work-term-calendar',
    title: 'Planning school building work around the term calendar',
    summary: 'How schools can plan building work around short holidays, from fixed dates to a smooth handover.',
    focusArea: 'learning',
    readMinutes: 4,
    image: { src: '/images/learning-environments.jpg', alt: 'Bright learning space with a timber-framed window seat, bookshelves and group tables' },
    lede: 'School holidays are short, and most building work in schools has to fit around them. The projects that run most smoothly are the ones planned well before the holidays start. Here is what we suggest schools think about early.',
    sections: [
      { heading: 'Start with the dates that can’t move', paragraphs: ['Map out term dates, exams, school events and any times when particular spaces are needed. These set the windows for work and show where there is room to move.'] },
      {
        heading: 'Decide what must happen in the holidays',
        paragraphs: [
          'Noisy, dusty or disruptive work inside teaching spaces usually needs to happen while students are away. Some work, such as outdoor projects in a fenced-off area, can often continue during term.',
          'Separating the two early gives a clearer programme and can take pressure off a short holiday break.',
        ],
      },
      { heading: 'Allow time for approvals and ordering', paragraphs: ['Board sign-off, funding confirmation and any external approvals can take longer than expected. Materials also need to be ordered well ahead, so they are on site when the holidays begin rather than partway through.'] },
      { heading: 'Keep students and staff safe around the site', paragraphs: ['When work continues during term, agree how the site will be fenced, how people will move around it, and when deliveries can happen. Contractors should follow the school’s sign-in and safety processes.'] },
      { heading: 'Agree how the school will be kept informed', paragraphs: ['Name one contact at the school and agree how updates will be shared. Staff need to know which spaces are affected, when, and when they will be back in use.'] },
      {
        heading: 'Plan the handover',
        paragraphs: [
          'Allow time at the end for cleaning, moving furniture back and checking everything is ready, so teaching can start on the first day of term.',
          'At Palmerston North Girls’ High School, part of a 1,650 m² carpet tile upgrade was originally scheduled for the Christmas holidays. Our team worked the final weekend of the Term 3 holidays to complete it early, so students returned to finished spaces.',
        ],
      },
    ],
    close: { heading: 'Planning work at your school?', text: 'Talk with us about the scope, timing and how the work can fit around your school calendar.', secondary: 'site-visit' },
  },
];

export interface Post {
  type: 'project' | 'news';
  focusArea: FocusArea;
  label: string;
  title: string;
  summary: string;
  href: string;
  image?: Photo;
}

export function allPosts(): Post[] {
  const p: Post[] = projects.map((x) => ({
    type: 'project',
    focusArea: x.focusArea,
    label: `Project · ${FOCUS_AREAS[x.focusArea].name}`,
    title: x.title,
    summary: x.summary,
    href: `/projects/${x.slug}`,
    image: x.card,
  }));
  const a: Post[] = articles.map((x) => ({
    type: 'news',
    focusArea: x.focusArea,
    label: 'News · Article',
    title: x.title,
    summary: x.summary,
    href: `/news/${x.slug}`,
    image: x.image,
  }));
  // Interleave so the newest of each type appears near the top.
  return [p[0], p[1], a[0], a[1], ...p.slice(2), ...a.slice(2)].filter(Boolean);
}
