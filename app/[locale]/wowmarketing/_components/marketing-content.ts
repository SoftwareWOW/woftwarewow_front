export const MARKETING_HERO = {
  badgeTitle: 'WOW Marketing',
  titleBefore: 'Grow Your Business with Smarter Marketing That',
  titleAccent: 'Actually Works',
  description:
    'We help small businesses attract more customers, generate qualified leads, and increase revenue through data-driven marketing strategies, SEO, paid advertising, content marketing, and AI-powered automation.',
  primaryCta: 'Book a free strategy call',
  secondaryCta: 'Explore our services',
  image: {
    src: '/images/home-5/hero-img.png',
    alt: 'Marketing strategy and growth planning',
  },
} as const

export const MARKETING_PLATFORMS_INTRO =
  'We leverage industry-leading marketing platforms and analytics tools to build campaigns that deliver measurable growth.'

/** Iconify ids — marketing stack (static logo grid). */
export const MARKETING_PLATFORM_ICONS = [
  { id: 1, name: 'HubSpot', icon: 'simple-icons:hubspot' },
  { id: 2, name: 'LinkedIn', icon: 'simple-icons:linkedin' },
  { id: 3, name: 'Meta', icon: 'simple-icons:meta' },
  { id: 4, name: 'Mailchimp', icon: 'simple-icons:mailchimp' },
  { id: 5, name: 'ActiveCampaign', icon: 'logos:active-campaign-icon' },
  { id: 6, name: 'WordPress', icon: 'simple-icons:wordpress' },
  { id: 7, name: 'Amazon', icon: 'simple-icons:amazon' },
  { id: 8, name: 'Canva', icon: 'simple-icons:canva' },
] as const

export const MARKETING_PORTFOLIO = {
  eyebrow: 'OUR WORK',
  titleLine1: 'Creative That Connects.',
  titleLine2: 'Marketing That Moves',
  titleAccent: 'Businesses Forward.',
  description:
    'Great campaigns start with a clear objective and become powerful when the right message, creative execution, and marketing channels work together.',
  ctaLabel: 'Explore Our Marketing Work',
  ctaHref: '/portfolio',
  featured: {
    category: 'CONSULTING & PROFESSIONAL SERVICES',
    year: '2026',
    title: 'CCG Breakthrough',
    href: '/case-study/ccg-breakthrough',
    image: '/images/wow/Hero/project/case-study/ccg.png',
  },
  projects: [
    {
      category: 'RESTAURANT & HOSPITALITY',
      year: '2020',
      title: 'DaVinci Lounge',
      href: '/case-study/davinci-lounge',
      image: '/images/wow/Hero/project/case-study/davinci.png',
    },
    {
      category: 'BUSINESS & PROFESSIONAL SERVICES',
      year: '2025',
      title: 'Sonic Group Inc.',
      href: '/case-study/sonic-group-inc',
      image: '/images/wow/Hero/project/case-study/smartek.png',
    },
  ],
} as const

export const MARKETING_HOLDBACK = {
  eyebrow: 'Is your marketing holding you back?',
  titleBefore: 'Marketing Should Grow Your Business',
  titleAccent: '— Not Drain Your Budget',
  description:
    'Many businesses invest in marketing without seeing real results. Campaigns become inconsistent, websites do not convert, and valuable opportunities are lost because there is no clear strategy connecting every channel.',
  painPoints: [
    'Low Website Traffic',
    'Wasted Advertising Budget',
    'Poor Lead Generation',
    'No Clear Analytics',
    'Inconsistent Branding',
  ],
  image: {
    src: '/images/home-5/hero-img.png',
    alt: 'Business owner reviewing marketing performance',
  },
} as const

