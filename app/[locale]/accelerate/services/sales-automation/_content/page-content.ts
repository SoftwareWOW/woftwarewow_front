export const SALES_AUTOMATION_PAGE_METADATA = {
  title: 'Sales Automation Services & Workflows | WOW Accelerate',
  description:
    'Streamline your sales process with automated follow-ups, CRM workflows, lead routing, sales integrations, and reporting from WOW Accelerate.',
} as const

export const CONTENT = {
  hero: {
    badgeTitle: 'SALES AUTOMATION',
    title: 'Less busywork.',
    italicTitle: 'More selling.',
    description:
      'Automate repetitive sales tasks, streamline follow-ups, and give your team more time to close deals.',
    images: [
      { src: '/images/wow/LandingPageNaveBare/AI%20Automation%203.svg', alt: 'Sales automation workflows' },
      { src: '/images/wow/LandingPageNaveBare/Intelligence%202.svg', alt: 'AI-assisted sales operations' },
      {
        src: '/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg',
        alt: 'Team using automated sales systems',
      },
    ],
    primaryCta: { label: 'Automate Your Sales', href: '/contact' },
    secondaryCta: { label: 'Explore Automation Solutions', href: '/contact' },
  },
  aiCapabilities: {
    eyebrow: 'WHAT WE AUTOMATE',
    title: 'Smarter workflows.',
    accentTitle: 'Faster sales.',
    titleSuffix: '',
    items: [
      {
        title: 'Automated Sales Workflows',
        description: 'Keep leads and deals moving with connected, automated processes.',
      },
      {
        title: 'Follow-Up Sequences',
        description: 'Engage prospects with timely, personalized messages.',
      },
      {
        title: 'CRM Task Automation',
        description: 'Automatically update records, assign leads, and create reminders.',
      },
      {
        title: 'Sales Tool Integrations',
        description: 'Connect your CRM, email, calendars, and sales platforms.',
      },
      {
        title: 'Lead Routing & Notifications',
        description: 'Send new opportunities to the right people without delays.',
      },
      {
        title: 'Automated Sales Reporting',
        description: 'Track activities, pipeline changes, and performance with less manual work.',
      },
    ],
  },
  automationInAction: {
    eyebrow: 'BEFORE & AFTER',
    title: 'From manual tasks to',
    accentTitle: 'sales momentum.',
    description:
      'Replace repetitive steps with connected workflows that keep your sales process moving.',
    beforeLabel: 'Before — Manual Sales Process',
    afterLabel: 'After — Automated Sales Process',
    items: [
      { title: 'A prospect submits an enquiry.' },
      { title: 'Someone checks the inbox.' },
      { title: 'Contact details are entered manually.' },
      { title: 'A salesperson is assigned.' },
      { title: 'Follow-up messages are written individually.' },
      { title: 'The team tracks the next steps manually.' },
      { title: 'A prospect submits an enquiry.' },
      { title: 'Lead details are captured instantly.' },
      { title: 'CRM records update automatically.' },
      { title: 'The right salesperson is notified.' },
      { title: 'Personalized follow-ups are triggered.' },
      { title: 'Reminders keep opportunities moving.' },
    ],
  },
  connectedMarketing: {
    eyebrow: 'WORK SMARTER',
    title: 'Automate the routine.',
    accentTitle: 'Focus on revenue.',
    items: [
      { title: 'Lead Capture' },
      { title: 'CRM Updates' },
      { title: 'Smart Follow-Ups' },
      { title: 'Deal Tracking' },
    ],
  },
  aiWithPurpose: {
    eyebrow: 'OUR APPROACH',
    title: 'Let automation handle tasks.',
    accentTitle: 'Let people build relationships.',
    description:
      'The best sales automation makes your team more effective without losing the human touch.',
    steps: [
      {
        number: '1',
        title: 'Start With Your Sales Process',
        description: 'Find repetitive tasks and bottlenecks worth automating.',
      },
      {
        number: '2',
        title: 'Connect Your Existing Tools',
        description: 'Build workflows around the platforms your team already uses.',
      },
      {
        number: '3',
        title: 'Keep Your Team in Control',
        description: 'Automate routine actions while keeping important decisions human.',
      },
    ],
    ctaLabel: 'Explore Sales Automation',
  },
  cta: {
    accentText: 'Ready to put your',
    mainText: 'sales on autopilot?',
    ariaLabel: 'Talk to WOW Accelerate about sales automation',
  },
}
