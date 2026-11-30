export const DESIGN_CREATIVITY_PAGE_METADATA = {
  title: 'Design & Creativity | WOW Hub',
  description:
    'Turn your creative ideas into meaningful work. Explore practical learning in graphic design, branding, digital experiences, and visual storytelling.',
} as const

const EXPLORE_HREF = '/hub#explore'

export const CONTENT = {
  hero: {
    badgeTitle: 'DESIGN',
    title: 'Think Creatively. Design ',
    italicTitle: 'Confidently.',
    description:
      'Turn your creative ideas into meaningful work. Explore practical learning opportunities in graphic design, branding, digital experiences, and visual storytelling to develop your skills and unlock your creative potential.',
    primaryCta: { label: 'Explore Design Courses', href: EXPLORE_HREF },
    secondaryCta: { label: 'Discover Learning Topics', href: EXPLORE_HREF },
    images: [
      {
        src: '/images/wow/Hero/devision/Design 1.jpg',
        alt: 'Metal brand pin on textured fabric',
      },
      {
        src: '/images/wow/Hero/project/case-study/davinci.png',
        alt: 'Brand identity storefront neon signage',
      },
      {
        src: '/images/wow/Hero/devision/Design 2.jpg',
        alt: 'Creative brand applications',
      },
      {
        src: '/images/wow/Hero/devision/Mockup 2 Dark.png',
        alt: 'Digital product design mockups',
      },
      {
        src: '/images/wow/Hero/project/case-study/InityInc.png',
        alt: 'Brand identity case study',
      },
      {
        src: '/images/wow/Hero/project/case-study/ccg.png',
        alt: 'Creative campaign design',
      },
    ],
  },
  challenge: {
    eyebrow: 'THE CREATIVE CHALLENGE',
    titleBefore: 'Great Ideas Need the Right ',
    titleAccent: 'Skills.',
    titleSuffix: '',
    description:
      'Creativity grows through exploration and practice. Without strong foundations and a clear learning direction, turning ideas into polished creative work can feel difficult.',
    capabilityCards: [
      {
        title: 'Creative Blocks',
        headline: '',
        description: 'Finding original ideas becomes difficult without inspiration and creative direction.',
      },
      {
        title: 'Skill Gaps',
        headline: '',
        description: 'Missing design fundamentals can limit the quality of creative work.',
      },
      {
        title: 'Tool Complexity',
        headline: '',
        description: 'Professional design applications can feel overwhelming without structured learning.',
      },
      {
        title: 'Limited Practice',
        headline: '',
        description: 'Creative confidence develops through experimentation, practice, and constructive feedback.',
      },
    ],
  },
  whatYoullLearn: {
    id: 'what-youll-learn',
    eyebrow: "WHAT YOU'LL LEARN",
    titleBefore: 'Explore the Art of ',
    titleAccent: 'Creating.',
    description:
      'Discover the creative disciplines behind strong brands, compelling visuals, and intuitive digital experiences.',
    topics: [
      {
        slug: 'graphic-design',
        title: 'Graphic Design',
        description: '',
        coverImage: '/images/wow/Hero/devision/Mockup 2 Dark.png',
        href: EXPLORE_HREF,
      },
      {
        slug: 'brand-identity',
        title: 'Brand Identity',
        description: '',
        coverImage: '/images/wow/Hero/project/case-study/davinci.png',
        href: EXPLORE_HREF,
      },
      {
        slug: 'ui-ux-design',
        title: 'UI/UX Design',
        description: '',
        coverImage: '/images/wow/Hero/devision/Design 2.jpg',
        href: EXPLORE_HREF,
      },
      {
        slug: 'motion-video',
        title: 'Motion & Video',
        description: '',
        coverImage: '/images/wow/Hero/project/case-study/ccg.png',
        href: EXPLORE_HREF,
      },
      {
        slug: 'creative-thinking',
        title: 'Creative Thinking',
        description: '',
        coverImage: '/images/wow/Hero/devision/Design 1.jpg',
        href: EXPLORE_HREF,
      },
      {
        slug: 'design-tools',
        title: 'Design Tools',
        description: '',
        coverImage: '/images/wow/Hero/project/case-study/InityInc.png',
        href: EXPLORE_HREF,
      },
    ],
  },
  advantage: {
    eyebrow: 'YOUR CREATIVE ADVANTAGE',
    title: 'From Inspiration to ',
    titleAccent: 'Creation.',
    description:
      'The right creative knowledge helps you communicate ideas more effectively, improve your work, and develop a stronger personal design process.',
    pillars: [
      {
        title: 'Stronger Ideas',
        description: 'Develop creative concepts through observation, exploration, and structured thinking.',
      },
      {
        title: 'Better Execution',
        description: 'Turn visual concepts into more polished and purposeful creative work.',
      },
      {
        title: 'Creative Confidence',
        description: 'Build confidence through practical exploration and continuous skill development.',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'HOW IT WORKS',
    title: 'Explore. Create. Evolve.',
    description:
      'Discover creative learning opportunities, practice relevant skills, and develop a more confident approach to your creative work.',
    steps: [
      {
        number: '1',
        title: 'Explore',
        description: 'Discover creative disciplines aligned with your interests and goals.',
      },
      {
        number: '2',
        title: 'Practice',
        description: 'Develop skills through lessons, exercises, and practical creative activities.',
      },
      {
        number: '3',
        title: 'Create',
        description: 'Apply your knowledge to develop original work and personal projects.',
      },
    ],
  },
  cta: {
    accentText: 'Ready to',
    mainText: 'create?',
    ariaLabel: 'Contact WOW Hub about design and creativity learning',
  },
} as const
