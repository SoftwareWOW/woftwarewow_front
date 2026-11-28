export const HYBRID_VIRTUAL_EVENTS_PAGE_METADATA = {
  title: 'Hybrid & Virtual Events | WOW Events',
  description:
    "Great experiences shouldn't be limited by location. We create engaging hybrid and virtual events that connect audiences, deliver professional presentations, and make participation possible wherever people are.",
} as const

export const CONTENT = {
  hero: {
    badgeTitle: 'HYBRID & VIRTUAL EVENTS',
    title: 'Bring People Together. From ',
    italicTitle: 'Anywhere.',
    description:
      "Great experiences shouldn't be limited by location. We create engaging hybrid and virtual events that connect audiences, deliver professional presentations, and make participation possible wherever people are.",
    primaryCta: { label: 'Plan My Virtual Event', href: '/meet' },
    secondaryCta: { label: 'Explore Our Events', href: '/events' },
    images: [
      {
        src: '/images/wow/Hero/devision/Events.jpg',
        alt: 'Hybrid and virtual event production setup',
        width: 720,
        height: 540,
      },
    ],
  },
  challenge: {
    eyebrow: 'THE CHALLENGE',
    titleBefore: "Distance Shouldn't Limit the ",
    titleAccent: 'Experience.',
    titleSuffix: '',
    description:
      'Engaging audiences across different locations requires thoughtful coordination, reliable technology, and event formats that make everyone feel involved.',
    capabilityCards: [
      {
        title: 'Technical Disruptions',
        headline: '',
        description: 'Unreliable streaming and audio issues can interrupt important event moments.',
      },
      {
        title: 'Low Engagement',
        headline: '',
        description: 'Passive virtual experiences make it difficult to maintain audience attention.',
      },
      {
        title: 'Audience Disconnect',
        headline: '',
        description: 'Remote participants can feel excluded from in-person activities and conversations.',
      },
      {
        title: 'Complex Coordination',
        headline: '',
        description: 'Managing speakers, schedules, platforms, and production requires careful preparation.',
      },
    ],
  },
  whatWeCreate: {
    eyebrow: 'WHAT WE CREATE',
    titleBefore: 'One Event. A Connected ',
    titleAccent: 'Experience.',
    description:
      'We combine event strategy, digital production, and audience engagement to deliver professional experiences across physical and virtual environments.',
    sectionId: 'what-we-create',
    image: {
      src: '/images/wow/Hero/devision/Mockup 2 Dark.png',
      alt: 'Hybrid and virtual event planning across devices',
    },
    steps: [
      {
        id: '01',
        title: 'Hybrid Events',
        description: 'Connect in-person experiences with remote audiences through integrated event production.',
      },
      {
        id: '02',
        title: 'Virtual Conferences',
        description: 'Connect in-person experiences with remote audiences through integrated event production.',
      },
      {
        id: '03',
        title: 'Live Production',
        description: 'Coordinate streaming, cameras, audio, visuals, and broadcast transitions.',
      },
      {
        id: '04',
        title: 'Audience Interaction',
        description: 'Encourage participation through live questions, polls, and interactive sessions.',
      },
      {
        id: '05',
        title: 'Event Management',
        description: 'Manage speakers, schedules, rehearsals, and technical coordination throughout the event.',
      },
    ],
  },
  connectedAdvantage: {
    eyebrow: 'THE CONNECTED ADVANTAGE',
    title: 'More Reach. More Ways to Connect.',
    description:
      'Hybrid and virtual experiences help organizations reach wider audiences, make participation more convenient, and create meaningful connections beyond physical venues.',
    pillars: [
      {
        title: 'Wider Reach',
        description: 'Connect with audiences across cities, countries, and different locations.',
      },
      {
        title: 'Flexible Participation',
        description: 'Give attendees convenient ways to join and experience events remotely.',
      },
      {
        title: 'Greater Engagement',
        description: 'Encourage meaningful participation through interactive sessions and shared experiences.',
      },
      {
        title: 'Extended Value',
        description: 'Make approved event recordings available for continued learning and engagement.',
      },
    ],
  },
  process: {
    eyebrow: 'OUR EVENT PROCESS',
    titleBefore: 'From Planning to ',
    titleAccent: 'Going Live.',
    description:
      'We bring together creative planning, technical preparation, and coordinated execution to deliver a smooth event experience.',
    steps: [
      {
        step: 'STEP 01',
        title: 'Discover',
        description: 'Define your event goals, audience, and preferred format.',
      },
      {
        step: 'STEP 02',
        title: 'Design',
        description: 'Plan sessions, interactions, platforms, and production requirements.',
      },
      {
        step: 'STEP 03',
        title: 'Prepare',
        description: 'Configure systems, coordinate speakers, and rehearse technical workflows.',
      },
      {
        step: 'STEP 04',
        title: 'Go Live',
        description: 'Manage the broadcast, audience participation, and event delivery.',
      },
    ],
  },
  technology: {
    eyebrow: 'EVENT TECHNOLOGIES',
    headlineBefore: 'Technology That Connects Every ',
    headlineAccent: 'Experience.',
    description:
      'We select event platforms and production tools based on your audience, format, interaction needs, and broadcasting requirements.',
    tools: [
      { name: 'Zoom', icon: 'logos:zoom-icon' },
      { name: 'OBS Studio', icon: 'simple-icons:obsstudio', monochrome: true },
      { name: 'Microsoft Teams', icon: 'logos:microsoft-teams' },
      { name: 'Vimeo', icon: 'logos:vimeo-icon' },
      { name: 'Hopin', icon: 'simple-icons:gotomeeting', monochrome: true },
      { name: 'Eventbrite', icon: 'logos:eventbrite-icon' },
      { name: 'Whova', icon: 'simple-icons:meetup', monochrome: true },
      { name: 'Slido', icon: 'simple-icons:webex', monochrome: true },
    ],
  },
  cta: {
    accentText: 'Going live?',
    mainText: "Let's connect everyone.",
    ariaLabel: 'Start planning your hybrid or virtual event with WOW Events',
  },
} as const
