export const links = {
  email: 'zeniarangwala@gmail.com',
  linkedin: 'https://www.linkedin.com/in/zeniarangwala',
  resume: '/Rangwala_Zenia_Resume.pdf',
};

// Home page card details, keyed by project slug. Titles come from each case study.
// thumb is the designed 16:10 card image shown at rest; hover crossfades to hover.src.
// fit: 'cover' fills the card (photos), 'contain' shows the whole image (screens).
interface Card {
  tags: string[];
  thumb: string;
  fit: 'cover' | 'contain';
  hover: { src: string; fit: 'cover' | 'contain' };
  description?: string;
  alt?: string;
}

export const cards: Record<string, Card> = {
  greyhound: {
    tags: ['Brand Identity', 'Strategy'],
    description: 'A rebrand that keeps the dog and the low prices, and turns “the cheap bus” into a road trip people want to take.',
    alt: 'A print-at-home Atlanta-to-New York ticket beside two Peach to Apple luggage tags on dark blue.',
    thumb: '/images/thumbs/greyhound.webp',
    fit: 'cover',
    hover: { src: '/images/greyhound/final/postcards.webp', fit: 'contain' },
  },
  clearspace: {
    tags: ['UX/UI', 'Mobile app'],
    description: 'One focus task replaces the crowded dashboard. A long sign-up becomes three short steps.',
    thumb: '/images/thumbs/clearspace.webp',
    fit: 'cover',
    hover: { src: '/images/clearspace/form-after-step3.png', fit: 'contain' },
  },
  'arrival-to-approval': {
    tags: ['Service Design', 'IBM Capstone'],
    description: 'Short lessons, visible progress, and a way to ask for help while learning how Canadian credit works.',
    thumb: '/images/thumbs/arrival-to-approval.webp',
    fit: 'cover',
    hover: { src: '/images/arrival-to-approval/hifi-lesson.png', fit: 'contain' },
  },
  noise: {
    tags: ['Editorial', 'Typography'],
    description: 'Phone interruptions become type experiments, then an editorial you can almost hear.',
    alt: 'Three typography studies on black: “Still online?”, “You are not the product.” and “Read this now.”',
    thumb: '/images/thumbs/noise.webp',
    fit: 'cover',
    hover: { src: '/images/noise/editorial-interruption.jpg', fit: 'contain' },
  },
  kidcash: {
    tags: ['UX/UI', 'Mobile app'],
    thumb: '/images/thumbs/kidcash.webp',
    fit: 'cover',
    hover: { src: '/images/kidcash/screen-goals-and-games.png', fit: 'contain' },
  },
};
