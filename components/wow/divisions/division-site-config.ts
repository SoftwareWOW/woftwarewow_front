import {
  divisionBrandLogos,
  divisionHrefs,
  type DivisionId,
} from '@/components/wow/nav/nav-brand-assets'
import { wowIntelligenceMegaNavHref } from '@/data/wowIntelligenceMegaNavRoutes'
import type { NavigationData } from '@/components/wow/nav/navigation-types'

export type DivisionNavItem = {
  id: string
  label: string
  href: string
}

export type DivisionFooterLink = {
  id: string
  label: string
  href: string
}

export type DivisionFooterSection = {
  id: string
  title: string
  links: DivisionFooterLink[]
}

export type DivisionSiteConfig = {
  id: DivisionId
  name: string
  homeHref: string
  logo: { light: string; dark: string }
  logoAlt: string
  tagline: string
  phone: string
  phoneHref: string
  addressLines: [string, string]
  navItems: DivisionNavItem[]
  /** Optional mega-nav override (default: link pills from `navItems` via division-chrome). */
  navigation?: NavigationData
  cta: { label: string; href: string }
  footerSections: DivisionFooterSection[]
  copyright: string
}

const sharedAddress: [string, string] = [
  '90 Burnhamthorpe Rd W, Suite 1400',
  'Mississauga, ON L5B 3C3, Canada',
]

const phone = '+1 (833) SOFT-WOW'
const phoneHref = 'tel:+18337638969'

function baseConfig(
  id: DivisionId,
  name: string,
  tagline: string,
  navItems: DivisionNavItem[],
  footerSections: DivisionFooterSection[],
  ctaLabel = 'Contact Us',
): DivisionSiteConfig {
  const homeHref = divisionHrefs[id]
  return {
    id,
    name,
    homeHref,
    logo: {
      light: divisionBrandLogos.light[id],
      dark: divisionBrandLogos.dark[id],
    },
    logoAlt: `${name} logo`,
    tagline,
    phone,
    phoneHref,
    addressLines: sharedAddress,
    navItems,
    cta: { label: ctaLabel, href: '/contact' },
    footerSections,
    copyright: `© ${new Date().getFullYear()} ${name}. Part of WOW Superagency.`,
  }
}