export const MARKETING_APPROACH = {
  eyebrow: 'Our Difference',
  title: 'A Smarter Approach to Marketing',
  description:
    'Instead of chasing vanity metrics, we focus on sustainable growth that increases visibility, generates qualified leads, and improves your return on investment.',
  items: [
    {
      title: 'Data-Driven Decisions',
      description: 'Turn audience insights and performance data into smarter marketing strategies.',
    },
    {
      title: 'AI-Assisted Marketing',
      description: 'Use AI to create, optimize, and scale content and campaigns more efficiently.',
    },
    {
      title: 'Growth-Focused Strategy',
      description: 'Build stronger pipelines, increase engagement, and turn attention into growth.',
    },
    {
      title: 'Personalized Campaigns',
      description: 'Target the right audiences with campaigns built around your specific growth goals.',
    },
    {
      title: 'Marketing Automation',
      description: 'Automate repetitive marketing tasks to save time and keep campaigns moving.',
    },
    {
      title: 'Dedicated Experts',
      description: 'Get hands-on support from specialists focused on your brand, audience, and results.',
    },
  ],
} as const

export const MARKETING_SERVICES = {
  eyebrow: 'Our Difference',
  titleBefore: 'Everything Your Business Needs to',
  titleAccent: 'Grow',
  items: [
    { title: 'Search Engine Optimization', description: 'Rank higher and attract qualified organic traffic.' },
    { title: 'Pay-Per-Click Advertising', description: 'Targeted ads that drive leads and measurable ROI.' },
    { title: 'Social Media Marketing', description: 'Build community and convert attention into action.' },
    { title: 'Content Marketing', description: 'Stories and assets that educate, engage, and convert.' },
    { title: 'Email Marketing', description: 'Nurture leads and customers with timely, relevant messages.' },
    { title: 'Marketing Automation', description: 'Workflows that scale personalization without extra headcount.' },
    { title: 'Lead Generation', description: 'Systems that fill your pipeline with qualified prospects.' },
    { title: 'Analytics & Reporting', description: 'Clear dashboards so you know what is working.' },
    { title: 'Local SEO', description: 'Visibility in your market when customers search nearby.' },
    { title: 'Digital Strategy', description: 'A coordinated plan across every channel that matters.' },
  ],
} as const

export const MARKETING_FRAMEWORK = {
  eyebrow: 'Our Framework',
  titleBefore: 'A Proven Framework for',
  titleAccent: 'Sustainable Growth',
  steps: [
    { id: '01', title: 'Discover', description: 'Understand your needs, systems, risks, and growth plans.' },
    { id: '02', title: 'Plan', description: 'Design the right marketing mix and roadmap for your business.' },
    { id: '03', title: 'Launch', description: 'Configure, launch, and track campaigns across channels.' },
    { id: '04', title: 'Optimize', description: 'Improve performance, conversion, and efficiency over time.' },
    { id: '05', title: 'Scale', description: 'Monitor, maintain, and expand what works as you grow.' },
  ],
  image: {
    src: '/images/home-5/hero-img.png',
    alt: 'Marketing framework visualization',
  },
} as const

export const MARKETING_PROCESS = {
  eyebrow: 'How We Work',
  title: 'Simple Process. Measurable Results.',
  steps: [
    { number: '1', title: 'Discovery Call', description: 'Understand your goals, challenges, audience, and opportunities.' },
    { number: '2', title: 'Marketing Audit', description: 'Assess your channels, performance, competitors, and growth gaps.' },
    { number: '3', title: 'Growth Strategy', description: 'Build a focused plan around the channels that can drive results.' },
    { number: '4', title: 'Campaign Launch', description: 'Create, launch, and track campaigns built around clear objectives.' },
    { number: '5', title: 'Optimization', description: 'Test and refine campaigns to improve performance and ROI.' },
    { number: '6', title: 'Monthly Reporting', description: 'Review results, uncover insights, and define the next actions.' },
  ],
  ctaLabel: 'Schedule your free consultation',
} as const

export const MARKETING_GROWTH_PARTNER = {
  eyebrow: 'Why Businesses Choose WOW',
  titleBefore: 'More Than an Agency —',
  titleAccent: 'A Growth Partner',
  description:
    'WOW combines expert guidance, flexible solutions, modern technology, and a results-focused approach to help businesses grow with clarity and confidence.',
  benefits: [
    'Affordable Solutions',
    'Transparent Communication',
    'AI-Powered Insights',
    'Flexible Packages',
    'Results-Oriented',
    'Dedicated Specialists',
  ],
  image: {
    src: '/images/home-5/hero-img.png',
    alt: 'WOW marketing team collaboration',
  },
} as const

