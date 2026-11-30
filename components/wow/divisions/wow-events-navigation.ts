import type { NavigationData } from '@/components/wow/nav/navigation-types'
import { wowEventsMegaNavHref } from '@/data/wowEventsMegaNavRoutes'

const panel = (
  title: string,
  description: string,
  includes: string[],
  ctaLabel = 'Learn more',
) => ({
  title,
  description,
  includes,
  ctaLabel,
  image: 'default' as const,
})

const link = (id: string, label: string, description: string) => ({
  id,
  label,
  description,
  type: 'link' as const,
  href: wowEventsMegaNavHref(id),
  detailPanel: id,
})

/** WOW Events mega-nav — Our Events and detail panels. */
export const wowEventsNavigation = {
  detailPanels: {
    default: panel(
      'Conferences & Summits',
      'Bring industry leaders together to exchange ideas, inspire innovation, and create opportunities.',
      [
        'Industry conferences',
        'Business & leadership summits',
        'Expert panels & discussions',
        'Educational sessions & workshops',
      ],
    ),
    ourEventsConferencesSummits: panel(
      'Conferences & Summits',
      'Bring industry leaders together to exchange ideas, inspire innovation, and create opportunities.',
      [
        'Industry conferences',
        'Business & leadership summits',
        'Expert panels & discussions',
        'Educational sessions & workshops',
      ],
    ),
    ourEventsBrandLaunches: panel(
      'Brand & Product Launches',
      'Celebrate bold ideas with memorable launches that capture attention and spark excitement.',
      [
        'Product unveiling events',
        'Brand launch experiences',
        'Media & press showcases',
        'Interactive product demonstrations',
      ],
    ),
    ourEventsCorporateExperiences: panel(
      'Corporate Experiences',
      'Create engaging corporate experiences that strengthen teams, celebrate milestones, and inspire collaboration.',
      [
        'Corporate gatherings',
        'Team-building experiences',
        'Company celebrations',
        'Employee engagement events',
      ],
    ),
    ourEventsNetworkingCommunity: panel(
      'Networking & Community',
      'Bring people together through meaningful gatherings that build relationships and strengthen communities.',
      [
        'Professional networking events',
        'Business community meetups',
        'Industry mixers & gatherings',
        'Community engagement activities',
      ],
    ),
    ourEventsHybridVirtual: panel(
      'Hybrid & Virtual Events',
      'Connect audiences everywhere with engaging digital experiences that bring people together.',
      [
        'Virtual conferences & summits',
        'Hybrid event experiences',
        'Live webinars & workshops',
        'Online networking sessions',
      ],
    ),
  },
  items: [
    {
      id: 'ourEvents',
      label: 'Our Events',
      navKind: 'menu' as const,
      desktop: {
        paddingX: 70,
        paddingY: 40,
        defaultSelection: 'ourEventsConferencesSummits',
        columns: [
          {
            id: 'ourEventsList',
            title: null,
            items: [
              link(
                'ourEventsConferencesSummits',
                'Conferences & Summits',
                'Big ideas. Meaningful connections.',
              ),
              link(
                'ourEventsBrandLaunches',
                'Brand & Product Launches',
                'Make every launch unforgettable.',
              ),
              link(
                'ourEventsCorporateExperiences',
                'Corporate Experiences',
                'Bring teams together. Inspire success.',
              ),
              link(
                'ourEventsNetworkingCommunity',
                'Networking & Community',
                'Connect people. Build communities.',
              ),
              link(
                'ourEventsHybridVirtual',
                'Hybrid & Virtual Events',
                'Connect audiences beyond boundaries.',
              ),
            ],
          },
        ],
      },
      mobile: {
        pages: [
          {
            id: 'ourEvents',
            title: 'Our Events',
            items: [
              {
                id: 'ourEventsConferencesSummits',
                label: 'Conferences & Summits',
                description: 'Big ideas. Meaningful connections.',
                href: wowEventsMegaNavHref('ourEventsConferencesSummits'),
              },
              {
                id: 'ourEventsBrandLaunches',
                label: 'Brand & Product Launches',
                description: 'Make every launch unforgettable.',
                href: wowEventsMegaNavHref('ourEventsBrandLaunches'),
              },
              {
                id: 'ourEventsCorporateExperiences',
                label: 'Corporate Experiences',
                description: 'Bring teams together. Inspire success.',
                href: wowEventsMegaNavHref('ourEventsCorporateExperiences'),
              },
              {
                id: 'ourEventsNetworkingCommunity',
                label: 'Networking & Community',
                description: 'Connect people. Build communities.',
                href: wowEventsMegaNavHref('ourEventsNetworkingCommunity'),
              },
              {
                id: 'ourEventsHybridVirtual',
                label: 'Hybrid & Virtual Events',
                description: 'Connect audiences beyond boundaries.',
                href: wowEventsMegaNavHref('ourEventsHybridVirtual'),
              },
            ],
          },
        ],
      },
    },
    {
      id: 'pastEvents',
      label: 'Past Events',
      navKind: 'link' as const,
      href: '/portfolio/recent',
      desktop: {
        paddingX: 70,
        paddingY: 40,
        defaultSelection: 'pastEvents',
        columns: [],
      },
      mobile: { pages: [] },
    },
    {
      id: 'about',
      label: 'About',
      navKind: 'link' as const,
      href: '/about',
      desktop: {
        paddingX: 70,
        paddingY: 40,
        defaultSelection: 'about',
        columns: [],
      },
      mobile: { pages: [] },
    },
  ],
} as unknown as NavigationData
