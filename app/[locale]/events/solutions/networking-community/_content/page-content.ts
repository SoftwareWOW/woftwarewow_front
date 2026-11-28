export const NETWORKING_COMMUNITY_PAGE_METADATA = {
  title: 'Networking & Community | WOW Events',
  description:
    'Bring people together around shared interests, ambitions, and opportunities. We create thoughtfully designed networking and community events that spark conversations, build relationships, and turn meaningful connections into lasting possibilities.',
} as const

export const CONTENT = {
  hero: {
    badgeTitle: 'NETWORKING & COMMUNITY',
    title: 'Great Connections Start With Great ',
    italicTitle: 'Experiences.',
    description:
      'Bring people together around shared interests, ambitions, and opportunities. We create thoughtfully designed networking and community events that spark conversations, build relationships, and turn meaningful connections into lasting possibilities.',
    primaryCta: { label: 'Plan My Networking Event', href: '/meet' },
    secondaryCta: { label: 'Explore Our Events', href: '/events' },
    images: [
      {
        src: '/images/wow/Hero/devision/Events.jpg',
        alt: 'Laptop showing networking event planning dashboard',
        width: 800,
        height: 450,
      },
    ],
  },
  challenge: {
    eyebrow: 'THE CHALLENGE',
    title: "A Room Full of People Isn't Enough.",
    description:
      'A successful networking event needs more than attendance. People need the right environment, shared interests, and meaningful opportunities to connect.',
    pillars: [
      {
        title: 'Limited Interaction',
        description: 'Unstructured gatherings can leave guests struggling to start meaningful conversations.',
      },
      {
        title: 'Audience Mismatch',
        description: 'Poor audience planning makes relevant professional connections harder to establish.',
      },
      {
        title: 'Low Participation',
        description: 'Unengaging formats can discourage interaction and active community involvement.',
      },
      {
        title: 'Short-Lived Connections',
        description: 'Without thoughtful follow-up, valuable relationships may fade after the event.',
      },
    ],
  },
  whatWeCreate: {
    eyebrow: 'WHAT WE CREATE',
    title: 'The Right People. The Right Experience.',
    body: '',
    stages: [
      {
        id: '01',
        title: 'Networking Mixers',
        description: 'Create relaxed gatherings that encourage introductions and professional conversations.',
      },
      {
        id: '02',
        title: 'Industry Meetups',
        description: 'Connect professionals around shared industries, expertise, and emerging opportunities.',
      },
      {
        id: '03',
        title: 'Community Gatherings',
        description: 'Bring members together through inclusive, interest-driven experiences and activities.',
      },
      {
        id: '04',
        title: 'Curated Connections',
        description: 'Facilitate relevant introductions through thoughtful guest and session planning.',
      },
      {
        id: '05',
        title: 'Interactive Sessions',
        description: 'Encourage participation through facilitated discussions and collaborative activities.',
      },
    ],
  },
  connectionAdvantage: {
    eyebrow: 'THE CONNECTION ADVANTAGE',
    title: 'More Than Introductions. Real Connections.',
    description:
      'Thoughtful networking events help people build relationships, exchange perspectives, and discover opportunities that extend beyond a single gathering.',
    benefits: [
      {
        title: 'Valuable Relationships',
        description: 'Build connections with people who share relevant interests and ambitions.',
      },
      {
        title: 'New Opportunities',
        description: 'Encourage collaborations, partnerships, and meaningful professional conversations.',
      },
      {
        title: 'Stronger Communities',
        description: 'Help members develop a greater sense of belonging and connection.',
      },
      {
        title: 'Shared Knowledge',
        description: 'Create spaces for exchanging ideas, experiences, and practical insights.',
      },
    ],
    image: {
      src: '/images/wow/Hero/devision/Mockup 2 Dark.png',
      alt: 'Networking experience across laptop, phone, and print materials',
      width: 665,
      height: 440,
    },
  },
  process: {
    eyebrow: 'OUR EVENT PROCESS',
    titleBefore: 'From Gathering to ',
    titleAccent: 'Connection.',
    description:
      'We turn your networking goals into a carefully planned experience that brings the right people together and sparks lasting connections.',
    steps: [
      {
        number: '01',
        title: 'Discover',
        description: 'Understand your audience, objectives, and community interests.',
      },
      {
        number: '02',
        title: 'Design',
        description: 'Shape the format, activities, and networking experience.',
      },
      {
        number: '03',
        title: 'Organize',
        description: 'Coordinate guests, venues, schedules, and event logistics.',
      },
      {
        number: '04',
        title: 'Connect',
        description: 'Facilitate engagement and support meaningful attendee interactions.',
      },
    ],
  },
  cta: {
    accentText: 'Bringing people together?',
    mainText: "Let's make connections.",
    ariaLabel: 'Start planning your networking or community event with WOW Events',
  },
} as const
