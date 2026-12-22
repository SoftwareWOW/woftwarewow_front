export const MARKETING_AUTOMATION_PAGE_METADATA = {
  title: 'Marketing Automation Services | WOW Marketing',
  description:
    'Simplify marketing with automated workflows, lead nurturing, CRM integrations, personalized customer journeys, and campaign automation.',
} as const

export const CONTENT = {
  hero: {
    badgeTitle: 'MARKETING AUTOMATION',
    title: 'Less manual work.',
    italicTitle: 'More meaningful connections.',
    description:
      'Automate your marketing, personalize customer journeys, and turn everyday interactions into growth opportunities.',
    images: [
      { src: '/images/wow/LandingPageNaveBare/AI%20Automation%203.svg', alt: 'Marketing automation workflows' },
      { src: '/images/wow/LandingPageNaveBare/Intelligence%202.svg', alt: 'AI-assisted marketing operations' },
      {
        src: '/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg',
        alt: 'Team using automated marketing systems',
      },
    ],
    primaryCta: { label: 'Automate Your Marketing', href: '/contact' },
    secondaryCta: { label: 'Explore Automation Solutions', href: '/contact' },
  },
  startWithTheWork: {},
  aiGallery: {},
  aiCapabilities: {
    eyebrow: 'WHAT WE AUTOMATE',
    title: 'Smarter workflows.',
    accentTitle: 'Better customer experiences.',
    titleSuffix: '',
    items: [
      {
        title: 'Automated Marketing Workflows',
        description: 'Connect repetitive tasks and keep campaigns moving automatically.',
      },
      {
        title: 'Lead Nurturing Sequences',
        description: 'Guide prospects with timely, relevant messages.',
      },
      {
        title: 'CRM & Marketing Integrations',
        description: 'Keep customer data and marketing tools connected.',
      },
      {
        title: 'Customer Journey Automation',
        description: 'Deliver personalized experiences at every stage.',
      },
      {
        title: 'Audience Segmentation',
        description: 'Trigger relevant campaigns based on customer behavior.',
      },
      {
        title: 'Performance & Reporting Automation',
        description: 'Track campaign activity and results with less manual effort.',
      },
    ],
  },
  automationInAction: {
    eyebrow: 'AUTOMATION IN ACTION',
    title: 'From manual tasks to',
    accentTitle: 'seamless journeys.',
    description:
      'Connect your marketing touchpoints into workflows that respond at the right moment.',
    beforeLabel: 'Before — Manual Marketing',
    afterLabel: 'After — Automated Marketing',
    items: [
      { title: 'A new lead submits a form.' },
      { title: 'Someone checks the enquiry.' },
      { title: 'Contact details are entered manually.' },
      { title: 'A follow-up email is written.' },
      { title: 'The team tracks responses.' },
      { title: 'Someone remembers the next follow-up.' },
      { title: 'A new lead submits a form.' },
      { title: 'Contact is added to the CRM.' },
      { title: 'Lead is segmented automatically.' },
      { title: 'A personalized email is triggered.' },
      { title: 'Engagement is tracked.' },
      { title: 'The next journey step starts automatically.' },
    ],
  },
  connectedMarketing: {
    eyebrow: 'CONNECTED MARKETING',
    title: 'Every tool.',
    accentTitle: 'Working together.',
    items: [
      { title: 'Email Marketing' },
      { title: 'CRM Systems' },
      { title: 'Lead Generation' },
      { title: 'Customer Journeys' },
    ],
  },
  aiWithPurpose: {
    eyebrow: 'OUR APPROACH',
    title: 'Automate the routine.',
    accentTitle: 'Personalize the important.',
    description:
      'Make marketing more efficient without losing the human connection.',
    steps: [
      {
        number: '1',
        title: 'Start With Your Goals',
        description: 'Identify where automation creates the most value.',
      },
      {
        number: '2',
        title: 'Connect Your Channels',
        description: 'Bring customer data, campaigns, and tools together.',
      },
      {
        number: '3',
        title: 'Keep It Personal',
        description: 'Use relevant messages, smart timing, and human oversight.',
      },
    ],
    ctaLabel: 'Explore Automation Opportunities',
  },
  cta: {
    accentText: 'Ready to put your marketing on autopilot?',
    mainText: '',
    ariaLabel: 'Automate your marketing with WOW Marketing',
  },
}
