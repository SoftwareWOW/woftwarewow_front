import type { Locale } from '@/i18n/config'

export type PageCopy = { title: string; description: string }

/** Search titles and descriptions for pages that have no SEO entry in Strapi. A Strapi entry always wins. */
const PAGE_COPY: Partial<Record<string, Record<Locale, PageCopy>>> = {
  '/services': {
    'en-US': {
      title: 'Services: Websites, Software, Marketing, Design & AI',
      description:
        'See what WOW Superagency can do for your business: websites, custom software, digital marketing, branding, AI automation, sales systems, social media and hosting from one team.',
    },
    'fr-CA': {
      title: 'Services : sites Web, logiciels, marketing, design et IA',
      description:
        "Découvrez ce que WOW Superagency peut faire pour votre entreprise : sites Web, logiciels sur mesure, marketing numérique, image de marque, automatisation par l'IA, ventes, médias sociaux et hébergement.",
    },
  },
  '/case-study': {
    'en-US': {
      title: 'Case Studies: Client Projects and Results',
      description:
        'Read how WOW Superagency solved real client challenges in branding, websites, software and marketing, from the first brief to the finished work.',
    },
    'fr-CA': {
      title: 'Études de cas : projets de nos clients',
      description:
        "Découvrez comment WOW Superagency a relevé les défis de ses clients en image de marque, sites Web, logiciels et marketing, du premier échange jusqu'au projet livré.",
    },
  },
  '/contact': {
    'en-US': {
      title: 'Contact Us',
      description:
        'Talk to WOW Superagency about a website, software, marketing or AI project. Send us a message or call +1 (833) 763-8969.',
    },
    'fr-CA': {
      title: 'Nous joindre',
      description:
        "Parlez à WOW Superagency de votre projet de site Web, de logiciel, de marketing ou d'IA. Écrivez-nous ou appelez au +1 833 763-8969.",
    },
  },
  '/faq': {
    'en-US': {
      title: 'Frequently Asked Questions',
      description:
        'What WOW Superagency does, which division to start with, how to request a quotation, how projects run, what services cost and how to reach support.',
    },
    'fr-CA': {
      title: 'Foire aux questions',
      description:
        'Ce que fait WOW Superagency, par quelle division commencer, comment demander une soumission, le déroulement des projets, les coûts et comment joindre le soutien.',
    },
  },
  '/team': {
    'en-US': {
      title: 'Team & Experts',
      description:
        'Meet the people behind WOW Superagency: the specialists in technology, design, marketing and strategy who work on your projects.',
    },
    'fr-CA': {
      title: 'Équipe et experts',
      description:
        "Rencontrez l'équipe de WOW Superagency : des spécialistes en technologie, en design, en marketing et en stratégie qui travaillent à vos projets.",
    },
  },
}

export function getPageCopy(path: string, locale: string): PageCopy | null {
  return PAGE_COPY[path]?.[locale as Locale] ?? null
}
