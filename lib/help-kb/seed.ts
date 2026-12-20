import type { HelpKbArticleType, HelpKbCategory, HelpKbTag } from '@/lib/help-kb/types'

export const HELP_KB_SEED_CATEGORIES: HelpKbCategory[] = [
  {
    slug: 'about-wow-superagency',
    name: 'About WOW Superagency',
    description: 'Our company, divisions, mission and business model.',
    icon: 'building-2',
    order: 1,
    isActive: true,
  },
  {
    slug: 'getting-started',
    name: 'Getting Started',
    description: 'Everything you need to start working with us.',
    icon: 'rocket',
    order: 2,
    isActive: true,
  },
  {
    slug: 'services-solutions',
    name: 'Services & Solutions',
    description: 'Explore our capabilities, services and business solutions.',
    icon: 'layers',
    order: 3,
    isActive: true,
  },
  {
    slug: 'industries',
    name: 'Industries',
    description: 'Discover the industries and markets we serve.',
    icon: 'factory',
    order: 4,
    isActive: true,
  },
  {
    slug: 'pricing-quotations',
    name: 'Pricing & Quotations',
    description: 'Understand pricing, packages and quotation requests.',
    icon: 'receipt',
    order: 5,
    isActive: true,
  },
  {
    slug: 'projects-delivery',
    name: 'Projects & Delivery',
    description: 'Learn about processes, timelines and project delivery.',
    icon: 'briefcase',
    order: 6,
    isActive: true,
  },
  {
    slug: 'accounts-billing',
    name: 'Accounts & Billing',
    description: 'Manage accounts, invoices, payments and subscriptions.',
    icon: 'wallet',
    order: 7,
    isActive: true,
  },
  {
    slug: 'technical-guides',
    name: 'Technical Guides',
    description: 'Access technical documentation and troubleshooting guides.',
    icon: 'book-open',
    order: 8,
    isActive: true,
  },
  {
    slug: 'customer-support',
    name: 'Customer Support',
    description: 'Learn how to access assistance and resolve issues.',
    icon: 'headphones',
    order: 9,
    isActive: true,
  },
]

export const HELP_KB_SEED_ARTICLE_TYPES: HelpKbArticleType[] = [
  { slug: 'business-information', name: 'Business Information', order: 1, isActive: true },
  { slug: 'frequently-asked-question', name: 'Frequently Asked Question', order: 2, isActive: true },
  { slug: 'how-to-guide', name: 'How-to Guide', order: 3, isActive: true },
  { slug: 'service-documentation', name: 'Service Documentation', order: 4, isActive: true },
  { slug: 'technical-documentation', name: 'Technical Documentation', order: 5, isActive: true },
  { slug: 'troubleshooting', name: 'Troubleshooting', order: 6, isActive: true },
  { slug: 'policy-terms', name: 'Policy & Terms', order: 7, isActive: true },
]

export const HELP_KB_SEED_TAGS: HelpKbTag[] = [
  { slug: 'about', name: 'About', isActive: true },
  { slug: 'getting-started', name: 'Getting started', isActive: true },
  { slug: 'faq', name: 'FAQ', isActive: true },
  { slug: 'support', name: 'Support', isActive: true },
  { slug: 'tickets', name: 'Tickets', isActive: true },
  { slug: 'rfq', name: 'RFQ', isActive: true },
  { slug: 'pricing', name: 'Pricing', isActive: true },
]