export const divisionSiteConfigs: Record<DivisionId, DivisionSiteConfig> = {
  softwareWow: {
    ...baseConfig(
      'softwareWow',
      'SoftwareWOW',
      'Custom software, apps, and digital products built to scale with your business.',
      [
        { id: 'services', label: 'Services', href: '/software#services' },
        { id: 'solutions', label: 'Solutions', href: '/software#solutions' },
        { id: 'work', label: 'Our Work', href: '/software/case-study' },
        { id: 'about', label: 'About', href: '/about' },
      ],
      [
        {
          id: 'services',
          title: 'Services',
          links: [
            { id: 'customSoftware', label: 'Custom Software', href: '/software/services/custom-software-development' },
            {
              id: 'softwareSupportImprovement',
              label: 'Software Support & Improvement',
              href: '/software/services/software-support-improvement',
            },
            { id: 'webApplications', label: 'Web Applications', href: '/software/services/web-applications' },
            { id: 'mobileApps', label: 'Mobile Apps', href: '/software/services/mobile-applications' },
            {
              id: 'aiAutomation',
              label: 'Business Systems & Automation',
              href: '/software/services/business-systems-automation',
            },
            {
              id: 'modernizationIntegrations',
              label: 'Modernization & Integrations',
              href: '/software/services/modernization-integrations',
            },
          ],
        },
        {
          id: 'company',
          title: 'Company',
          links: [
            { id: 'about', label: 'About SoftwareWOW', href: '/about' },
            { id: 'whyUs', label: 'Why Us', href: '/about/why-us' },
            { id: 'ourProcess', label: 'Our Process', href: '/software#process' },
            { id: 'superagency', label: 'WOW Superagency ↗', href: '/' },
          ],
        },
        {
          id: 'getStarted',
          title: 'Get Started',
          links: [
            { id: 'contact', label: 'Contact', href: '/contact' },
            { id: 'meet', label: 'Book a Meeting', href: '/meet' },
            { id: 'rfq', label: 'Request a Quote', href: '/quotation' },
          ],
        },
      ],
      'Start a Project',
    ),
    copyright: `© ${new Date().getFullYear()} SoftwareWOW. A brand by WOW Superagency.`,
  },
  wowMarketing: baseConfig(
    'wowMarketing',
    'WOW Marketing',
    'Brand, campaigns, and growth systems that help businesses get discovered and chosen.',
    [
      { id: 'services', label: 'Services', href: '/marketing#services' },
      { id: 'solutions', label: 'Solutions', href: '/marketing#solutions' },
      { id: 'caseStudies', label: 'Case Studies', href: '/marketing/case-study' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'services',
        title: 'Services',
        links: [
          { id: 'brand', label: 'Brand Strategy', href: '/marketing#services' },
          { id: 'campaigns', label: 'Campaigns', href: '/marketing#services' },
          { id: 'growth', label: 'Growth', href: '/marketing#services' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowDesign: baseConfig(
    'wowDesign',
    'WOW Design',
    'Product, brand, and experience design that makes digital feel premium and human.',
    [
      { id: 'services', label: 'Services', href: '/design#services' },
      { id: 'portfolio', label: 'Portfolio', href: '/design/case-study' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'services',
        title: 'Services',
        links: [
          {
            id: 'brandIdentityStrategy',
            label: 'Brand Identity & Strategy',
            href: '/design/services/brand-identity-strategy',
          },
          {
            id: 'graphicMarketingDesign',
            label: 'Graphic & Marketing Design',
            href: '/design/services/graphic-marketing-design',
          },
          {
            id: 'uiUxDigitalDesign',
            label: 'UI/UX & Digital Design',
            href: '/design/services/ui-ux-digital-design',
          },
          {
            id: 'videoMotionCreativeContent',
            label: 'Video, Motion & Creative',
            href: '/design/services/video-motion-creative-content',
          },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowIntelligence: baseConfig(
    'wowIntelligence',
    'WOW Intelligence',
    'AI assistants, analytics, and automation that sharpen decisions and reduce manual work.',
    [
      { id: 'aiSolutions', label: 'AI Solutions', href: '/intelligence#ai-solutions' },
      { id: 'useCases', label: 'Use Cases', href: '/intelligence#use-cases' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'solutions',
        title: 'Solutions',
        links: [
          {
            id: 'aiAssistantsChatbots',
            label: 'AI Assistants & Chatbots',
            href: wowIntelligenceMegaNavHref('aiAssistantsChatbots'),
          },
          {
            id: 'intelligentAutomation',
            label: 'Intelligent Automation',
            href: wowIntelligenceMegaNavHref('intelligentAutomation'),
          },
          {
            id: 'businessIntelligencePredictiveInsights',
            label: 'Business Intelligence & Predictive Insights',
            href: wowIntelligenceMegaNavHref('businessIntelligencePredictiveInsights'),
          },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
    'Talk to Intelligence',
  ),
  wowSocial: baseConfig(
    'wowSocial',
    'WOW Social',
    'Social strategy, content, and community systems that build presence and engagement.',
    [
      { id: 'services', label: 'Services', href: '/social#services' },
      { id: 'ourWork', label: 'Our Work', href: '/social/case-study' },
      { id: 'packages', label: 'Packages', href: '/packages/brand-authority' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'services',
        title: 'Services',
        links: [
          {
            id: 'strategy',
            label: 'Social Strategy',
            href: '/social/services/social-media-strategy-management',
          },
          {
            id: 'content',
            label: 'Content',
            href: '/social/services/social-influencer-content-creation',
          },
          {
            id: 'community',
            label: 'Community',
            href: '/social/services/paid-social-advertising-community-management',
          },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowAccelerate: baseConfig(
    'wowAccelerate',
    'WOW Accelerate',
    'Launch and growth systems that help startups and teams move from idea to market faster.',
    [
      { id: 'services', label: 'Services', href: '/accelerate#services' },
      { id: 'solutions', label: 'Solutions', href: '/accelerate#solutions' },
      { id: 'caseStudies', label: 'Case Studies', href: '/accelerate/case-study' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'programs',
        title: 'Programs',
        links: [
          { id: 'launch', label: 'Launch', href: '/accelerate#programs' },
          { id: 'growth', label: 'Growth', href: '/accelerate#programs' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowWebsites: baseConfig(
    'wowWebsites',
    'WOW Websites',
    'High-performing websites engineered for clarity, conversion, and continuous growth.',
    [
      { id: 'services', label: 'Services', href: '/websites#services' },
      { id: 'portfolio', label: 'Portfolio', href: '/websites/case-study' },
      { id: 'packages', label: 'Packages', href: '/packages/website-growth-engine' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'services',
        title: 'Services',
        links: [
          { id: 'build', label: 'Website Build', href: '/websites#services' },
          { id: 'growth', label: 'Website Growth', href: '/websites#services' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowImpact: baseConfig(
    'wowImpact',
    'WOW Impact',
    'Purpose-driven digital solutions that help organizations create measurable community impact.',
    [
      { id: 'services', label: 'Services', href: '/impact#services' },
      { id: 'successStories', label: 'Success Stories', href: '/impact/case-study' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'programs',
        title: 'Programs',
        links: [
          { id: 'community', label: 'Community', href: '/impact#programs' },
          { id: 'nonprofit', label: 'Nonprofit', href: '/impact#programs' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowHost: baseConfig(
    'wowHost',
    'WOW Host',
    'Reliable hosting, infrastructure, and support for modern digital products and platforms.',
    [
      { id: 'hosting', label: 'Hosting', href: '/host#services' },
      { id: 'domains', label: 'Domains', href: '/for-you/hosting-and-infrastructure' },
      { id: 'solutions', label: 'Solutions', href: '/host#solutions' },
      { id: 'support', label: 'Support', href: '/contact' },
    ],
    [
      {
        id: 'services',
        title: 'Services',
        links: [
          { id: 'hosting', label: 'Hosting', href: '/host#services' },
          { id: 'infra', label: 'Infrastructure', href: '/host#services' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowHub: baseConfig(
    'wowHub',
    'WOW Hub',
    'The connected workspace for clients, partners, and teams across the WOW ecosystem.',
    [
      { id: 'courses', label: 'Courses', href: '/hub#explore' },
      { id: 'programs', label: 'Programs', href: '/hub#programs' },
      { id: 'community', label: 'Community', href: '/hub#community' },
    ],
    [
      {
        id: 'product',
        title: 'Product',
        links: [
          { id: 'portal', label: 'Client Portal', href: '/clientportal' },
          { id: 'features', label: 'Features', href: '/hub#features' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
  wowEvents: baseConfig(
    'wowEvents',
    'WOW Events',
    'Experiences and events that bring brands, communities, and ideas together.',
    [
      { id: 'ourEvents', label: 'Our Events', href: '/events#experiences' },
      { id: 'pastEvents', label: 'Past Events', href: '/portfolio/recent' },
      { id: 'about', label: 'About', href: '/about' },
    ],
    [
      {
        id: 'eventPages',
        title: 'Event',
        links: [
          { id: 'conferences', label: 'Conferences & Summits', href: '/events/solutions/conferences-summits' },
          { id: 'launches', label: 'Brand & Product Launches', href: '/events/solutions/brand-product-launches' },
          { id: 'corporate', label: 'Corporate Experiences', href: '/events/solutions/corporate-experiences' },
          { id: 'networking', label: 'Networking & Community', href: '/events/solutions/networking-community' },
          { id: 'hybrid', label: 'Hybrid & Virtual Events', href: '/events/solutions/hybrid-virtual-events' },
        ],
      },
      {
        id: 'company',
        title: 'Company',
        links: [
          { id: 'about', label: 'About Superagency', href: '/about' },
          { id: 'locations', label: 'Locations', href: '/locations' },
        ],
      },
      {
        id: 'connect',
        title: 'Connect',
        links: [
          { id: 'contact', label: 'Contact', href: '/contact' },
          { id: 'meet', label: 'Book a Meeting', href: '/meet' },
        ],
      },
    ],
  ),
}

export function getDivisionSiteConfig(id: DivisionId): DivisionSiteConfig {
  return divisionSiteConfigs[id]
}