export const MARKETING_INDUSTRIES = {
  eyebrow: 'Industries',
  titleBefore: 'Marketing Solutions Tailored to',
  titleAccent: 'Your Industry',
  description:
    'Every industry is different. We tailor strategies, campaigns, and solutions to your market, audience, and business goals to drive meaningful growth.',
  slides: [
    {
      title: 'Healthcare',
      description: 'Build trust, reach more patients, and strengthen your digital presence.',
      image: '/images/wow/Hero/devision/Image-copy-scaled.jpeg',
      href: '/industries/healthcare-and-wellness',
    },
    {
      title: 'Hospitality',
      description: 'Attract more guests, increase bookings, and build lasting loyalty.',
      image: '/images/wow/Hero/devision/Mockup 2 Dark.png',
      href: '/industries/hospitality-and-tourism',
    },
    {
      title: 'Construction',
      description: 'Generate quality leads and showcase the expertise behind your projects.',
      image: '/images/wow/Hero/devision/Design 1.jpg',
      href: '/industries/professional-services',
    },
    {
      title: 'Professional Services',
      description: 'Position your firm as the trusted choice in a competitive market.',
      image: '/images/wow/Hero/devision/Image-copy-scaled.jpeg',
      href: '/industries/professional-services',
    },
    {
      title: 'Retail & eCommerce',
      description: 'Turn browsers into buyers with campaigns built for conversion.',
      image: '/images/wow/Hero/devision/Mockup 2 Dark.png',
      href: '/industries/retail-and-ecommerce',
    },
    {
      title: 'Legal & Finance',
      description: 'Communicate credibility while staying compliant and clear.',
      image: '/images/wow/Hero/devision/Design 1.jpg',
      href: '/industries/finance-and-real-estate',
    },
  ],
} as const

export const MARKETING_FAQS = [
  {
    id: 1,
    question: 'What marketing services do you offer?',
    answer:
      'SEO, PPC, social media, content, email, automation, analytics, and full-funnel strategy — coordinated under one team so your channels work together.',
  },
  {
    id: 2,
    question: 'Do you work with small businesses?',
    answer:
      'Yes. We partner with ambitious small and mid-sized businesses at every stage, from first campaigns to multi-channel growth programs.',
  },
  {
    id: 3,
    question: 'Can you manage our advertising campaigns?',
    answer:
      'Yes. We plan, launch, and optimize paid campaigns on Google, Meta, LinkedIn, and other platforms with clear reporting on spend and results.',
  },
  {
    id: 4,
    question: 'Do you offer SEO services?',
    answer:
      'Yes. We provide technical SEO, content optimization, local SEO, and ongoing monitoring to improve visibility and qualified traffic.',
  },
  {
    id: 5,
    question: 'How long before we see results?',
    answer:
      'Timelines vary by channel. Paid ads can generate leads quickly; SEO and content typically build over months. We set realistic milestones in your strategy.',
  },
  {
    id: 6,
    question: 'Can you work with our existing website?',
    answer:
      'Yes. We improve conversion, tracking, and messaging on existing sites and coordinate with WOW Websites when a redesign is needed.',
  },
  {
    id: 7,
    question: 'How do you measure marketing ROI?',
    answer:
      'We tie campaigns to leads, revenue, and cost metrics you care about — with dashboards and monthly reviews so decisions stay data-driven.',
  },
  {
    id: 8,
    question: 'Do you provide content creation?',
    answer:
      'Yes. Our team produces landing pages, blogs, social assets, email copy, and ad creative aligned with your brand and strategy.',
  },
  {
    id: 9,
    question: 'What does a free strategy call include?',
    answer:
      'We learn about your goals, review your current marketing, and outline practical next steps — no obligation to proceed.',
  },
  {
    id: 10,
    question: 'Can WOW Marketing work with other WOW divisions?',
    answer:
      'Absolutely. Marketing connects with WOW Websites, SoftwareWOW, Design, and Intelligence when you need technology or creative under one roof.',
  },
] as const

export const MARKETING_CTA = {
  leadingText: "Have an idea? Let's get it ",
  instrumentText: 'launched.',
  ariaLabel: 'Contact WOW Marketing',
} as const
