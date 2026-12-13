/**
 * AUTO-GENERATED — do not edit. Run backend: npx tsx scripts/generate-division-nav-apis.ts
 */

export type NavKind = 'svc' | 'sol' | 'uc';

export type DivisionNavImageSlot = {
  attributePath: string;
  fieldName: string;
  adminLabel: string;
  sectionKey: string;
  index: number;
  staticFallback: string;
  contentPath: string;
};

export type DivisionNavSectionDef = {
  attributeName: string;
  componentDisplayName: string;
  componentUid: string;
  sectionKey: string;
  contentMode: 'imageSlots';
  slots: readonly DivisionNavImageSlot[];
  legacySlots: readonly DivisionNavImageSlot[];
};

export type DivisionNavPageDef = {
  pageId: string;
  divisionId: string;
  apiSlug: string;
  kind: NavKind;
  pageSlug: string;
  routeSegment: string;
  path: string;
  adminLabel: string;
  apiName: string;
  sections: readonly DivisionNavSectionDef[];
};

export const DIVISION_NAV_PAGE_DEFS: readonly DivisionNavPageDef[] = [
  {
    "pageId": "accelerate.services.appointment-setting-outreach",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "appointment-setting-outreach",
    "routeSegment": "accelerate",
    "path": "services/appointment-setting-outreach",
    "adminLabel": "WOW Accelerate / Appointment Setting Outreach",
    "apiName": "wowaccelerate-svc-appointment-setting-outreach-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-appointment-setting-outreach-hero",
        "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.hero",
            "index": 2,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "hero.images[2]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatMattersMost",
        "componentDisplayName": "What Matters Most",
        "componentUid": "division-nav.wowaccelerate-svc-appointment-setting-outreach-what-matters-most",
        "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.whatMattersMost",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatMattersMost.image1",
            "fieldName": "image1",
            "adminLabel": "What Matters Most — image 1",
            "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.whatMattersMost",
            "index": 0,
            "staticFallback": "/images/wow/nav/cards/pexels-pixabay-35208 1.png",
            "contentPath": "whatMattersMost.image"
          },
          {
            "attributePath": "whatMattersMost.image2",
            "fieldName": "image2",
            "adminLabel": "What Matters Most — image 2",
            "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.whatMattersMost",
            "index": 1,
            "staticFallback": "/images/wow/nav/cards/pexels-polina-tankilevitch-5386217 1.png",
            "contentPath": "component:WhatMattersMost.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "clientJourney",
        "componentDisplayName": "Client Journey",
        "componentUid": "division-nav.wowaccelerate-svc-appointment-setting-outreach-client-journey",
        "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.clientJourney",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "clientJourney.image1",
            "fieldName": "image1",
            "adminLabel": "Client Journey — image 1",
            "sectionKey": "wowaccelerate.nav.svc.appointment-setting-outreach.clientJourney",
            "index": 0,
            "staticFallback": "/images/wow/locations/landmarks/UK.png",
            "contentPath": "clientJourney.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.services.crm-setup-optimization",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "crm-setup-optimization",
    "routeSegment": "accelerate",
    "path": "services/crm-setup-optimization",
    "adminLabel": "WOW Accelerate / Crm Setup Optimization",
    "apiName": "wowaccelerate-svc-crm-setup-optimization-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-crm-setup-optimization-hero",
        "sectionKey": "wowaccelerate.nav.svc.crm-setup-optimization.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.crm-setup-optimization.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Accelerate%202.svg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.crm-setup-optimization.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Intelligence%202.svg",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.svc.crm-setup-optimization.hero",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[2]"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowaccelerate.nav.svc.crm-setup-optimization.hero",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital%20transofrmation%202.svg",
            "contentPath": "hero.images[3]"
          },
          {
            "attributePath": "hero.image5",
            "fieldName": "image5",
            "adminLabel": "Hero — image 5",
            "sectionKey": "wowaccelerate.nav.svc.crm-setup-optimization.hero",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20Automation%203.svg",
            "contentPath": "hero.images[4]"
          },
          {
            "attributePath": "hero.image6",
            "fieldName": "image6",
            "adminLabel": "Hero — image 6",
            "sectionKey": "wowaccelerate.nav.svc.crm-setup-optimization.hero",
            "index": 5,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "hero.images[5]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.services.lead-generation",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "lead-generation",
    "routeSegment": "accelerate",
    "path": "services/lead-generation",
    "adminLabel": "WOW Accelerate / Lead Generation",
    "apiName": "wowaccelerate-svc-lead-generation-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-lead-generation-hero",
        "sectionKey": "wowaccelerate.nav.svc.lead-generation.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.lead-generation.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.lead-generation.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/sales-hero-1.jpg",
            "contentPath": "component:SalesRevenueHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.svc.lead-generation.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/sales-hero-2.jpg",
            "contentPath": "component:SalesRevenueHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.services.lead-qualification-nurturing",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "lead-qualification-nurturing",
    "routeSegment": "accelerate",
    "path": "services/lead-qualification-nurturing",
    "adminLabel": "WOW Accelerate / Lead Qualification Nurturing",
    "apiName": "wowaccelerate-svc-lead-qualification-nurturing-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-lead-qualification-nurturing-hero",
        "sectionKey": "wowaccelerate.nav.svc.lead-qualification-nurturing.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.lead-qualification-nurturing.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.lead-qualification-nurturing.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/career/team",
            "contentPath": "component:MarketingGrowthHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.svc.lead-qualification-nurturing.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/video-img.png",
            "contentPath": "component:MarketingGrowthHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.services.sales-analytics-reporting",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "sales-analytics-reporting",
    "routeSegment": "accelerate",
    "path": "services/sales-analytics-reporting",
    "adminLabel": "WOW Accelerate / Sales Analytics Reporting",
    "apiName": "wowaccelerate-svc-sales-analytics-reporting-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-sales-analytics-reporting-hero",
        "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.hero",
            "index": 1,
            "staticFallback": "/images/wow/hero-banner.jpg",
            "contentPath": "component:StrategyHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "builtAroundYourBusiness",
        "componentDisplayName": "Built Around Your Business",
        "componentUid": "division-nav.wowaccelerate-svc-sales-analytics-reporting-built-around-your-business",
        "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.builtAroundYourBusiness",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "builtAroundYourBusiness.image1",
            "fieldName": "image1",
            "adminLabel": "Built Around Your Business — image 1",
            "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.builtAroundYourBusiness",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "builtAroundYourBusiness.image"
          },
          {
            "attributePath": "builtAroundYourBusiness.image2",
            "fieldName": "image2",
            "adminLabel": "Built Around Your Business — image 2",
            "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.builtAroundYourBusiness",
            "index": 1,
            "staticFallback": "/images/home-5/why-rivor.png",
            "contentPath": "component:BuiltAroundYourBusiness.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "strategyPlaybooks",
        "componentDisplayName": "Strategy Playbooks",
        "componentUid": "division-nav.wowaccelerate-svc-sales-analytics-reporting-strategy-playbooks",
        "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.strategyPlaybooks",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "strategyPlaybooks.image1",
            "fieldName": "image1",
            "adminLabel": "Strategy Playbooks — image 1",
            "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.strategyPlaybooks",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "component:StrategyPlaybooks.tsx"
          },
          {
            "attributePath": "strategyPlaybooks.image2",
            "fieldName": "image2",
            "adminLabel": "Strategy Playbooks — image 2",
            "sectionKey": "wowaccelerate.nav.svc.sales-analytics-reporting.strategyPlaybooks",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "component:StrategyPlaybooks.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.services.sales-automation",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "sales-automation",
    "routeSegment": "accelerate",
    "path": "services/sales-automation",
    "adminLabel": "WOW Accelerate / Sales Automation",
    "apiName": "wowaccelerate-svc-sales-automation-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-sales-automation-hero",
        "sectionKey": "wowaccelerate.nav.svc.sales-automation.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.sales-automation.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20Automation%203.svg",
            "contentPath": "component:AiAutomationHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.sales-automation.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Intelligence%202.svg",
            "contentPath": "component:AiAutomationHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.svc.sales-automation.hero",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:AiAutomationHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.services.sales-funnel-development",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "sales-funnel-development",
    "routeSegment": "accelerate",
    "path": "services/sales-funnel-development",
    "adminLabel": "WOW Accelerate / Sales Funnel Development",
    "apiName": "wowaccelerate-svc-sales-funnel-development-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-sales-funnel-development-hero",
        "sectionKey": "wowaccelerate.nav.svc.sales-funnel-development.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.sales-funnel-development.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.sales-funnel-development.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.svc.sales-funnel-development.hero",
            "index": 2,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "hero.images[2]"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowaccelerate.nav.svc.sales-funnel-development.hero",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Sales%20Acceleration%203.svg",
            "contentPath": "hero.images[3]"
          },
          {
            "attributePath": "hero.image5",
            "fieldName": "image5",
            "adminLabel": "Hero — image 5",
            "sectionKey": "wowaccelerate.nav.svc.sales-funnel-development.hero",
            "index": 4,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[4]"
          },
          {
            "attributePath": "hero.image6",
            "fieldName": "image6",
            "adminLabel": "Hero — image 6",
            "sectionKey": "wowaccelerate.nav.svc.sales-funnel-development.hero",
            "index": 5,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[5]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.services.sales-process-optimization",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "svc",
    "pageSlug": "sales-process-optimization",
    "routeSegment": "accelerate",
    "path": "services/sales-process-optimization",
    "adminLabel": "WOW Accelerate / Sales Process Optimization",
    "apiName": "wowaccelerate-svc-sales-process-optimization-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-svc-sales-process-optimization-hero",
        "sectionKey": "wowaccelerate.nav.svc.sales-process-optimization.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.svc.sales-process-optimization.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.svc.sales-process-optimization.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/sales-hero-1.jpg",
            "contentPath": "component:SalesRevenueHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.svc.sales-process-optimization.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/sales-hero-2.jpg",
            "contentPath": "component:SalesRevenueHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.solutions.crm-sales-systems",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "sol",
    "pageSlug": "crm-sales-systems",
    "routeSegment": "accelerate",
    "path": "solutions/crm-sales-systems",
    "adminLabel": "WOW Accelerate / Crm Sales Systems",
    "apiName": "wowaccelerate-sol-crm-sales-systems-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-sol-crm-sales-systems-hero",
        "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Intelligence%202.svg",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Accelerate%202.svg",
            "contentPath": "hero.images[2]"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 3,
            "staticFallback": "/images/wow/Hero/Growth/image%20(2).png",
            "contentPath": "hero.images[3]"
          },
          {
            "attributePath": "hero.image5",
            "fieldName": "image5",
            "adminLabel": "Hero — image 5",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:SoftwareTechHero.tsx"
          },
          {
            "attributePath": "hero.image6",
            "fieldName": "image6",
            "adminLabel": "Hero — image 6",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 5,
            "staticFallback": "/images/wow/LandingPageNaveBare/Intelligence%202.svg",
            "contentPath": "component:SoftwareTechHero.tsx"
          },
          {
            "attributePath": "hero.image7",
            "fieldName": "image7",
            "adminLabel": "Hero — image 7",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 6,
            "staticFallback": "/images/wow/LandingPageNaveBare/Accelerate%202.svg",
            "contentPath": "component:SoftwareTechHero.tsx"
          },
          {
            "attributePath": "hero.image8",
            "fieldName": "image8",
            "adminLabel": "Hero — image 8",
            "sectionKey": "wowaccelerate.nav.sol.crm-sales-systems.hero",
            "index": 7,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "component:SoftwareTechHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.solutions.lead-generation-outbound",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "sol",
    "pageSlug": "lead-generation-outbound",
    "routeSegment": "accelerate",
    "path": "solutions/lead-generation-outbound",
    "adminLabel": "WOW Accelerate / Lead Generation Outbound",
    "apiName": "wowaccelerate-sol-lead-generation-outbound-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-sol-lead-generation-outbound-hero",
        "sectionKey": "wowaccelerate.nav.sol.lead-generation-outbound.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.sol.lead-generation-outbound.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Sales%20Acceleration%203.svg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.solutions.sales-automation-enablement",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "sol",
    "pageSlug": "sales-automation-enablement",
    "routeSegment": "accelerate",
    "path": "solutions/sales-automation-enablement",
    "adminLabel": "WOW Accelerate / Sales Automation Enablement",
    "apiName": "wowaccelerate-sol-sales-automation-enablement-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-sol-sales-automation-enablement-hero",
        "sectionKey": "wowaccelerate.nav.sol.sales-automation-enablement.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.sol.sales-automation-enablement.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Accelerate%202.svg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "accelerate.solutions.sales-funnels-conversion",
    "divisionId": "wowAccelerate",
    "apiSlug": "wowaccelerate",
    "kind": "sol",
    "pageSlug": "sales-funnels-conversion",
    "routeSegment": "accelerate",
    "path": "solutions/sales-funnels-conversion",
    "adminLabel": "WOW Accelerate / Sales Funnels Conversion",
    "apiName": "wowaccelerate-sol-sales-funnels-conversion-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowaccelerate-sol-sales-funnels-conversion-hero",
        "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "builtForGrowth",
        "componentDisplayName": "Built For Growth",
        "componentUid": "division-nav.wowaccelerate-sol-sales-funnels-conversion-built-for-growth",
        "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.builtForGrowth",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "builtForGrowth.image1",
            "fieldName": "image1",
            "adminLabel": "Built For Growth — image 1",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.builtForGrowth",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "builtForGrowth.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "growthPieces",
        "componentDisplayName": "Growth Pieces",
        "componentUid": "division-nav.wowaccelerate-sol-sales-funnels-conversion-growth-pieces",
        "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.growthPieces",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "growthPieces.image1",
            "fieldName": "image1",
            "adminLabel": "Growth Pieces — image 1",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.growthPieces",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Sales%20Acceleration%203.svg",
            "contentPath": "growthPieces.items[0].image"
          },
          {
            "attributePath": "growthPieces.image2",
            "fieldName": "image2",
            "adminLabel": "Growth Pieces — image 2",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.growthPieces",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "growthPieces.items[1].image"
          },
          {
            "attributePath": "growthPieces.image3",
            "fieldName": "image3",
            "adminLabel": "Growth Pieces — image 3",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.growthPieces",
            "index": 2,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "growthPieces.items[2].image"
          },
          {
            "attributePath": "growthPieces.image4",
            "fieldName": "image4",
            "adminLabel": "Growth Pieces — image 4",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.growthPieces",
            "index": 3,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "growthPieces.items[3].image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "connectedGrowth",
        "componentDisplayName": "Connected Growth",
        "componentUid": "division-nav.wowaccelerate-sol-sales-funnels-conversion-connected-growth",
        "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.connectedGrowth",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "connectedGrowth.image1",
            "fieldName": "image1",
            "adminLabel": "Connected Growth — image 1",
            "sectionKey": "wowaccelerate.nav.sol.sales-funnels-conversion.connectedGrowth",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Accelerate.jpg",
            "contentPath": "connectedGrowth.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "design.services.brand-identity-strategy",
    "divisionId": "wowDesign",
    "apiSlug": "wowdesign",
    "kind": "svc",
    "pageSlug": "brand-identity-strategy",
    "routeSegment": "design",
    "path": "services/brand-identity-strategy",
    "adminLabel": "WOW Design / Brand Identity Strategy",
    "apiName": "wowdesign-svc-brand-identity-strategy-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowdesign-svc-brand-identity-strategy-hero",
        "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.hero",
            "index": 0,
            "staticFallback": "/images/hero-img/video-img.png",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "brandExperience",
        "componentDisplayName": "Brand experience",
        "componentUid": "division-nav.wowdesign-svc-brand-identity-strategy-brand-experience",
        "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.brandExperience",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "brandExperience.coverImage1",
            "fieldName": "coverImage1",
            "adminLabel": "Brand experience — cover Image 1",
            "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.brandExperience",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "brandExperience.topics[0].coverImage"
          },
          {
            "attributePath": "brandExperience.coverImage2",
            "fieldName": "coverImage2",
            "adminLabel": "Brand experience — cover Image 2",
            "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.brandExperience",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "brandExperience.topics[1].coverImage"
          },
          {
            "attributePath": "brandExperience.coverImage3",
            "fieldName": "coverImage3",
            "adminLabel": "Brand experience — cover Image 3",
            "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.brandExperience",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "brandExperience.topics[2].coverImage"
          },
          {
            "attributePath": "brandExperience.coverImage4",
            "fieldName": "coverImage4",
            "adminLabel": "Brand experience — cover Image 4",
            "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.brandExperience",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "brandExperience.topics[3].coverImage"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowdesign-svc-brand-identity-strategy-our-work",
        "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowdesign.nav.svc.brand-identity-strategy.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/InityInc.png",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "design.services.graphic-marketing-design",
    "divisionId": "wowDesign",
    "apiSlug": "wowdesign",
    "kind": "svc",
    "pageSlug": "graphic-marketing-design",
    "routeSegment": "design",
    "path": "services/graphic-marketing-design",
    "adminLabel": "WOW Design / Graphic Marketing Design",
    "apiName": "wowdesign-svc-graphic-marketing-design-page",
    "sections": [
      {
        "attributeName": "creativeGallery",
        "componentDisplayName": "Creative gallery",
        "componentUid": "division-nav.wowdesign-svc-graphic-marketing-design-creative-gallery",
        "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.creativeGallery",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "creativeGallery.image1",
            "fieldName": "image1",
            "adminLabel": "Creative gallery — image 1",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.creativeGallery",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Marketing%20%26%20Growth.svg",
            "contentPath": "creativeGallery.images[0]"
          },
          {
            "attributePath": "creativeGallery.image2",
            "fieldName": "image2",
            "adminLabel": "Creative gallery — image 2",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.creativeGallery",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "creativeGallery.images[1]"
          },
          {
            "attributePath": "creativeGallery.image3",
            "fieldName": "image3",
            "adminLabel": "Creative gallery — image 3",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.creativeGallery",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "creativeGallery.images[2]"
          },
          {
            "attributePath": "creativeGallery.image4",
            "fieldName": "image4",
            "adminLabel": "Creative gallery — image 4",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.creativeGallery",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "creativeGallery.images[3]"
          },
          {
            "attributePath": "creativeGallery.image5",
            "fieldName": "image5",
            "adminLabel": "Creative gallery — image 5",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.creativeGallery",
            "index": 4,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "creativeGallery.images[4]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "designShowcaseGallery",
        "componentDisplayName": "Design showcase gallery",
        "componentUid": "division-nav.wowdesign-svc-graphic-marketing-design-design-showcase-gallery",
        "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.designShowcaseGallery",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "designShowcaseGallery.image1",
            "fieldName": "image1",
            "adminLabel": "Design showcase gallery — image 1",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.designShowcaseGallery",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Marketing%20%26%20Growth.svg",
            "contentPath": "designShowcaseGallery.images[0]"
          },
          {
            "attributePath": "designShowcaseGallery.image2",
            "fieldName": "image2",
            "adminLabel": "Design showcase gallery — image 2",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.designShowcaseGallery",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "designShowcaseGallery.images[1]"
          },
          {
            "attributePath": "designShowcaseGallery.image3",
            "fieldName": "image3",
            "adminLabel": "Design showcase gallery — image 3",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.designShowcaseGallery",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "designShowcaseGallery.images[2]"
          },
          {
            "attributePath": "designShowcaseGallery.image4",
            "fieldName": "image4",
            "adminLabel": "Design showcase gallery — image 4",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.designShowcaseGallery",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "designShowcaseGallery.images[3]"
          },
          {
            "attributePath": "designShowcaseGallery.image5",
            "fieldName": "image5",
            "adminLabel": "Design showcase gallery — image 5",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.designShowcaseGallery",
            "index": 4,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "designShowcaseGallery.images[4]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowdesign-svc-graphic-marketing-design-our-work",
        "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowdesign.nav.svc.graphic-marketing-design.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/yodoner.png",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "design.services.ui-ux-digital-design",
    "divisionId": "wowDesign",
    "apiSlug": "wowdesign",
    "kind": "svc",
    "pageSlug": "ui-ux-digital-design",
    "routeSegment": "design",
    "path": "services/ui-ux-digital-design",
    "adminLabel": "WOW Design / Ui Ux Digital Design",
    "apiName": "wowdesign-svc-ui-ux-digital-design-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowdesign-svc-ui-ux-digital-design-hero",
        "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "platformPresence",
        "componentDisplayName": "Platform Presence",
        "componentUid": "division-nav.wowdesign-svc-ui-ux-digital-design-platform-presence",
        "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.platformPresence",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "platformPresence.image1",
            "fieldName": "image1",
            "adminLabel": "Platform Presence — image 1",
            "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.platformPresence",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/ux-graphic-designer-planning-application-process-d-2026-03-11-00-50-35-utc%202.svg",
            "contentPath": "platformPresence.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "designedAroundPeople",
        "componentDisplayName": "Designed Around People",
        "componentUid": "division-nav.wowdesign-svc-ui-ux-digital-design-designed-around-people",
        "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.designedAroundPeople",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "designedAroundPeople.image1",
            "fieldName": "image1",
            "adminLabel": "Designed Around People — image 1",
            "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.designedAroundPeople",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Branding%20%26%20Creative%202.svg",
            "contentPath": "designedAroundPeople.collageImage"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowdesign-svc-ui-ux-digital-design-our-work",
        "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowdesign.nav.svc.ui-ux-digital-design.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/smartek.png",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "design.services.video-motion-creative-content",
    "divisionId": "wowDesign",
    "apiSlug": "wowdesign",
    "kind": "svc",
    "pageSlug": "video-motion-creative-content",
    "routeSegment": "design",
    "path": "services/video-motion-creative-content",
    "adminLabel": "WOW Design / Video Motion Creative Content",
    "apiName": "wowdesign-svc-video-motion-creative-content-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowdesign-svc-video-motion-creative-content-hero",
        "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCreate",
        "componentDisplayName": "What We Create",
        "componentUid": "division-nav.wowdesign-svc-video-motion-creative-content-what-we-create",
        "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.whatWeCreate",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCreate.image1",
            "fieldName": "image1",
            "adminLabel": "What We Create — image 1",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.whatWeCreate",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "whatWeCreate.items[0].image"
          },
          {
            "attributePath": "whatWeCreate.image2",
            "fieldName": "image2",
            "adminLabel": "What We Create — image 2",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.whatWeCreate",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "whatWeCreate.items[1].image"
          },
          {
            "attributePath": "whatWeCreate.image3",
            "fieldName": "image3",
            "adminLabel": "What We Create — image 3",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.whatWeCreate",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/DSCF0537.jpg",
            "contentPath": "whatWeCreate.items[2].image"
          },
          {
            "attributePath": "whatWeCreate.image4",
            "fieldName": "image4",
            "adminLabel": "What We Create — image 4",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.whatWeCreate",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Events (1).jpg",
            "contentPath": "whatWeCreate.items[3].image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "powerOfMotion",
        "componentDisplayName": "Power Of Motion",
        "componentUid": "division-nav.wowdesign-svc-video-motion-creative-content-power-of-motion",
        "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.powerOfMotion",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "powerOfMotion.image1",
            "fieldName": "image1",
            "adminLabel": "Power Of Motion — image 1",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.powerOfMotion",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "powerOfMotion.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowdesign-svc-video-motion-creative-content-our-work",
        "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowdesign.nav.svc.video-motion-creative-content.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/yodoner.png",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "events.solutions.brand-product-launches",
    "divisionId": "wowEvents",
    "apiSlug": "wowevents",
    "kind": "sol",
    "pageSlug": "brand-product-launches",
    "routeSegment": "events",
    "path": "solutions/brand-product-launches",
    "adminLabel": "WOW Events / Brand Product Launches",
    "apiName": "wowevents-sol-brand-product-launches-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowevents-sol-brand-product-launches-hero",
        "sectionKey": "wowevents.nav.sol.brand-product-launches.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowevents.nav.sol.brand-product-launches.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "hero.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCreate",
        "componentDisplayName": "What We Create",
        "componentUid": "division-nav.wowevents-sol-brand-product-launches-what-we-create",
        "sectionKey": "wowevents.nav.sol.brand-product-launches.whatWeCreate",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCreate.image1",
            "fieldName": "image1",
            "adminLabel": "What We Create — image 1",
            "sectionKey": "wowevents.nav.sol.brand-product-launches.whatWeCreate",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "whatWeCreate.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "events.solutions.conferences-summits",
    "divisionId": "wowEvents",
    "apiSlug": "wowevents",
    "kind": "sol",
    "pageSlug": "conferences-summits",
    "routeSegment": "events",
    "path": "solutions/conferences-summits",
    "adminLabel": "WOW Events / Conferences Summits",
    "apiName": "wowevents-sol-conferences-summits-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowevents-sol-conferences-summits-hero",
        "sectionKey": "wowevents.nav.sol.conferences-summits.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowevents.nav.sol.conferences-summits.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "hero.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "events.solutions.corporate-experiences",
    "divisionId": "wowEvents",
    "apiSlug": "wowevents",
    "kind": "sol",
    "pageSlug": "corporate-experiences",
    "routeSegment": "events",
    "path": "solutions/corporate-experiences",
    "adminLabel": "WOW Events / Corporate Experiences",
    "apiName": "wowevents-sol-corporate-experiences-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowevents-sol-corporate-experiences-hero",
        "sectionKey": "wowevents.nav.sol.corporate-experiences.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowevents.nav.sol.corporate-experiences.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowevents.nav.sol.corporate-experiences.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Events (1).jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "peopleAdvantage",
        "componentDisplayName": "People Advantage",
        "componentUid": "division-nav.wowevents-sol-corporate-experiences-people-advantage",
        "sectionKey": "wowevents.nav.sol.corporate-experiences.peopleAdvantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "peopleAdvantage.image1",
            "fieldName": "image1",
            "adminLabel": "People Advantage — image 1",
            "sectionKey": "wowevents.nav.sol.corporate-experiences.peopleAdvantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "peopleAdvantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "events.solutions.hybrid-virtual-events",
    "divisionId": "wowEvents",
    "apiSlug": "wowevents",
    "kind": "sol",
    "pageSlug": "hybrid-virtual-events",
    "routeSegment": "events",
    "path": "solutions/hybrid-virtual-events",
    "adminLabel": "WOW Events / Hybrid Virtual Events",
    "apiName": "wowevents-sol-hybrid-virtual-events-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowevents-sol-hybrid-virtual-events-hero",
        "sectionKey": "wowevents.nav.sol.hybrid-virtual-events.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowevents.nav.sol.hybrid-virtual-events.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCreate",
        "componentDisplayName": "What We Create",
        "componentUid": "division-nav.wowevents-sol-hybrid-virtual-events-what-we-create",
        "sectionKey": "wowevents.nav.sol.hybrid-virtual-events.whatWeCreate",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCreate.image1",
            "fieldName": "image1",
            "adminLabel": "What We Create — image 1",
            "sectionKey": "wowevents.nav.sol.hybrid-virtual-events.whatWeCreate",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "whatWeCreate.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "events.solutions.networking-community",
    "divisionId": "wowEvents",
    "apiSlug": "wowevents",
    "kind": "sol",
    "pageSlug": "networking-community",
    "routeSegment": "events",
    "path": "solutions/networking-community",
    "adminLabel": "WOW Events / Networking Community",
    "apiName": "wowevents-sol-networking-community-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowevents-sol-networking-community-hero",
        "sectionKey": "wowevents.nav.sol.networking-community.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowevents.nav.sol.networking-community.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowevents.nav.sol.networking-community.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "component:NetworkingCommunityHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "connectionAdvantage",
        "componentDisplayName": "Connection Advantage",
        "componentUid": "division-nav.wowevents-sol-networking-community-connection-advantage",
        "sectionKey": "wowevents.nav.sol.networking-community.connectionAdvantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "connectionAdvantage.image1",
            "fieldName": "image1",
            "adminLabel": "Connection Advantage — image 1",
            "sectionKey": "wowevents.nav.sol.networking-community.connectionAdvantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "connectionAdvantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "host.services.cloud-hosting",
    "divisionId": "wowHost",
    "apiSlug": "wowhost",
    "kind": "svc",
    "pageSlug": "cloud-hosting",
    "routeSegment": "host",
    "path": "services/cloud-hosting",
    "adminLabel": "WOW Host / Cloud Hosting",
    "apiName": "wowhost-svc-cloud-hosting-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhost-svc-cloud-hosting-hero",
        "sectionKey": "wowhost.nav.svc.cloud-hosting.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhost.nav.svc.cloud-hosting.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowhost-svc-cloud-hosting-advantage",
        "sectionKey": "wowhost.nav.svc.cloud-hosting.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowhost.nav.svc.cloud-hosting.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "advantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "host.services.dedicated-servers",
    "divisionId": "wowHost",
    "apiSlug": "wowhost",
    "kind": "svc",
    "pageSlug": "dedicated-servers",
    "routeSegment": "host",
    "path": "services/dedicated-servers",
    "adminLabel": "WOW Host / Dedicated Servers",
    "apiName": "wowhost-svc-dedicated-servers-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhost-svc-dedicated-servers-hero",
        "sectionKey": "wowhost.nav.svc.dedicated-servers.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhost.nav.svc.dedicated-servers.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowhost-svc-dedicated-servers-advantage",
        "sectionKey": "wowhost.nav.svc.dedicated-servers.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowhost.nav.svc.dedicated-servers.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "advantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "host.services.shared-web-hosting",
    "divisionId": "wowHost",
    "apiSlug": "wowhost",
    "kind": "svc",
    "pageSlug": "shared-web-hosting",
    "routeSegment": "host",
    "path": "services/shared-web-hosting",
    "adminLabel": "WOW Host / Shared Web Hosting",
    "apiName": "wowhost-svc-shared-web-hosting-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhost-svc-shared-web-hosting-hero",
        "sectionKey": "wowhost.nav.svc.shared-web-hosting.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhost.nav.svc.shared-web-hosting.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowhost-svc-shared-web-hosting-advantage",
        "sectionKey": "wowhost.nav.svc.shared-web-hosting.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowhost.nav.svc.shared-web-hosting.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Education.jpg",
            "contentPath": "advantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "host.services.vps-hosting",
    "divisionId": "wowHost",
    "apiSlug": "wowhost",
    "kind": "svc",
    "pageSlug": "vps-hosting",
    "routeSegment": "host",
    "path": "services/vps-hosting",
    "adminLabel": "WOW Host / Vps Hosting",
    "apiName": "wowhost-svc-vps-hosting-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhost-svc-vps-hosting-hero",
        "sectionKey": "wowhost.nav.svc.vps-hosting.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhost.nav.svc.vps-hosting.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "host.solutions.professional-email-for-your-business",
    "divisionId": "wowHost",
    "apiSlug": "wowhost",
    "kind": "sol",
    "pageSlug": "professional-email-for-your-business",
    "routeSegment": "host",
    "path": "solutions/professional-email-for-your-business",
    "adminLabel": "WOW Host / Professional Email For Your Business",
    "apiName": "wowhost-sol-professional-email-for-your-business-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhost-sol-professional-email-for-your-business-hero",
        "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "component:ProfessionalEmailHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowhost-sol-professional-email-for-your-business-advantage",
        "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Education.jpg",
            "contentPath": "advantage.items[0].image"
          },
          {
            "attributePath": "advantage.image2",
            "fieldName": "image2",
            "adminLabel": "Advantage — image 2",
            "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.advantage",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "advantage.items[1].image"
          },
          {
            "attributePath": "advantage.image3",
            "fieldName": "image3",
            "adminLabel": "Advantage — image 3",
            "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.advantage",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/DSCF0537.jpg",
            "contentPath": "advantage.items[2].image"
          },
          {
            "attributePath": "advantage.image4",
            "fieldName": "image4",
            "adminLabel": "Advantage — image 4",
            "sectionKey": "wowhost.nav.sol.professional-email-for-your-business.advantage",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Intelligence.jpg",
            "contentPath": "advantage.items[3].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "host.solutions.protect-what-keeps-you-online",
    "divisionId": "wowHost",
    "apiSlug": "wowhost",
    "kind": "sol",
    "pageSlug": "protect-what-keeps-you-online",
    "routeSegment": "host",
    "path": "solutions/protect-what-keeps-you-online",
    "adminLabel": "WOW Host / Protect What Keeps You Online",
    "apiName": "wowhost-sol-protect-what-keeps-you-online-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhost-sol-protect-what-keeps-you-online-hero",
        "sectionKey": "wowhost.nav.sol.protect-what-keeps-you-online.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhost.nav.sol.protect-what-keeps-you-online.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowhost-sol-protect-what-keeps-you-online-advantage",
        "sectionKey": "wowhost.nav.sol.protect-what-keeps-you-online.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowhost.nav.sol.protect-what-keeps-you-online.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "advantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "host.solutions.your-name-your-digital-identity",
    "divisionId": "wowHost",
    "apiSlug": "wowhost",
    "kind": "sol",
    "pageSlug": "your-name-your-digital-identity",
    "routeSegment": "host",
    "path": "solutions/your-name-your-digital-identity",
    "adminLabel": "WOW Host / Your Name Your Digital Identity",
    "apiName": "wowhost-sol-your-name-your-digital-identity-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhost-sol-your-name-your-digital-identity-hero",
        "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 0,
            "staticFallback": "/images/wow/locations/landmarks/Rome.png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 1,
            "staticFallback": "/images/wow/locations/landmarks/Paros.png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 2,
            "staticFallback": "/images/wow/locations/landmarks/NYC.png",
            "contentPath": "hero.images[2]"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 3,
            "staticFallback": "/images/wow/locations/landmarks/UK.png",
            "contentPath": "hero.images[3]"
          },
          {
            "attributePath": "hero.image5",
            "fieldName": "image5",
            "adminLabel": "Hero — image 5",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 4,
            "staticFallback": "/images/wow/locations/landmarks/Rio.png",
            "contentPath": "hero.images[4]"
          },
          {
            "attributePath": "hero.image6",
            "fieldName": "image6",
            "adminLabel": "Hero — image 6",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 5,
            "staticFallback": "/images/wow/locations/landmarks/Sydney.png",
            "contentPath": "hero.images[5]"
          },
          {
            "attributePath": "hero.image7",
            "fieldName": "image7",
            "adminLabel": "Hero — image 7",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 6,
            "staticFallback": "/images/wow/locations/landmarks/NYC.png",
            "contentPath": "component:DomainsDnsHero.tsx"
          },
          {
            "attributePath": "hero.image8",
            "fieldName": "image8",
            "adminLabel": "Hero — image 8",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 7,
            "staticFallback": "/images/wow/locations/landmarks/Paros.png",
            "contentPath": "component:DomainsDnsHero.tsx"
          },
          {
            "attributePath": "hero.image9",
            "fieldName": "image9",
            "adminLabel": "Hero — image 9",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 8,
            "staticFallback": "/images/wow/locations/landmarks/Rio.png",
            "contentPath": "component:DomainsDnsHero.tsx"
          },
          {
            "attributePath": "hero.image10",
            "fieldName": "image10",
            "adminLabel": "Hero — image 10",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 9,
            "staticFallback": "/images/wow/locations/landmarks/Rome.png",
            "contentPath": "component:DomainsDnsHero.tsx"
          },
          {
            "attributePath": "hero.image11",
            "fieldName": "image11",
            "adminLabel": "Hero — image 11",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 10,
            "staticFallback": "/images/wow/locations/landmarks/Sydney.png",
            "contentPath": "component:DomainsDnsHero.tsx"
          },
          {
            "attributePath": "hero.image12",
            "fieldName": "image12",
            "adminLabel": "Hero — image 12",
            "sectionKey": "wowhost.nav.sol.your-name-your-digital-identity.hero",
            "index": 11,
            "staticFallback": "/images/wow/locations/landmarks/UK.png",
            "contentPath": "component:DomainsDnsHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "hub.services.design-creativity",
    "divisionId": "wowHub",
    "apiSlug": "wowhub",
    "kind": "svc",
    "pageSlug": "design-creativity",
    "routeSegment": "hub",
    "path": "services/design-creativity",
    "adminLabel": "WOW Hub / Design Creativity",
    "apiName": "wowhub-svc-design-creativity-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhub-svc-design-creativity-hero",
        "sectionKey": "wowhub.nav.svc.design-creativity.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhub.nav.svc.design-creativity.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowhub.nav.svc.design-creativity.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/davinci.png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowhub.nav.svc.design-creativity.hero",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "hero.images[2]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatYoullLearn",
        "componentDisplayName": "What Youll Learn",
        "componentUid": "division-nav.wowhub-svc-design-creativity-what-youll-learn",
        "sectionKey": "wowhub.nav.svc.design-creativity.whatYoullLearn",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatYoullLearn.image1",
            "fieldName": "image1",
            "adminLabel": "What Youll Learn — image 1",
            "sectionKey": "wowhub.nav.svc.design-creativity.whatYoullLearn",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "whatYoullLearn.items[0].image"
          },
          {
            "attributePath": "whatYoullLearn.image2",
            "fieldName": "image2",
            "adminLabel": "What Youll Learn — image 2",
            "sectionKey": "wowhub.nav.svc.design-creativity.whatYoullLearn",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/davinci.png",
            "contentPath": "whatYoullLearn.items[1].image"
          },
          {
            "attributePath": "whatYoullLearn.image3",
            "fieldName": "image3",
            "adminLabel": "What Youll Learn — image 3",
            "sectionKey": "wowhub.nav.svc.design-creativity.whatYoullLearn",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "whatYoullLearn.items[2].image"
          },
          {
            "attributePath": "whatYoullLearn.image4",
            "fieldName": "image4",
            "adminLabel": "What Youll Learn — image 4",
            "sectionKey": "wowhub.nav.svc.design-creativity.whatYoullLearn",
            "index": 3,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "whatYoullLearn.items[3].image"
          },
          {
            "attributePath": "whatYoullLearn.image5",
            "fieldName": "image5",
            "adminLabel": "What Youll Learn — image 5",
            "sectionKey": "wowhub.nav.svc.design-creativity.whatYoullLearn",
            "index": 4,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "whatYoullLearn.items[4].image"
          },
          {
            "attributePath": "whatYoullLearn.image6",
            "fieldName": "image6",
            "adminLabel": "What Youll Learn — image 6",
            "sectionKey": "wowhub.nav.svc.design-creativity.whatYoullLearn",
            "index": 5,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "whatYoullLearn.items[5].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "hub.services.marketing-growth",
    "divisionId": "wowHub",
    "apiSlug": "wowhub",
    "kind": "svc",
    "pageSlug": "marketing-growth",
    "routeSegment": "hub",
    "path": "services/marketing-growth",
    "adminLabel": "WOW Hub / Marketing Growth",
    "apiName": "wowhub-svc-marketing-growth-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowhub-svc-marketing-growth-hero",
        "sectionKey": "wowhub.nav.svc.marketing-growth.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowhub.nav.svc.marketing-growth.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Education.jpg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "impact.services.personal-branding",
    "divisionId": "wowImpact",
    "apiSlug": "wowimpact",
    "kind": "svc",
    "pageSlug": "personal-branding",
    "routeSegment": "impact",
    "path": "services/personal-branding",
    "adminLabel": "WOW Impact / Personal Branding",
    "apiName": "wowimpact-svc-personal-branding-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowimpact-svc-personal-branding-hero",
        "sectionKey": "wowimpact.nav.svc.personal-branding.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowimpact.nav.svc.personal-branding.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Education.jpg",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "presence",
        "componentDisplayName": "Presence",
        "componentUid": "division-nav.wowimpact-svc-personal-branding-presence",
        "sectionKey": "wowimpact.nav.svc.personal-branding.presence",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "presence.image1",
            "fieldName": "image1",
            "adminLabel": "Presence — image 1",
            "sectionKey": "wowimpact.nav.svc.personal-branding.presence",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "presence.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "brandExperience",
        "componentDisplayName": "Brand experience",
        "componentUid": "division-nav.wowimpact-svc-personal-branding-brand-experience",
        "sectionKey": "wowimpact.nav.svc.personal-branding.brandExperience",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "brandExperience.coverImage1",
            "fieldName": "coverImage1",
            "adminLabel": "Brand experience — cover Image 1",
            "sectionKey": "wowimpact.nav.svc.personal-branding.brandExperience",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "brandExperience.topics[0].coverImage"
          },
          {
            "attributePath": "brandExperience.coverImage2",
            "fieldName": "coverImage2",
            "adminLabel": "Brand experience — cover Image 2",
            "sectionKey": "wowimpact.nav.svc.personal-branding.brandExperience",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "brandExperience.topics[1].coverImage"
          },
          {
            "attributePath": "brandExperience.coverImage3",
            "fieldName": "coverImage3",
            "adminLabel": "Brand experience — cover Image 3",
            "sectionKey": "wowimpact.nav.svc.personal-branding.brandExperience",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "brandExperience.topics[2].coverImage"
          },
          {
            "attributePath": "brandExperience.coverImage4",
            "fieldName": "coverImage4",
            "adminLabel": "Brand experience — cover Image 4",
            "sectionKey": "wowimpact.nav.svc.personal-branding.brandExperience",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "brandExperience.topics[3].coverImage"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowimpact-svc-personal-branding-our-work",
        "sectionKey": "wowimpact.nav.svc.personal-branding.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowimpact.nav.svc.personal-branding.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowimpact.nav.svc.personal-branding.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/InityInc.png",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "impact.services.reputation-visibility",
    "divisionId": "wowImpact",
    "apiSlug": "wowimpact",
    "kind": "svc",
    "pageSlug": "reputation-visibility",
    "routeSegment": "impact",
    "path": "services/reputation-visibility",
    "adminLabel": "WOW Impact / Reputation Visibility",
    "apiName": "wowimpact-svc-reputation-visibility-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowimpact-svc-reputation-visibility-hero",
        "sectionKey": "wowimpact.nav.svc.reputation-visibility.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowimpact.nav.svc.reputation-visibility.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "credibility",
        "componentDisplayName": "Credibility",
        "componentUid": "division-nav.wowimpact-svc-reputation-visibility-credibility",
        "sectionKey": "wowimpact.nav.svc.reputation-visibility.credibility",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "credibility.image1",
            "fieldName": "image1",
            "adminLabel": "Credibility — image 1",
            "sectionKey": "wowimpact.nav.svc.reputation-visibility.credibility",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "credibility.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "presenceInPractice",
        "componentDisplayName": "Presence In Practice",
        "componentUid": "division-nav.wowimpact-svc-reputation-visibility-presence-in-practice",
        "sectionKey": "wowimpact.nav.svc.reputation-visibility.presenceInPractice",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "presenceInPractice.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Presence In Practice — project Image 1",
            "sectionKey": "wowimpact.nav.svc.reputation-visibility.presenceInPractice",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "presenceInPractice.projects[0].image"
          },
          {
            "attributePath": "presenceInPractice.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Presence In Practice — project Image 2",
            "sectionKey": "wowimpact.nav.svc.reputation-visibility.presenceInPractice",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/InityInc.png",
            "contentPath": "presenceInPractice.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "impact.services.speaking-media-presence",
    "divisionId": "wowImpact",
    "apiSlug": "wowimpact",
    "kind": "svc",
    "pageSlug": "speaking-media-presence",
    "routeSegment": "impact",
    "path": "services/speaking-media-presence",
    "adminLabel": "WOW Impact / Speaking Media Presence",
    "apiName": "wowimpact-svc-speaking-media-presence-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowimpact-svc-speaking-media-presence-hero",
        "sectionKey": "wowimpact.nav.svc.speaking-media-presence.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "hero.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "powerOfVoice",
        "componentDisplayName": "Power Of Voice",
        "componentUid": "division-nav.wowimpact-svc-speaking-media-presence-power-of-voice",
        "sectionKey": "wowimpact.nav.svc.speaking-media-presence.powerOfVoice",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "powerOfVoice.image1",
            "fieldName": "image1",
            "adminLabel": "Power Of Voice — image 1",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.powerOfVoice",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "powerOfVoice.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "opportunities",
        "componentDisplayName": "Opportunities",
        "componentUid": "division-nav.wowimpact-svc-speaking-media-presence-opportunities",
        "sectionKey": "wowimpact.nav.svc.speaking-media-presence.opportunities",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "opportunities.image1",
            "fieldName": "image1",
            "adminLabel": "Opportunities — image 1",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.opportunities",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "opportunities.items[0].image"
          },
          {
            "attributePath": "opportunities.image2",
            "fieldName": "image2",
            "adminLabel": "Opportunities — image 2",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.opportunities",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Events (1).jpg",
            "contentPath": "opportunities.items[1].image"
          },
          {
            "attributePath": "opportunities.image3",
            "fieldName": "image3",
            "adminLabel": "Opportunities — image 3",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.opportunities",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Education.jpg",
            "contentPath": "opportunities.items[2].image"
          },
          {
            "attributePath": "opportunities.image4",
            "fieldName": "image4",
            "adminLabel": "Opportunities — image 4",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.opportunities",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "opportunities.items[3].image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowimpact-svc-speaking-media-presence-our-work",
        "sectionKey": "wowimpact.nav.svc.speaking-media-presence.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowimpact.nav.svc.speaking-media-presence.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/InityInc.png",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "impact.services.thought-leadership",
    "divisionId": "wowImpact",
    "apiSlug": "wowimpact",
    "kind": "svc",
    "pageSlug": "thought-leadership",
    "routeSegment": "impact",
    "path": "services/thought-leadership",
    "adminLabel": "WOW Impact / Thought Leadership",
    "apiName": "wowimpact-svc-thought-leadership-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowimpact-svc-thought-leadership-hero",
        "sectionKey": "wowimpact.nav.svc.thought-leadership.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowimpact.nav.svc.thought-leadership.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Education.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowimpact.nav.svc.thought-leadership.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Intelligence.jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ideasInAction",
        "componentDisplayName": "Ideas In Action",
        "componentUid": "division-nav.wowimpact-svc-thought-leadership-ideas-in-action",
        "sectionKey": "wowimpact.nav.svc.thought-leadership.ideasInAction",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ideasInAction.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Ideas In Action — project Image 1",
            "sectionKey": "wowimpact.nav.svc.thought-leadership.ideasInAction",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ideasInAction.projects[0].image"
          },
          {
            "attributePath": "ideasInAction.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Ideas In Action — project Image 2",
            "sectionKey": "wowimpact.nav.svc.thought-leadership.ideasInAction",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/InityInc.png",
            "contentPath": "ideasInAction.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "intelligence.services.ai-assistants-chatbots",
    "divisionId": "wowIntelligence",
    "apiSlug": "wowintelligence",
    "kind": "svc",
    "pageSlug": "ai-assistants-chatbots",
    "routeSegment": "intelligence",
    "path": "services/ai-assistants-chatbots",
    "adminLabel": "WOW Intelligence / Ai Assistants Chatbots",
    "apiName": "wowintelligence-svc-ai-assistants-chatbots-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowintelligence-svc-ai-assistants-chatbots-hero",
        "sectionKey": "wowintelligence.nav.svc.ai-assistants-chatbots.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowintelligence.nav.svc.ai-assistants-chatbots.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "fasterAnswers",
        "componentDisplayName": "Faster Answers",
        "componentUid": "division-nav.wowintelligence-svc-ai-assistants-chatbots-faster-answers",
        "sectionKey": "wowintelligence.nav.svc.ai-assistants-chatbots.fasterAnswers",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "fasterAnswers.image1",
            "fieldName": "image1",
            "adminLabel": "Faster Answers — image 1",
            "sectionKey": "wowintelligence.nav.svc.ai-assistants-chatbots.fasterAnswers",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "fasterAnswers.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "intelligence.services.business-intelligence-predictive-insights",
    "divisionId": "wowIntelligence",
    "apiSlug": "wowintelligence",
    "kind": "svc",
    "pageSlug": "business-intelligence-predictive-insights",
    "routeSegment": "intelligence",
    "path": "services/business-intelligence-predictive-insights",
    "adminLabel": "WOW Intelligence / Business Intelligence Predictive Insights",
    "apiName": "wowintelligence-svc-business-intelligence-predictive-insights-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowintelligence-svc-business-intelligence-predictive-insights-hero",
        "sectionKey": "wowintelligence.nav.svc.business-intelligence-predictive-insights.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowintelligence.nav.svc.business-intelligence-predictive-insights.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "decisions",
        "componentDisplayName": "Decisions",
        "componentUid": "division-nav.wowintelligence-svc-business-intelligence-predictive-insights-decisions",
        "sectionKey": "wowintelligence.nav.svc.business-intelligence-predictive-insights.decisions",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "decisions.image1",
            "fieldName": "image1",
            "adminLabel": "Decisions — image 1",
            "sectionKey": "wowintelligence.nav.svc.business-intelligence-predictive-insights.decisions",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "decisions.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "intelligence.services.intelligent-automation",
    "divisionId": "wowIntelligence",
    "apiSlug": "wowintelligence",
    "kind": "svc",
    "pageSlug": "intelligent-automation",
    "routeSegment": "intelligence",
    "path": "services/intelligent-automation",
    "adminLabel": "WOW Intelligence / Intelligent Automation",
    "apiName": "wowintelligence-svc-intelligent-automation-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowintelligence-svc-intelligent-automation-hero",
        "sectionKey": "wowintelligence.nav.svc.intelligent-automation.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowintelligence.nav.svc.intelligent-automation.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI and Automation 2.svg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeAutomate",
        "componentDisplayName": "What We Automate",
        "componentUid": "division-nav.wowintelligence-svc-intelligent-automation-what-we-automate",
        "sectionKey": "wowintelligence.nav.svc.intelligent-automation.whatWeAutomate",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeAutomate.image1",
            "fieldName": "image1",
            "adminLabel": "What We Automate — image 1",
            "sectionKey": "wowintelligence.nav.svc.intelligent-automation.whatWeAutomate",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Intelligence.jpg",
            "contentPath": "whatWeAutomate.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "intelligence.use-cases.customer-service",
    "divisionId": "wowIntelligence",
    "apiSlug": "wowintelligence",
    "kind": "uc",
    "pageSlug": "customer-service",
    "routeSegment": "intelligence",
    "path": "use-cases/customer-service",
    "adminLabel": "WOW Intelligence / Customer Service",
    "apiName": "wowintelligence-uc-customer-service-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowintelligence-uc-customer-service-hero",
        "sectionKey": "wowintelligence.nav.uc.customer-service.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowintelligence.nav.uc.customer-service.hero",
            "index": 0,
            "staticFallback": "/images/hero-img/social-hero-1.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowintelligence.nav.uc.customer-service.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/social-hero-2.jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "powered",
        "componentDisplayName": "Powered",
        "componentUid": "division-nav.wowintelligence-uc-customer-service-powered",
        "sectionKey": "wowintelligence.nav.uc.customer-service.powered",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "powered.image1",
            "fieldName": "image1",
            "adminLabel": "Powered — image 1",
            "sectionKey": "wowintelligence.nav.uc.customer-service.powered",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "powered.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "intelligence.use-cases.marketing",
    "divisionId": "wowIntelligence",
    "apiSlug": "wowintelligence",
    "kind": "uc",
    "pageSlug": "marketing",
    "routeSegment": "intelligence",
    "path": "use-cases/marketing",
    "adminLabel": "WOW Intelligence / Marketing",
    "apiName": "wowintelligence-uc-marketing-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowintelligence-uc-marketing-hero",
        "sectionKey": "wowintelligence.nav.uc.marketing.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowintelligence.nav.uc.marketing.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "powered",
        "componentDisplayName": "Powered",
        "componentUid": "division-nav.wowintelligence-uc-marketing-powered",
        "sectionKey": "wowintelligence.nav.uc.marketing.powered",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "powered.image1",
            "fieldName": "image1",
            "adminLabel": "Powered — image 1",
            "sectionKey": "wowintelligence.nav.uc.marketing.powered",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI and Automation 2.svg",
            "contentPath": "powered.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "intelligence.use-cases.operations",
    "divisionId": "wowIntelligence",
    "apiSlug": "wowintelligence",
    "kind": "uc",
    "pageSlug": "operations",
    "routeSegment": "intelligence",
    "path": "use-cases/operations",
    "adminLabel": "WOW Intelligence / Operations",
    "apiName": "wowintelligence-uc-operations-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowintelligence-uc-operations-hero",
        "sectionKey": "wowintelligence.nav.uc.operations.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowintelligence.nav.uc.operations.hero",
            "index": 0,
            "staticFallback": "/images/hero-img/social-hero-1.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowintelligence.nav.uc.operations.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/social-hero-2.jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "powered",
        "componentDisplayName": "Powered",
        "componentUid": "division-nav.wowintelligence-uc-operations-powered",
        "sectionKey": "wowintelligence.nav.uc.operations.powered",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "powered.image1",
            "fieldName": "image1",
            "adminLabel": "Powered — image 1",
            "sectionKey": "wowintelligence.nav.uc.operations.powered",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Intelligence.jpg",
            "contentPath": "powered.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "intelligence.use-cases.sales",
    "divisionId": "wowIntelligence",
    "apiSlug": "wowintelligence",
    "kind": "uc",
    "pageSlug": "sales",
    "routeSegment": "intelligence",
    "path": "use-cases/sales",
    "adminLabel": "WOW Intelligence / Sales",
    "apiName": "wowintelligence-uc-sales-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowintelligence-uc-sales-hero",
        "sectionKey": "wowintelligence.nav.uc.sales.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowintelligence.nav.uc.sales.hero",
            "index": 0,
            "staticFallback": "/images/hero-img/sales-hero-1.jpg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "inAction",
        "componentDisplayName": "In action",
        "componentUid": "division-nav.wowintelligence-uc-sales-in-action",
        "sectionKey": "wowintelligence.nav.uc.sales.inAction",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "inAction.image1",
            "fieldName": "image1",
            "adminLabel": "In action — image 1",
            "sectionKey": "wowintelligence.nav.uc.sales.inAction",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "inAction.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.analytics-reporting",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "analytics-reporting",
    "routeSegment": "marketing",
    "path": "services/analytics-reporting",
    "adminLabel": "WOW Marketing / Analytics Reporting",
    "apiName": "wowmarketing-svc-analytics-reporting-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-analytics-reporting-hero",
        "sectionKey": "wowmarketing.nav.svc.analytics-reporting.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.analytics-reporting.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital%20transofrmation%202.svg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.analytics-reporting.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Intelligence%202.svg",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.svc.analytics-reporting.hero",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Accelerate%202.svg",
            "contentPath": "hero.images[2]"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowmarketing.nav.svc.analytics-reporting.hero",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20Automation%203.svg",
            "contentPath": "hero.images[3]"
          },
          {
            "attributePath": "hero.image5",
            "fieldName": "image5",
            "adminLabel": "Hero — image 5",
            "sectionKey": "wowmarketing.nav.svc.analytics-reporting.hero",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "hero.images[4]"
          },
          {
            "attributePath": "hero.image6",
            "fieldName": "image6",
            "adminLabel": "Hero — image 6",
            "sectionKey": "wowmarketing.nav.svc.analytics-reporting.hero",
            "index": 5,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "hero.images[5]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.content-marketing",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "content-marketing",
    "routeSegment": "marketing",
    "path": "services/content-marketing",
    "adminLabel": "WOW Marketing / Content Marketing",
    "apiName": "wowmarketing-svc-content-marketing-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-content-marketing-hero",
        "sectionKey": "wowmarketing.nav.svc.content-marketing.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.content-marketing.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.content-marketing.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatsIncluded",
        "componentDisplayName": "Whats Included",
        "componentUid": "division-nav.wowmarketing-svc-content-marketing-whats-included",
        "sectionKey": "wowmarketing.nav.svc.content-marketing.whatsIncluded",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatsIncluded.image1",
            "fieldName": "image1",
            "adminLabel": "Whats Included — image 1",
            "sectionKey": "wowmarketing.nav.svc.content-marketing.whatsIncluded",
            "index": 0,
            "staticFallback": "/images/wow/blog/Blog card 3.jpg",
            "contentPath": "whatsIncluded.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.digital-strategy",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "digital-strategy",
    "routeSegment": "marketing",
    "path": "services/digital-strategy",
    "adminLabel": "WOW Marketing / Digital Strategy",
    "apiName": "wowmarketing-svc-digital-strategy-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-digital-strategy-hero",
        "sectionKey": "wowmarketing.nav.svc.digital-strategy.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.digital-strategy.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.digital-strategy.hero",
            "index": 1,
            "staticFallback": "/images/wow/hero-banner.jpg",
            "contentPath": "component:StrategyHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "builtAroundYourBusiness",
        "componentDisplayName": "Built Around Your Business",
        "componentUid": "division-nav.wowmarketing-svc-digital-strategy-built-around-your-business",
        "sectionKey": "wowmarketing.nav.svc.digital-strategy.builtAroundYourBusiness",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "builtAroundYourBusiness.image1",
            "fieldName": "image1",
            "adminLabel": "Built Around Your Business — image 1",
            "sectionKey": "wowmarketing.nav.svc.digital-strategy.builtAroundYourBusiness",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "builtAroundYourBusiness.image"
          },
          {
            "attributePath": "builtAroundYourBusiness.image2",
            "fieldName": "image2",
            "adminLabel": "Built Around Your Business — image 2",
            "sectionKey": "wowmarketing.nav.svc.digital-strategy.builtAroundYourBusiness",
            "index": 1,
            "staticFallback": "/images/home-5/why-rivor.png",
            "contentPath": "component:BuiltAroundYourBusiness.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "strategyPlaybooks",
        "componentDisplayName": "Strategy Playbooks",
        "componentUid": "division-nav.wowmarketing-svc-digital-strategy-strategy-playbooks",
        "sectionKey": "wowmarketing.nav.svc.digital-strategy.strategyPlaybooks",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "strategyPlaybooks.image1",
            "fieldName": "image1",
            "adminLabel": "Strategy Playbooks — image 1",
            "sectionKey": "wowmarketing.nav.svc.digital-strategy.strategyPlaybooks",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "component:StrategyPlaybooks.tsx"
          },
          {
            "attributePath": "strategyPlaybooks.image2",
            "fieldName": "image2",
            "adminLabel": "Strategy Playbooks — image 2",
            "sectionKey": "wowmarketing.nav.svc.digital-strategy.strategyPlaybooks",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "component:StrategyPlaybooks.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.email-marketing",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "email-marketing",
    "routeSegment": "marketing",
    "path": "services/email-marketing",
    "adminLabel": "WOW Marketing / Email Marketing",
    "apiName": "wowmarketing-svc-email-marketing-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-email-marketing-hero",
        "sectionKey": "wowmarketing.nav.svc.email-marketing.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.email-marketing.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.email-marketing.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.svc.email-marketing.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/social-hero-1.jpg",
            "contentPath": "component:SocialCommunityHero.tsx"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowmarketing.nav.svc.email-marketing.hero",
            "index": 3,
            "staticFallback": "/images/hero-img/social-hero-2.jpg",
            "contentPath": "component:SocialCommunityHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "startupPackageImage",
        "componentDisplayName": "Startup Package Image",
        "componentUid": "division-nav.wowmarketing-svc-email-marketing-startup-package-image",
        "sectionKey": "wowmarketing.nav.svc.email-marketing.startupPackageImage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "startupPackageImage.image1",
            "fieldName": "image1",
            "adminLabel": "Startup Package Image — image 1",
            "sectionKey": "wowmarketing.nav.svc.email-marketing.startupPackageImage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "startupPackageImage"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.lead-generation",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "lead-generation",
    "routeSegment": "marketing",
    "path": "services/lead-generation",
    "adminLabel": "WOW Marketing / Lead Generation",
    "apiName": "wowmarketing-svc-lead-generation-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-lead-generation-hero",
        "sectionKey": "wowmarketing.nav.svc.lead-generation.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "builtForGrowth",
        "componentDisplayName": "Built For Growth",
        "componentUid": "division-nav.wowmarketing-svc-lead-generation-built-for-growth",
        "sectionKey": "wowmarketing.nav.svc.lead-generation.builtForGrowth",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "builtForGrowth.image1",
            "fieldName": "image1",
            "adminLabel": "Built For Growth — image 1",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.builtForGrowth",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "builtForGrowth.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "growthPieces",
        "componentDisplayName": "Growth Pieces",
        "componentUid": "division-nav.wowmarketing-svc-lead-generation-growth-pieces",
        "sectionKey": "wowmarketing.nav.svc.lead-generation.growthPieces",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "growthPieces.image1",
            "fieldName": "image1",
            "adminLabel": "Growth Pieces — image 1",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.growthPieces",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "growthPieces.items[0].image"
          },
          {
            "attributePath": "growthPieces.image2",
            "fieldName": "image2",
            "adminLabel": "Growth Pieces — image 2",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.growthPieces",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "growthPieces.items[1].image"
          },
          {
            "attributePath": "growthPieces.image3",
            "fieldName": "image3",
            "adminLabel": "Growth Pieces — image 3",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.growthPieces",
            "index": 2,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "growthPieces.items[2].image"
          },
          {
            "attributePath": "growthPieces.image4",
            "fieldName": "image4",
            "adminLabel": "Growth Pieces — image 4",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.growthPieces",
            "index": 3,
            "staticFallback": "/images/wow/blog/Blog card 3.jpg",
            "contentPath": "growthPieces.items[3].image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "connectedGrowth",
        "componentDisplayName": "Connected Growth",
        "componentUid": "division-nav.wowmarketing-svc-lead-generation-connected-growth",
        "sectionKey": "wowmarketing.nav.svc.lead-generation.connectedGrowth",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "connectedGrowth.image1",
            "fieldName": "image1",
            "adminLabel": "Connected Growth — image 1",
            "sectionKey": "wowmarketing.nav.svc.lead-generation.connectedGrowth",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/C-17.jpg",
            "contentPath": "connectedGrowth.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.local-seo",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "local-seo",
    "routeSegment": "marketing",
    "path": "services/local-seo",
    "adminLabel": "WOW Marketing / Local Seo",
    "apiName": "wowmarketing-svc-local-seo-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-local-seo-hero",
        "sectionKey": "wowmarketing.nav.svc.local-seo.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.local-seo.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.local-seo.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.svc.local-seo.hero",
            "index": 2,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "hero.images[2]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatMattersMost",
        "componentDisplayName": "What Matters Most",
        "componentUid": "division-nav.wowmarketing-svc-local-seo-what-matters-most",
        "sectionKey": "wowmarketing.nav.svc.local-seo.whatMattersMost",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatMattersMost.image1",
            "fieldName": "image1",
            "adminLabel": "What Matters Most — image 1",
            "sectionKey": "wowmarketing.nav.svc.local-seo.whatMattersMost",
            "index": 0,
            "staticFallback": "/images/wow/nav/cards/pexels-pixabay-35208 1.png",
            "contentPath": "whatMattersMost.image"
          },
          {
            "attributePath": "whatMattersMost.image2",
            "fieldName": "image2",
            "adminLabel": "What Matters Most — image 2",
            "sectionKey": "wowmarketing.nav.svc.local-seo.whatMattersMost",
            "index": 1,
            "staticFallback": "/images/wow/nav/cards/pexels-polina-tankilevitch-5386217 1.png",
            "contentPath": "component:WhatMattersMost.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "clientJourney",
        "componentDisplayName": "Client Journey",
        "componentUid": "division-nav.wowmarketing-svc-local-seo-client-journey",
        "sectionKey": "wowmarketing.nav.svc.local-seo.clientJourney",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "clientJourney.image1",
            "fieldName": "image1",
            "adminLabel": "Client Journey — image 1",
            "sectionKey": "wowmarketing.nav.svc.local-seo.clientJourney",
            "index": 0,
            "staticFallback": "/images/wow/locations/landmarks/Sydney.png",
            "contentPath": "clientJourney.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.marketing-automation",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "marketing-automation",
    "routeSegment": "marketing",
    "path": "services/marketing-automation",
    "adminLabel": "WOW Marketing / Marketing Automation",
    "apiName": "wowmarketing-svc-marketing-automation-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-marketing-automation-hero",
        "sectionKey": "wowmarketing.nav.svc.marketing-automation.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.marketing-automation.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20Automation%203.svg",
            "contentPath": "component:AiAutomationHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.marketing-automation.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Intelligence%202.svg",
            "contentPath": "component:AiAutomationHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.svc.marketing-automation.hero",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:AiAutomationHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.pay-per-click-advertising",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "pay-per-click-advertising",
    "routeSegment": "marketing",
    "path": "services/pay-per-click-advertising",
    "adminLabel": "WOW Marketing / Pay Per Click Advertising",
    "apiName": "wowmarketing-svc-pay-per-click-advertising-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-pay-per-click-advertising-hero",
        "sectionKey": "wowmarketing.nav.svc.pay-per-click-advertising.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.pay-per-click-advertising.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.pay-per-click-advertising.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/sales-hero-1.jpg",
            "contentPath": "component:SalesRevenueHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.svc.pay-per-click-advertising.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/sales-hero-2.jpg",
            "contentPath": "component:SalesRevenueHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.search-engine-optimization",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "search-engine-optimization",
    "routeSegment": "marketing",
    "path": "services/search-engine-optimization",
    "adminLabel": "WOW Marketing / Search Engine Optimization",
    "apiName": "wowmarketing-svc-search-engine-optimization-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-search-engine-optimization-hero",
        "sectionKey": "wowmarketing.nav.svc.search-engine-optimization.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.search-engine-optimization.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.search-engine-optimization.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/career/team",
            "contentPath": "component:MarketingGrowthHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.svc.search-engine-optimization.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/video-img.png",
            "contentPath": "component:MarketingGrowthHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "specialistTeams",
        "componentDisplayName": "Specialist Teams",
        "componentUid": "division-nav.wowmarketing-svc-search-engine-optimization-specialist-teams",
        "sectionKey": "wowmarketing.nav.svc.search-engine-optimization.specialistTeams",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "specialistTeams.image1",
            "fieldName": "image1",
            "adminLabel": "Specialist Teams — image 1",
            "sectionKey": "wowmarketing.nav.svc.search-engine-optimization.specialistTeams",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "specialistTeams.featureImage"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.services.social-media-marketing",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "svc",
    "pageSlug": "social-media-marketing",
    "routeSegment": "marketing",
    "path": "services/social-media-marketing",
    "adminLabel": "WOW Marketing / Social Media Marketing",
    "apiName": "wowmarketing-svc-social-media-marketing-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-svc-social-media-marketing-hero",
        "sectionKey": "wowmarketing.nav.svc.social-media-marketing.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.svc.social-media-marketing.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.svc.social-media-marketing.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.svc.social-media-marketing.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/social-hero-1.jpg",
            "contentPath": "component:SocialCommunityHero.tsx"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowmarketing.nav.svc.social-media-marketing.hero",
            "index": 3,
            "staticFallback": "/images/hero-img/social-hero-2.jpg",
            "contentPath": "component:SocialCommunityHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "startupPackageImage",
        "componentDisplayName": "Startup Package Image",
        "componentUid": "division-nav.wowmarketing-svc-social-media-marketing-startup-package-image",
        "sectionKey": "wowmarketing.nav.svc.social-media-marketing.startupPackageImage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "startupPackageImage.image1",
            "fieldName": "image1",
            "adminLabel": "Startup Package Image — image 1",
            "sectionKey": "wowmarketing.nav.svc.social-media-marketing.startupPackageImage",
            "index": 0,
            "staticFallback": "/images/hero-img/video-img.png",
            "contentPath": "startupPackageImage"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.solutions.brand-awareness-visibility",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "sol",
    "pageSlug": "brand-awareness-visibility",
    "routeSegment": "marketing",
    "path": "solutions/brand-awareness-visibility",
    "adminLabel": "WOW Marketing / Brand Awareness Visibility",
    "apiName": "wowmarketing-sol-brand-awareness-visibility-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-sol-brand-awareness-visibility-hero",
        "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Branding%20%26%20Creative%202.svg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/ux-graphic-designer-planning-application-process-d-2026-03-11-00-50-35-utc%202.svg",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.hero",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Marketing%20%26%20Growth.svg",
            "contentPath": "hero.images[2]"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.hero",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "hero.images[3]"
          },
          {
            "attributePath": "hero.image5",
            "fieldName": "image5",
            "adminLabel": "Hero — image 5",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.hero",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/Social%203.svg",
            "contentPath": "hero.images[4]"
          },
          {
            "attributePath": "hero.image6",
            "fieldName": "image6",
            "adminLabel": "Hero — image 6",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.hero",
            "index": 5,
            "staticFallback": "/images/wow/LandingPageNaveBare/Impact%202.svg",
            "contentPath": "hero.images[5]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "brandCapabilities",
        "componentDisplayName": "Brand Capabilities",
        "componentUid": "division-nav.wowmarketing-sol-brand-awareness-visibility-brand-capabilities",
        "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.brandCapabilities",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "brandCapabilities.image1",
            "fieldName": "image1",
            "adminLabel": "Brand Capabilities — image 1",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.brandCapabilities",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "brandCapabilities.image"
          },
          {
            "attributePath": "brandCapabilities.image2",
            "fieldName": "image2",
            "adminLabel": "Brand Capabilities — image 2",
            "sectionKey": "wowmarketing.nav.sol.brand-awareness-visibility.brandCapabilities",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "component:BrandCapabilities.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.solutions.customer-retention-engagement",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "sol",
    "pageSlug": "customer-retention-engagement",
    "routeSegment": "marketing",
    "path": "solutions/customer-retention-engagement",
    "adminLabel": "WOW Marketing / Customer Retention Engagement",
    "apiName": "wowmarketing-sol-customer-retention-engagement-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-sol-customer-retention-engagement-hero",
        "sectionKey": "wowmarketing.nav.sol.customer-retention-engagement.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.sol.customer-retention-engagement.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.sol.customer-retention-engagement.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.sol.customer-retention-engagement.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/social-hero-1.jpg",
            "contentPath": "component:SocialCommunityHero.tsx"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowmarketing.nav.sol.customer-retention-engagement.hero",
            "index": 3,
            "staticFallback": "/images/hero-img/social-hero-2.jpg",
            "contentPath": "component:SocialCommunityHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "startupPackageImage",
        "componentDisplayName": "Startup Package Image",
        "componentUid": "division-nav.wowmarketing-sol-customer-retention-engagement-startup-package-image",
        "sectionKey": "wowmarketing.nav.sol.customer-retention-engagement.startupPackageImage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "startupPackageImage.image1",
            "fieldName": "image1",
            "adminLabel": "Startup Package Image — image 1",
            "sectionKey": "wowmarketing.nav.sol.customer-retention-engagement.startupPackageImage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "startupPackageImage"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.solutions.ecommerce-sales-growth",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "sol",
    "pageSlug": "ecommerce-sales-growth",
    "routeSegment": "marketing",
    "path": "solutions/ecommerce-sales-growth",
    "adminLabel": "WOW Marketing / Ecommerce Sales Growth",
    "apiName": "wowmarketing-sol-ecommerce-sales-growth-page",
    "sections": [
      {
        "attributeName": "devisionOverview",
        "componentDisplayName": "Devision Overview",
        "componentUid": "division-nav.wowmarketing-sol-ecommerce-sales-growth-devision-overview",
        "sectionKey": "wowmarketing.nav.sol.ecommerce-sales-growth.devisionOverview",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "devisionOverview.image1",
            "fieldName": "image1",
            "adminLabel": "Devision Overview — image 1",
            "sectionKey": "wowmarketing.nav.sol.ecommerce-sales-growth.devisionOverview",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision",
            "contentPath": "component:DevisionOverview.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.solutions.lead-generation-customer-acquisition",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "sol",
    "pageSlug": "lead-generation-customer-acquisition",
    "routeSegment": "marketing",
    "path": "solutions/lead-generation-customer-acquisition",
    "adminLabel": "WOW Marketing / Lead Generation Customer Acquisition",
    "apiName": "wowmarketing-sol-lead-generation-customer-acquisition-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-sol-lead-generation-customer-acquisition-hero",
        "sectionKey": "wowmarketing.nav.sol.lead-generation-customer-acquisition.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.sol.lead-generation-customer-acquisition.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Sales%20Acceleration%203.svg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.solutions.marketing-performance-optimization",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "sol",
    "pageSlug": "marketing-performance-optimization",
    "routeSegment": "marketing",
    "path": "solutions/marketing-performance-optimization",
    "adminLabel": "WOW Marketing / Marketing Performance Optimization",
    "apiName": "wowmarketing-sol-marketing-performance-optimization-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-sol-marketing-performance-optimization-hero",
        "sectionKey": "wowmarketing.nav.sol.marketing-performance-optimization.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.sol.marketing-performance-optimization.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.sol.marketing-performance-optimization.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.sol.marketing-performance-optimization.hero",
            "index": 2,
            "staticFallback": "/images/wow/Hero/Growth/image (3).png",
            "contentPath": "hero.images[2]"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowmarketing.nav.sol.marketing-performance-optimization.hero",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Marketing%20%26%20Growth.svg",
            "contentPath": "hero.images[3]"
          },
          {
            "attributePath": "hero.image5",
            "fieldName": "image5",
            "adminLabel": "Hero — image 5",
            "sectionKey": "wowmarketing.nav.sol.marketing-performance-optimization.hero",
            "index": 4,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[4]"
          },
          {
            "attributePath": "hero.image6",
            "fieldName": "image6",
            "adminLabel": "Hero — image 6",
            "sectionKey": "wowmarketing.nav.sol.marketing-performance-optimization.hero",
            "index": 5,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[5]"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "marketing.solutions.product-launch-go-to-market",
    "divisionId": "wowMarketing",
    "apiSlug": "wowmarketing",
    "kind": "sol",
    "pageSlug": "product-launch-go-to-market",
    "routeSegment": "marketing",
    "path": "solutions/product-launch-go-to-market",
    "adminLabel": "WOW Marketing / Product Launch Go To Market",
    "apiName": "wowmarketing-sol-product-launch-go-to-market-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowmarketing-sol-product-launch-go-to-market-hero",
        "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/Growth/image (1).png",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/Growth/image (2).png",
            "contentPath": "hero.images[1]"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/startup-hero-1.jpg",
            "contentPath": "component:BuildLaunchHero.tsx"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.hero",
            "index": 3,
            "staticFallback": "/images/hero-img/startup-hero-2.jpg",
            "contentPath": "component:BuildLaunchHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "buildLaunchOurServices",
        "componentDisplayName": "Build Launch Our Services",
        "componentUid": "division-nav.wowmarketing-sol-product-launch-go-to-market-build-launch-our-services",
        "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.buildLaunchOurServices",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "buildLaunchOurServices.coverImage1",
            "fieldName": "coverImage1",
            "adminLabel": "Build Launch Our Services — cover Image 1",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.buildLaunchOurServices",
            "index": 0,
            "staticFallback": "/images/wow/nav/cards/pexels-pixabay-35208 1.png",
            "contentPath": "buildLaunchOurServices.services[0].coverImage"
          },
          {
            "attributePath": "buildLaunchOurServices.coverImage2",
            "fieldName": "coverImage2",
            "adminLabel": "Build Launch Our Services — cover Image 2",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.buildLaunchOurServices",
            "index": 1,
            "staticFallback": "/images/wow/nav/cards/pexels-pixabay-35208 1.png",
            "contentPath": "buildLaunchOurServices.services[1].coverImage"
          },
          {
            "attributePath": "buildLaunchOurServices.coverImage3",
            "fieldName": "coverImage3",
            "adminLabel": "Build Launch Our Services — cover Image 3",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.buildLaunchOurServices",
            "index": 2,
            "staticFallback": "/images/wow/nav/cards/pexels-pixabay-35208 1.png",
            "contentPath": "buildLaunchOurServices.services[2].coverImage"
          },
          {
            "attributePath": "buildLaunchOurServices.coverImage4",
            "fieldName": "coverImage4",
            "adminLabel": "Build Launch Our Services — cover Image 4",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.buildLaunchOurServices",
            "index": 3,
            "staticFallback": "/images/wow/nav/cards/pexels-pixabay-35208 1.png",
            "contentPath": "buildLaunchOurServices.services[3].coverImage"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "startupPackageImage",
        "componentDisplayName": "Startup Package Image",
        "componentUid": "division-nav.wowmarketing-sol-product-launch-go-to-market-startup-package-image",
        "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.startupPackageImage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "startupPackageImage.image1",
            "fieldName": "image1",
            "adminLabel": "Startup Package Image — image 1",
            "sectionKey": "wowmarketing.nav.sol.product-launch-go-to-market.startupPackageImage",
            "index": 0,
            "staticFallback": "/images/wow/foryou/package.png",
            "contentPath": "startupPackageImage"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "social.services.paid-social-advertising-community-management",
    "divisionId": "wowSocial",
    "apiSlug": "wowsocial",
    "kind": "svc",
    "pageSlug": "paid-social-advertising-community-management",
    "routeSegment": "social",
    "path": "services/paid-social-advertising-community-management",
    "adminLabel": "WOW Social / Paid Social Advertising Community Management",
    "apiName": "wowsocial-svc-paid-social-advertising-community-management-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowsocial-svc-paid-social-advertising-community-management-hero",
        "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/multiracial-business-team-gathering-hands-in-unity-2026-01-09-11-41-19-utc%202.svg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/DSCF0537.jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "beyondTheClick",
        "componentDisplayName": "Beyond The Click",
        "componentUid": "division-nav.wowsocial-svc-paid-social-advertising-community-management-beyond-the-click",
        "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.beyondTheClick",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "beyondTheClick.image1",
            "fieldName": "image1",
            "adminLabel": "Beyond The Click — image 1",
            "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.beyondTheClick",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Intelligence.jpg",
            "contentPath": "beyondTheClick.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowsocial-svc-paid-social-advertising-community-management-our-work",
        "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/yodoner.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowsocial.nav.svc.paid-social-advertising-community-management.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "social.services.social-influencer-content-creation",
    "divisionId": "wowSocial",
    "apiSlug": "wowsocial",
    "kind": "svc",
    "pageSlug": "social-influencer-content-creation",
    "routeSegment": "social",
    "path": "services/social-influencer-content-creation",
    "adminLabel": "WOW Social / Social Influencer Content Creation",
    "apiName": "wowsocial-svc-social-influencer-content-creation-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowsocial-svc-social-influencer-content-creation-hero",
        "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/DSCF0537.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/sales-hero-1.jpg",
            "contentPath": "component:InfluencerContentHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCreate",
        "componentDisplayName": "What We Create",
        "componentUid": "division-nav.wowsocial-svc-social-influencer-content-creation-what-we-create",
        "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.whatWeCreate",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCreate.image1",
            "fieldName": "image1",
            "adminLabel": "What We Create — image 1",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.whatWeCreate",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Events.jpg",
            "contentPath": "whatWeCreate.items[0].image"
          },
          {
            "attributePath": "whatWeCreate.image2",
            "fieldName": "image2",
            "adminLabel": "What We Create — image 2",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.whatWeCreate",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "whatWeCreate.items[1].image"
          },
          {
            "attributePath": "whatWeCreate.image3",
            "fieldName": "image3",
            "adminLabel": "What We Create — image 3",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.whatWeCreate",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/multiracial-business-team-gathering-hands-in-unity-2026-01-09-11-41-19-utc%202.svg",
            "contentPath": "whatWeCreate.items[2].image"
          },
          {
            "attributePath": "whatWeCreate.image4",
            "fieldName": "image4",
            "adminLabel": "What We Create — image 4",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.whatWeCreate",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Events (1).jpg",
            "contentPath": "whatWeCreate.items[3].image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "contentWithPurpose",
        "componentDisplayName": "Content With Purpose",
        "componentUid": "division-nav.wowsocial-svc-social-influencer-content-creation-content-with-purpose",
        "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.contentWithPurpose",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "contentWithPurpose.image1",
            "fieldName": "image1",
            "adminLabel": "Content With Purpose — image 1",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.contentWithPurpose",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Intelligence.jpg",
            "contentPath": "contentWithPurpose.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowsocial-svc-social-influencer-content-creation-our-work",
        "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/Hero/project/case-study/yodoner.png",
            "contentPath": "ourWork.projects[1].image"
          },
          {
            "attributePath": "ourWork.projectImage3",
            "fieldName": "projectImage3",
            "adminLabel": "Our work — project Image 3",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.ourWork",
            "index": 2,
            "staticFallback": "/images/wow/Hero/project/case-study/davinci.png",
            "contentPath": "ourWork.projects[2].image"
          },
          {
            "attributePath": "ourWork.image4",
            "fieldName": "image4",
            "adminLabel": "Our work — image 4",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.ourWork",
            "index": 3,
            "staticFallback": "/images/icons/top-arrow.svg",
            "contentPath": "component:InfluencerSocialWorkSection.tsx"
          },
          {
            "attributePath": "ourWork.image5",
            "fieldName": "image5",
            "adminLabel": "Our work — image 5",
            "sectionKey": "wowsocial.nav.svc.social-influencer-content-creation.ourWork",
            "index": 4,
            "staticFallback": "/images/icons/top-arrow-dark.svg",
            "contentPath": "component:InfluencerSocialWorkSection.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "social.services.social-media-strategy-management",
    "divisionId": "wowSocial",
    "apiSlug": "wowsocial",
    "kind": "svc",
    "pageSlug": "social-media-strategy-management",
    "routeSegment": "social",
    "path": "services/social-media-strategy-management",
    "adminLabel": "WOW Social / Social Media Strategy Management",
    "apiName": "wowsocial-svc-social-media-strategy-management-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowsocial-svc-social-media-strategy-management-hero",
        "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "growthPieces",
        "componentDisplayName": "Growth Pieces",
        "componentUid": "division-nav.wowsocial-svc-social-media-strategy-management-growth-pieces",
        "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.growthPieces",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "growthPieces.image1",
            "fieldName": "image1",
            "adminLabel": "Growth Pieces — image 1",
            "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.growthPieces",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/multiracial-business-team-gathering-hands-in-unity-2026-01-09-11-41-19-utc%202.svg",
            "contentPath": "growthPieces.items[0].image"
          },
          {
            "attributePath": "growthPieces.image2",
            "fieldName": "image2",
            "adminLabel": "Growth Pieces — image 2",
            "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.growthPieces",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Design 1.jpg",
            "contentPath": "growthPieces.items[1].image"
          },
          {
            "attributePath": "growthPieces.image3",
            "fieldName": "image3",
            "adminLabel": "Growth Pieces — image 3",
            "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.growthPieces",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/DSCF0537.jpg",
            "contentPath": "growthPieces.items[2].image"
          },
          {
            "attributePath": "growthPieces.image4",
            "fieldName": "image4",
            "adminLabel": "Growth Pieces — image 4",
            "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.growthPieces",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Intelligence.jpg",
            "contentPath": "growthPieces.items[3].image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourWork",
        "componentDisplayName": "Our work",
        "componentUid": "division-nav.wowsocial-svc-social-media-strategy-management-our-work",
        "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.ourWork",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourWork.projectImage1",
            "fieldName": "projectImage1",
            "adminLabel": "Our work — project Image 1",
            "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.ourWork",
            "index": 0,
            "staticFallback": "/images/wow/Hero/project/case-study/ccg.png",
            "contentPath": "ourWork.projects[0].image"
          },
          {
            "attributePath": "ourWork.projectImage2",
            "fieldName": "projectImage2",
            "adminLabel": "Our work — project Image 2",
            "sectionKey": "wowsocial.nav.svc.social-media-strategy-management.ourWork",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Branding%20%26%20Creative%202.svg",
            "contentPath": "ourWork.projects[1].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.services.business-systems-automation",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "svc",
    "pageSlug": "business-systems-automation",
    "routeSegment": "software",
    "path": "services/business-systems-automation",
    "adminLabel": "SoftwareWOW / Business Systems Automation",
    "apiName": "softwarewow-svc-business-systems-automation-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-svc-business-systems-automation-hero",
        "sectionKey": "softwarewow.nav.svc.business-systems-automation.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.svc.business-systems-automation.hero",
            "index": 0,
            "staticFallback": "/images/hero-img/hero-img-05.png",
            "contentPath": "component:BusinessSystemsAutomationHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.svc.business-systems-automation.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/hero-img-06.png",
            "contentPath": "component:BusinessSystemsAutomationHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "softwarewow.nav.svc.business-systems-automation.hero",
            "index": 2,
            "staticFallback": "/images/hero-img/hero-img-07.png",
            "contentPath": "component:BusinessSystemsAutomationHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.services.custom-software-development",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "svc",
    "pageSlug": "custom-software-development",
    "routeSegment": "software",
    "path": "services/custom-software-development",
    "adminLabel": "SoftwareWOW / Custom Software Development",
    "apiName": "softwarewow-svc-custom-software-development-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-svc-custom-software-development-hero",
        "sectionKey": "softwarewow.nav.svc.custom-software-development.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.svc.custom-software-development.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "component:CustomSoftwareHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.svc.custom-software-development.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:CustomSoftwareHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whyCustomSoftware",
        "componentDisplayName": "Why Custom Software",
        "componentUid": "division-nav.softwarewow-svc-custom-software-development-why-custom-software",
        "sectionKey": "softwarewow.nav.svc.custom-software-development.whyCustomSoftware",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whyCustomSoftware.image1",
            "fieldName": "image1",
            "adminLabel": "Why Custom Software — image 1",
            "sectionKey": "softwarewow.nav.svc.custom-software-development.whyCustomSoftware",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:WhyCustomSoftware.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.services.mobile-applications",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "svc",
    "pageSlug": "mobile-applications",
    "routeSegment": "software",
    "path": "services/mobile-applications",
    "adminLabel": "SoftwareWOW / Mobile Applications",
    "apiName": "softwarewow-svc-mobile-applications-page",
    "sections": [
      {
        "attributeName": "capabilities",
        "componentDisplayName": "Capabilities",
        "componentUid": "division-nav.softwarewow-svc-mobile-applications-capabilities",
        "sectionKey": "softwarewow.nav.svc.mobile-applications.capabilities",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "capabilities.image1",
            "fieldName": "image1",
            "adminLabel": "Capabilities — image 1",
            "sectionKey": "softwarewow.nav.svc.mobile-applications.capabilities",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:Capabilities.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-svc-mobile-applications-hero",
        "sectionKey": "softwarewow.nav.svc.mobile-applications.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.svc.mobile-applications.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:MobileAppHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.svc.mobile-applications.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:MobileAppHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "ourProcess",
        "componentDisplayName": "Our Process",
        "componentUid": "division-nav.softwarewow-svc-mobile-applications-our-process",
        "sectionKey": "softwarewow.nav.svc.mobile-applications.ourProcess",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "ourProcess.image1",
            "fieldName": "image1",
            "adminLabel": "Our Process — image 1",
            "sectionKey": "softwarewow.nav.svc.mobile-applications.ourProcess",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:OurProcess.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.services.modernization-integrations",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "svc",
    "pageSlug": "modernization-integrations",
    "routeSegment": "software",
    "path": "services/modernization-integrations",
    "adminLabel": "SoftwareWOW / Modernization Integrations",
    "apiName": "softwarewow-svc-modernization-integrations-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-svc-modernization-integrations-hero",
        "sectionKey": "softwarewow.nav.svc.modernization-integrations.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:ModernizationHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "component:ModernizationHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeDo",
        "componentDisplayName": "What We Do",
        "componentUid": "division-nav.softwarewow-svc-modernization-integrations-what-we-do",
        "sectionKey": "softwarewow.nav.svc.modernization-integrations.whatWeDo",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeDo.image1",
            "fieldName": "image1",
            "adminLabel": "What We Do — image 1",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whatWeDo",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:WhatWeDo.tsx"
          },
          {
            "attributePath": "whatWeDo.image2",
            "fieldName": "image2",
            "adminLabel": "What We Do — image 2",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whatWeDo",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital%20transofrmation%202.svg",
            "contentPath": "component:WhatWeDo.tsx"
          },
          {
            "attributePath": "whatWeDo.image3",
            "fieldName": "image3",
            "adminLabel": "What We Do — image 3",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whatWeDo",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/SaaS%20Dev%202.svg",
            "contentPath": "component:WhatWeDo.tsx"
          },
          {
            "attributePath": "whatWeDo.image4",
            "fieldName": "image4",
            "adminLabel": "What We Do — image 4",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whatWeDo",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "component:WhatWeDo.tsx"
          },
          {
            "attributePath": "whatWeDo.image5",
            "fieldName": "image5",
            "adminLabel": "What We Do — image 5",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whatWeDo",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20and%20Automation%202.svg",
            "contentPath": "component:WhatWeDo.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whyModernize",
        "componentDisplayName": "Why Modernize",
        "componentUid": "division-nav.softwarewow-svc-modernization-integrations-why-modernize",
        "sectionKey": "softwarewow.nav.svc.modernization-integrations.whyModernize",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whyModernize.image1",
            "fieldName": "image1",
            "adminLabel": "Why Modernize — image 1",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whyModernize",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:WhyModernize.tsx"
          },
          {
            "attributePath": "whyModernize.image2",
            "fieldName": "image2",
            "adminLabel": "Why Modernize — image 2",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whyModernize",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital%20transofrmation%202.svg",
            "contentPath": "component:WhyModernize.tsx"
          },
          {
            "attributePath": "whyModernize.image3",
            "fieldName": "image3",
            "adminLabel": "Why Modernize — image 3",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whyModernize",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20and%20Automation%202.svg",
            "contentPath": "component:WhyModernize.tsx"
          },
          {
            "attributePath": "whyModernize.image4",
            "fieldName": "image4",
            "adminLabel": "Why Modernize — image 4",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whyModernize",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/SaaS%20Dev%202.svg",
            "contentPath": "component:WhyModernize.tsx"
          },
          {
            "attributePath": "whyModernize.image5",
            "fieldName": "image5",
            "adminLabel": "Why Modernize — image 5",
            "sectionKey": "softwarewow.nav.svc.modernization-integrations.whyModernize",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "component:WhyModernize.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.services.product-design-prototyping",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "svc",
    "pageSlug": "product-design-prototyping",
    "routeSegment": "software",
    "path": "services/product-design-prototyping",
    "adminLabel": "SoftwareWOW / Product Design Prototyping",
    "apiName": "softwarewow-svc-product-design-prototyping-page",
    "sections": [
      {
        "attributeName": "builtAroundPeople",
        "componentDisplayName": "Built Around People",
        "componentUid": "division-nav.softwarewow-svc-product-design-prototyping-built-around-people",
        "sectionKey": "softwarewow.nav.svc.product-design-prototyping.builtAroundPeople",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "builtAroundPeople.image1",
            "fieldName": "image1",
            "adminLabel": "Built Around People — image 1",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.builtAroundPeople",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "component:BuiltAroundPeople.tsx"
          },
          {
            "attributePath": "builtAroundPeople.image2",
            "fieldName": "image2",
            "adminLabel": "Built Around People — image 2",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.builtAroundPeople",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "component:BuiltAroundPeople.tsx"
          },
          {
            "attributePath": "builtAroundPeople.image3",
            "fieldName": "image3",
            "adminLabel": "Built Around People — image 3",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.builtAroundPeople",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "component:BuiltAroundPeople.tsx"
          },
          {
            "attributePath": "builtAroundPeople.image4",
            "fieldName": "image4",
            "adminLabel": "Built Around People — image 4",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.builtAroundPeople",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Branding%20%26%20Creative%202.svg",
            "contentPath": "component:BuiltAroundPeople.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-svc-product-design-prototyping-hero",
        "sectionKey": "softwarewow.nav.svc.product-design-prototyping.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "component:ProductDesignHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "component:ProductDesignHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeDesign",
        "componentDisplayName": "What We Design",
        "componentUid": "division-nav.softwarewow-svc-product-design-prototyping-what-we-design",
        "sectionKey": "softwarewow.nav.svc.product-design-prototyping.whatWeDesign",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeDesign.image1",
            "fieldName": "image1",
            "adminLabel": "What We Design — image 1",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.whatWeDesign",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/notes-with-words-and-female-hand-on-light-backgrou-2026-03-24-21-39-26-utc%201.svg",
            "contentPath": "component:WhatWeDesign.tsx"
          },
          {
            "attributePath": "whatWeDesign.image2",
            "fieldName": "image2",
            "adminLabel": "What We Design — image 2",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.whatWeDesign",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/ux-graphic-designer-planing-application-process-d-2026-03-11-00-50-35-utc%202.svg",
            "contentPath": "component:WhatWeDesign.tsx"
          },
          {
            "attributePath": "whatWeDesign.image3",
            "fieldName": "image3",
            "adminLabel": "What We Design — image 3",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.whatWeDesign",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "component:WhatWeDesign.tsx"
          },
          {
            "attributePath": "whatWeDesign.image4",
            "fieldName": "image4",
            "adminLabel": "What We Design — image 4",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.whatWeDesign",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Design 2.jpg",
            "contentPath": "component:WhatWeDesign.tsx"
          },
          {
            "attributePath": "whatWeDesign.image5",
            "fieldName": "image5",
            "adminLabel": "What We Design — image 5",
            "sectionKey": "softwarewow.nav.svc.product-design-prototyping.whatWeDesign",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "component:WhatWeDesign.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.services.software-support-improvement",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "svc",
    "pageSlug": "software-support-improvement",
    "routeSegment": "software",
    "path": "services/software-support-improvement",
    "adminLabel": "SoftwareWOW / Software Support Improvement",
    "apiName": "softwarewow-svc-software-support-improvement-page",
    "sections": [
      {
        "attributeName": "animatedSaasHeroImage",
        "componentDisplayName": "Animated Saas Hero Image",
        "componentUid": "division-nav.softwarewow-svc-software-support-improvement-animated-saas-hero-image",
        "sectionKey": "softwarewow.nav.svc.software-support-improvement.animatedSaasHeroImage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "animatedSaasHeroImage.image1",
            "fieldName": "image1",
            "adminLabel": "Animated Saas Hero Image — image 1",
            "sectionKey": "softwarewow.nav.svc.software-support-improvement.animatedSaasHeroImage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup%202%20Dark.png",
            "contentPath": "component:AnimatedSaasHeroImage.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "builtForSaasGrowth",
        "componentDisplayName": "Built For Saas Growth",
        "componentUid": "division-nav.softwarewow-svc-software-support-improvement-built-for-saas-growth",
        "sectionKey": "softwarewow.nav.svc.software-support-improvement.builtForSaasGrowth",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "builtForSaasGrowth.image1",
            "fieldName": "image1",
            "adminLabel": "Built For Saas Growth — image 1",
            "sectionKey": "softwarewow.nav.svc.software-support-improvement.builtForSaasGrowth",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/SaaS%20Dev%202.svg",
            "contentPath": "component:BuiltForSaasGrowth.tsx"
          },
          {
            "attributePath": "builtForSaasGrowth.image2",
            "fieldName": "image2",
            "adminLabel": "Built For Saas Growth — image 2",
            "sectionKey": "softwarewow.nav.svc.software-support-improvement.builtForSaasGrowth",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "component:BuiltForSaasGrowth.tsx"
          },
          {
            "attributePath": "builtForSaasGrowth.image3",
            "fieldName": "image3",
            "adminLabel": "Built For Saas Growth — image 3",
            "sectionKey": "softwarewow.nav.svc.software-support-improvement.builtForSaasGrowth",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:BuiltForSaasGrowth.tsx"
          },
          {
            "attributePath": "builtForSaasGrowth.image4",
            "fieldName": "image4",
            "adminLabel": "Built For Saas Growth — image 4",
            "sectionKey": "softwarewow.nav.svc.software-support-improvement.builtForSaasGrowth",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital%20transofrmation%202.svg",
            "contentPath": "component:BuiltForSaasGrowth.tsx"
          },
          {
            "attributePath": "builtForSaasGrowth.image5",
            "fieldName": "image5",
            "adminLabel": "Built For Saas Growth — image 5",
            "sectionKey": "softwarewow.nav.svc.software-support-improvement.builtForSaasGrowth",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:BuiltForSaasGrowth.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.services.web-applications",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "svc",
    "pageSlug": "web-applications",
    "routeSegment": "software",
    "path": "services/web-applications",
    "adminLabel": "SoftwareWOW / Web Applications",
    "apiName": "softwarewow-svc-web-applications-page",
    "sections": [
      {
        "attributeName": "builtForYourBusiness",
        "componentDisplayName": "Built For Your Business",
        "componentUid": "division-nav.softwarewow-svc-web-applications-built-for-your-business",
        "sectionKey": "softwarewow.nav.svc.web-applications.builtForYourBusiness",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "builtForYourBusiness.image1",
            "fieldName": "image1",
            "adminLabel": "Built For Your Business — image 1",
            "sectionKey": "softwarewow.nav.svc.web-applications.builtForYourBusiness",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:BuiltForYourBusiness.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-svc-web-applications-hero",
        "sectionKey": "softwarewow.nav.svc.web-applications.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.svc.web-applications.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:WebApplicationsHero.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.solutions.connect-my-tools",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "sol",
    "pageSlug": "connect-my-tools",
    "routeSegment": "software",
    "path": "solutions/connect-my-tools",
    "adminLabel": "SoftwareWOW / Connect My Tools",
    "apiName": "softwarewow-sol-connect-my-tools-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-sol-connect-my-tools-hero",
        "sectionKey": "softwarewow.nav.sol.connect-my-tools.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "component:ConnectMyToolsHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "integrationHub",
        "componentDisplayName": "Integration Hub",
        "componentUid": "division-nav.softwarewow-sol-connect-my-tools-integration-hub",
        "sectionKey": "softwarewow.nav.sol.connect-my-tools.integrationHub",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "integrationHub.image1",
            "fieldName": "image1",
            "adminLabel": "Integration Hub — image 1",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.integrationHub",
            "index": 0,
            "staticFallback": "/images/logo-wow-white.svg",
            "contentPath": "component:IntegrationHub.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theChallenge",
        "componentDisplayName": "The Challenge",
        "componentUid": "division-nav.softwarewow-sol-connect-my-tools-the-challenge",
        "sectionKey": "softwarewow.nav.sol.connect-my-tools.theChallenge",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theChallenge.image1",
            "fieldName": "image1",
            "adminLabel": "The Challenge — image 1",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.theChallenge",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/data-servers-close-up-2026-01-08-06-54-55-utc%202.svg",
            "contentPath": "component:TheChallenge.tsx"
          },
          {
            "attributePath": "theChallenge.image2",
            "fieldName": "image2",
            "adminLabel": "The Challenge — image 2",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.theChallenge",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/notes-with-words-and-female-hand-on-light-backgrou-2026-03-24-21-39-26-utc%201.svg",
            "contentPath": "component:TheChallenge.tsx"
          },
          {
            "attributePath": "theChallenge.image3",
            "fieldName": "image3",
            "adminLabel": "The Challenge — image 3",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.theChallenge",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/hands-in-unity-teamwork-with-a-robotic-limb-2026-01-08-00-16-05-utc%201.svg",
            "contentPath": "component:TheChallenge.tsx"
          },
          {
            "attributePath": "theChallenge.image4",
            "fieldName": "image4",
            "adminLabel": "The Challenge — image 4",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.theChallenge",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Intelligence%202.svg",
            "contentPath": "component:TheChallenge.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theDifference",
        "componentDisplayName": "The Difference",
        "componentUid": "division-nav.softwarewow-sol-connect-my-tools-the-difference",
        "sectionKey": "softwarewow.nav.sol.connect-my-tools.theDifference",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theDifference.image1",
            "fieldName": "image1",
            "adminLabel": "The Difference — image 1",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.theDifference",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/WOW%20Hub.svg",
            "contentPath": "component:TheDifference.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCanConnect",
        "componentDisplayName": "What We Can Connect",
        "componentUid": "division-nav.softwarewow-sol-connect-my-tools-what-we-can-connect",
        "sectionKey": "softwarewow.nav.sol.connect-my-tools.whatWeCanConnect",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCanConnect.image1",
            "fieldName": "image1",
            "adminLabel": "What We Can Connect — image 1",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.whatWeCanConnect",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Sales%20Acceleration%203.svg",
            "contentPath": "component:WhatWeCanConnect.tsx"
          },
          {
            "attributePath": "whatWeCanConnect.image2",
            "fieldName": "image2",
            "adminLabel": "What We Can Connect — image 2",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.whatWeCanConnect",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:WhatWeCanConnect.tsx"
          },
          {
            "attributePath": "whatWeCanConnect.image3",
            "fieldName": "image3",
            "adminLabel": "What We Can Connect — image 3",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.whatWeCanConnect",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "component:WhatWeCanConnect.tsx"
          },
          {
            "attributePath": "whatWeCanConnect.image4",
            "fieldName": "image4",
            "adminLabel": "What We Can Connect — image 4",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.whatWeCanConnect",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Marketing%20%26%20Growth.svg",
            "contentPath": "component:WhatWeCanConnect.tsx"
          },
          {
            "attributePath": "whatWeCanConnect.image5",
            "fieldName": "image5",
            "adminLabel": "What We Can Connect — image 5",
            "sectionKey": "softwarewow.nav.sol.connect-my-tools.whatWeCanConnect",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20Automation%203.svg",
            "contentPath": "component:WhatWeCanConnect.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.solutions.create-a-mobile-experience",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "sol",
    "pageSlug": "create-a-mobile-experience",
    "routeSegment": "software",
    "path": "solutions/create-a-mobile-experience",
    "adminLabel": "SoftwareWOW / Create A Mobile Experience",
    "apiName": "softwarewow-sol-create-a-mobile-experience-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-sol-create-a-mobile-experience-hero",
        "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.hero",
            "index": 0,
            "staticFallback": "/images/hero-img/startup-hero-1.jpg",
            "contentPath": "component:CreateMobileExperienceHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.hero",
            "index": 1,
            "staticFallback": "/images/hero-img/startup-hero-2.jpg",
            "contentPath": "component:CreateMobileExperienceHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theDifference",
        "componentDisplayName": "The Difference",
        "componentUid": "division-nav.softwarewow-sol-create-a-mobile-experience-the-difference",
        "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.theDifference",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theDifference.image1",
            "fieldName": "image1",
            "adminLabel": "The Difference — image 1",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.theDifference",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Portfolio%201.svg",
            "contentPath": "component:TheDifference.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theSolution",
        "componentDisplayName": "The Solution",
        "componentUid": "division-nav.softwarewow-sol-create-a-mobile-experience-the-solution",
        "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.theSolution",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theSolution.image1",
            "fieldName": "image1",
            "adminLabel": "The Solution — image 1",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.theSolution",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Social%202%201.svg",
            "contentPath": "component:TheSolution.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCanBuild",
        "componentDisplayName": "What We Can Build",
        "componentUid": "division-nav.softwarewow-sol-create-a-mobile-experience-what-we-can-build",
        "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.whatWeCanBuild",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCanBuild.image1",
            "fieldName": "image1",
            "adminLabel": "What We Can Build — image 1",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.whatWeCanBuild",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Social%202%201.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image2",
            "fieldName": "image2",
            "adminLabel": "What We Can Build — image 2",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.whatWeCanBuild",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image3",
            "fieldName": "image3",
            "adminLabel": "What We Can Build — image 3",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.whatWeCanBuild",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client%20Portal%202.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image4",
            "fieldName": "image4",
            "adminLabel": "What We Can Build — image 4",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.whatWeCanBuild",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image5",
            "fieldName": "image5",
            "adminLabel": "What We Can Build — image 5",
            "sectionKey": "softwarewow.nav.sol.create-a-mobile-experience.whatWeCanBuild",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/WOW%20Hub.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.solutions.launch-a-digital-product",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "sol",
    "pageSlug": "launch-a-digital-product",
    "routeSegment": "software",
    "path": "solutions/launch-a-digital-product",
    "adminLabel": "SoftwareWOW / Launch A Digital Product",
    "apiName": "softwarewow-sol-launch-a-digital-product-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-sol-launch-a-digital-product-hero",
        "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Startup%20laiunch%202.svg",
            "contentPath": "component:LaunchDigitalProductHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/SaaS%20Dev%202.svg",
            "contentPath": "component:LaunchDigitalProductHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.hero",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "component:LaunchDigitalProductHero.tsx"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.hero",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/friends-looking-at-their-mobile-phone-on-winter-da-2026-01-07-00-16-22-utc%202.svg",
            "contentPath": "component:LaunchDigitalProductHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theDifference",
        "componentDisplayName": "The Difference",
        "componentUid": "division-nav.softwarewow-sol-launch-a-digital-product-the-difference",
        "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.theDifference",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theDifference.image1",
            "fieldName": "image1",
            "adminLabel": "The Difference — image 1",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.theDifference",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital%20transofrmation%202.svg",
            "contentPath": "component:TheDifference.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theSolution",
        "componentDisplayName": "The Solution",
        "componentUid": "division-nav.softwarewow-sol-launch-a-digital-product-the-solution",
        "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.theSolution",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theSolution.image1",
            "fieldName": "image1",
            "adminLabel": "The Solution — image 1",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.theSolution",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/ux-graphic-designer-planning-application-process-d-2026-03-11-00-50-35-utc%202.svg",
            "contentPath": "component:TheSolution.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCanBuild",
        "componentDisplayName": "What We Can Build",
        "componentUid": "division-nav.softwarewow-sol-launch-a-digital-product-what-we-can-build",
        "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.whatWeCanBuild",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCanBuild.image1",
            "fieldName": "image1",
            "adminLabel": "What We Can Build — image 1",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.whatWeCanBuild",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/new-modern-rocket-with-smoke-and-blast-successfull-2026-03-10-22-19-55-utc%202.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image2",
            "fieldName": "image2",
            "adminLabel": "What We Can Build — image 2",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.whatWeCanBuild",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image3",
            "fieldName": "image3",
            "adminLabel": "What We Can Build — image 3",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.whatWeCanBuild",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/engineer-and-coworker-use-ai-cognitive-computing-o-2026-01-11-10-54-36-utc%202.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image4",
            "fieldName": "image4",
            "adminLabel": "What We Can Build — image 4",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.whatWeCanBuild",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Social%202%201.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image5",
            "fieldName": "image5",
            "adminLabel": "What We Can Build — image 5",
            "sectionKey": "softwarewow.nav.sol.launch-a-digital-product.whatWeCanBuild",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client%20Portal%202.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.solutions.manage-my-business",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "sol",
    "pageSlug": "manage-my-business",
    "routeSegment": "software",
    "path": "solutions/manage-my-business",
    "adminLabel": "SoftwareWOW / Manage My Business",
    "apiName": "softwarewow-sol-manage-my-business-page",
    "sections": [
      {
        "attributeName": "connectedBusinessSolution",
        "componentDisplayName": "Connected Business Solution",
        "componentUid": "division-nav.softwarewow-sol-manage-my-business-connected-business-solution",
        "sectionKey": "softwarewow.nav.sol.manage-my-business.connectedBusinessSolution",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "connectedBusinessSolution.image1",
            "fieldName": "image1",
            "adminLabel": "Connected Business Solution — image 1",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.connectedBusinessSolution",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:ConnectedBusinessSolution.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-sol-manage-my-business-hero",
        "sectionKey": "softwarewow.nav.sol.manage-my-business.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/SaaS Dev 2.svg",
            "contentPath": "component:ManageMyBusinessHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Business growth.svg",
            "contentPath": "component:ManageMyBusinessHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theDifference",
        "componentDisplayName": "The Difference",
        "componentUid": "division-nav.softwarewow-sol-manage-my-business-the-difference",
        "sectionKey": "softwarewow.nav.sol.manage-my-business.theDifference",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theDifference.image1",
            "fieldName": "image1",
            "adminLabel": "The Difference — image 1",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.theDifference",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital transofrmation 2.svg",
            "contentPath": "component:TheDifference.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCanBuild",
        "componentDisplayName": "What We Can Build",
        "componentUid": "division-nav.softwarewow-sol-manage-my-business-what-we-can-build",
        "sectionKey": "softwarewow.nav.sol.manage-my-business.whatWeCanBuild",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCanBuild.image1",
            "fieldName": "image1",
            "adminLabel": "What We Can Build — image 1",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.whatWeCanBuild",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image2",
            "fieldName": "image2",
            "adminLabel": "What We Can Build — image 2",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.whatWeCanBuild",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/trading-workplace-with-monitor-and-laptop-with-sto-2026-01-08-22-10-11-utc%202.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image3",
            "fieldName": "image3",
            "adminLabel": "What We Can Build — image 3",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.whatWeCanBuild",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI and Automation 2.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image4",
            "fieldName": "image4",
            "adminLabel": "What We Can Build — image 4",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.whatWeCanBuild",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Softwarewow%201%201.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image5",
            "fieldName": "image5",
            "adminLabel": "What We Can Build — image 5",
            "sectionKey": "softwarewow.nav.sol.manage-my-business.whatWeCanBuild",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/digital transofrmation 2.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "software.solutions.serve-my-customers",
    "divisionId": "softwareWow",
    "apiSlug": "softwarewow",
    "kind": "sol",
    "pageSlug": "serve-my-customers",
    "routeSegment": "software",
    "path": "solutions/serve-my-customers",
    "adminLabel": "SoftwareWOW / Serve My Customers",
    "apiName": "softwarewow-sol-serve-my-customers-page",
    "sections": [
      {
        "attributeName": "connectedExpertise",
        "componentDisplayName": "Connected Expertise",
        "componentUid": "division-nav.softwarewow-sol-serve-my-customers-connected-expertise",
        "sectionKey": "softwarewow.nav.sol.serve-my-customers.connectedExpertise",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "connectedExpertise.image1",
            "fieldName": "image1",
            "adminLabel": "Connected Expertise — image 1",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.connectedExpertise",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Website%201%202.svg",
            "contentPath": "component:ConnectedExpertise.tsx"
          },
          {
            "attributePath": "connectedExpertise.image2",
            "fieldName": "image2",
            "adminLabel": "Connected Expertise — image 2",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.connectedExpertise",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/Social%203.svg",
            "contentPath": "component:ConnectedExpertise.tsx"
          },
          {
            "attributePath": "connectedExpertise.image3",
            "fieldName": "image3",
            "adminLabel": "Connected Expertise — image 3",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.connectedExpertise",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client%20Portal%202.svg",
            "contentPath": "component:ConnectedExpertise.tsx"
          },
          {
            "attributePath": "connectedExpertise.image4",
            "fieldName": "image4",
            "adminLabel": "Connected Expertise — image 4",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.connectedExpertise",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI%20and%20Automation%202.svg",
            "contentPath": "component:ConnectedExpertise.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.softwarewow-sol-serve-my-customers-hero",
        "sectionKey": "softwarewow.nav.sol.serve-my-customers.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.hero",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client%20Portal%202.svg",
            "contentPath": "component:ServeMyCustomersHero.tsx"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.hero",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/friends-looking-at-their-mobile-phone-on-winter-da-2026-01-07-00-16-22-utc%202.svg",
            "contentPath": "component:ServeMyCustomersHero.tsx"
          },
          {
            "attributePath": "hero.image3",
            "fieldName": "image3",
            "adminLabel": "Hero — image 3",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.hero",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Help%20and%20support.svg",
            "contentPath": "component:ServeMyCustomersHero.tsx"
          },
          {
            "attributePath": "hero.image4",
            "fieldName": "image4",
            "adminLabel": "Hero — image 4",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.hero",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Social%203.svg",
            "contentPath": "component:ServeMyCustomersHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theDifference",
        "componentDisplayName": "The Difference",
        "componentUid": "division-nav.softwarewow-sol-serve-my-customers-the-difference",
        "sectionKey": "softwarewow.nav.sol.serve-my-customers.theDifference",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theDifference.image1",
            "fieldName": "image1",
            "adminLabel": "The Difference — image 1",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.theDifference",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/woman-using-laptop-with-technology-background-disp-2026-03-19-02-04-49-utc 1.svg",
            "contentPath": "component:TheDifference.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "theSolution",
        "componentDisplayName": "The Solution",
        "componentUid": "division-nav.softwarewow-sol-serve-my-customers-the-solution",
        "sectionKey": "softwarewow.nav.sol.serve-my-customers.theSolution",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "theSolution.image1",
            "fieldName": "image1",
            "adminLabel": "The Solution — image 1",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.theSolution",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/ux-graphic-designer-planning-application-process-d-2026-03-11-00-50-35-utc%202.svg",
            "contentPath": "component:TheSolution.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeCanBuild",
        "componentDisplayName": "What We Can Build",
        "componentUid": "division-nav.softwarewow-sol-serve-my-customers-what-we-can-build",
        "sectionKey": "softwarewow.nav.sol.serve-my-customers.whatWeCanBuild",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeCanBuild.image1",
            "fieldName": "image1",
            "adminLabel": "What We Can Build — image 1",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.whatWeCanBuild",
            "index": 0,
            "staticFallback": "/images/wow/LandingPageNaveBare/Client Portal 2.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image2",
            "fieldName": "image2",
            "adminLabel": "What We Can Build — image 2",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.whatWeCanBuild",
            "index": 1,
            "staticFallback": "/images/wow/LandingPageNaveBare/friends-looking-at-their-mobile-phone-on-winter-da-2026-01-07-00-16-22-utc 2.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image3",
            "fieldName": "image3",
            "adminLabel": "What We Can Build — image 3",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.whatWeCanBuild",
            "index": 2,
            "staticFallback": "/images/wow/LandingPageNaveBare/Help and support.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image4",
            "fieldName": "image4",
            "adminLabel": "What We Can Build — image 4",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.whatWeCanBuild",
            "index": 3,
            "staticFallback": "/images/wow/LandingPageNaveBare/Meet 1.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          },
          {
            "attributePath": "whatWeCanBuild.image5",
            "fieldName": "image5",
            "adminLabel": "What We Can Build — image 5",
            "sectionKey": "softwarewow.nav.sol.serve-my-customers.whatWeCanBuild",
            "index": 4,
            "staticFallback": "/images/wow/LandingPageNaveBare/AI Automation 3.svg",
            "contentPath": "component:WhatWeCanBuild.tsx"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.accessible-web-experiences",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "accessible-web-experiences",
    "routeSegment": "websites",
    "path": "services/accessible-web-experiences",
    "adminLabel": "WOW Websites / Accessible Web Experiences",
    "apiName": "wowwebsites-svc-accessible-web-experiences-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-accessible-web-experiences-hero",
        "sectionKey": "wowwebsites.nav.svc.accessible-web-experiences.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowwebsites.nav.svc.accessible-web-experiences.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowwebsites.nav.svc.accessible-web-experiences.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "component:AccessibleWebHero.tsx"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeImprove",
        "componentDisplayName": "What We Improve",
        "componentUid": "division-nav.wowwebsites-svc-accessible-web-experiences-what-we-improve",
        "sectionKey": "wowwebsites.nav.svc.accessible-web-experiences.whatWeImprove",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeImprove.image1",
            "fieldName": "image1",
            "adminLabel": "What We Improve — image 1",
            "sectionKey": "wowwebsites.nav.svc.accessible-web-experiences.whatWeImprove",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "whatWeImprove.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.business-websites",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "business-websites",
    "routeSegment": "websites",
    "path": "services/business-websites",
    "adminLabel": "WOW Websites / Business Websites",
    "apiName": "wowwebsites-svc-business-websites-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-business-websites-hero",
        "sectionKey": "wowwebsites.nav.svc.business-websites.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowwebsites.nav.svc.business-websites.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "hero.images[0]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowwebsites-svc-business-websites-advantage",
        "sectionKey": "wowwebsites.nav.svc.business-websites.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowwebsites.nav.svc.business-websites.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "advantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.conversion-optimization",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "conversion-optimization",
    "routeSegment": "websites",
    "path": "services/conversion-optimization",
    "adminLabel": "WOW Websites / Conversion Optimization",
    "apiName": "wowwebsites-svc-conversion-optimization-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-conversion-optimization-hero",
        "sectionKey": "wowwebsites.nav.svc.conversion-optimization.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowwebsites.nav.svc.conversion-optimization.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 2.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowwebsites.nav.svc.conversion-optimization.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowwebsites-svc-conversion-optimization-advantage",
        "sectionKey": "wowwebsites.nav.svc.conversion-optimization.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowwebsites.nav.svc.conversion-optimization.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "advantage.items[0].image"
          },
          {
            "attributePath": "advantage.image2",
            "fieldName": "image2",
            "adminLabel": "Advantage — image 2",
            "sectionKey": "wowwebsites.nav.svc.conversion-optimization.advantage",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Website 2.jpg",
            "contentPath": "advantage.items[1].image"
          },
          {
            "attributePath": "advantage.image3",
            "fieldName": "image3",
            "adminLabel": "Advantage — image 3",
            "sectionKey": "wowwebsites.nav.svc.conversion-optimization.advantage",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "advantage.items[2].image"
          },
          {
            "attributePath": "advantage.image4",
            "fieldName": "image4",
            "adminLabel": "Advantage — image 4",
            "sectionKey": "wowwebsites.nav.svc.conversion-optimization.advantage",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "advantage.items[3].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.ecommerce-websites",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "ecommerce-websites",
    "routeSegment": "websites",
    "path": "services/ecommerce-websites",
    "adminLabel": "WOW Websites / Ecommerce Websites",
    "apiName": "wowwebsites-svc-ecommerce-websites-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-ecommerce-websites-hero",
        "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Website 2.jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeBuild",
        "componentDisplayName": "What We Build",
        "componentUid": "division-nav.wowwebsites-svc-ecommerce-websites-what-we-build",
        "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.whatWeBuild",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeBuild.image1",
            "fieldName": "image1",
            "adminLabel": "What We Build — image 1",
            "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.whatWeBuild",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "whatWeBuild.image"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "growthPieces",
        "componentDisplayName": "Growth Pieces",
        "componentUid": "division-nav.wowwebsites-svc-ecommerce-websites-growth-pieces",
        "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.growthPieces",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "growthPieces.image1",
            "fieldName": "image1",
            "adminLabel": "Growth Pieces — image 1",
            "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.growthPieces",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "growthPieces.items[0].image"
          },
          {
            "attributePath": "growthPieces.image2",
            "fieldName": "image2",
            "adminLabel": "Growth Pieces — image 2",
            "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.growthPieces",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Website 2.jpg",
            "contentPath": "growthPieces.items[1].image"
          },
          {
            "attributePath": "growthPieces.image3",
            "fieldName": "image3",
            "adminLabel": "Growth Pieces — image 3",
            "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.growthPieces",
            "index": 2,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "growthPieces.items[2].image"
          },
          {
            "attributePath": "growthPieces.image4",
            "fieldName": "image4",
            "adminLabel": "Growth Pieces — image 4",
            "sectionKey": "wowwebsites.nav.svc.ecommerce-websites.growthPieces",
            "index": 3,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "growthPieces.items[3].image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.landing-pages",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "landing-pages",
    "routeSegment": "websites",
    "path": "services/landing-pages",
    "adminLabel": "WOW Websites / Landing Pages",
    "apiName": "wowwebsites-svc-landing-pages-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-landing-pages-hero",
        "sectionKey": "wowwebsites.nav.svc.landing-pages.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowwebsites.nav.svc.landing-pages.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 2.jpg",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowwebsites-svc-landing-pages-advantage",
        "sectionKey": "wowwebsites.nav.svc.landing-pages.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowwebsites.nav.svc.landing-pages.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "advantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.multilingual-websites",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "multilingual-websites",
    "routeSegment": "websites",
    "path": "services/multilingual-websites",
    "adminLabel": "WOW Websites / Multilingual Websites",
    "apiName": "wowwebsites-svc-multilingual-websites-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-multilingual-websites-hero",
        "sectionKey": "wowwebsites.nav.svc.multilingual-websites.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.image1",
            "fieldName": "image1",
            "adminLabel": "Hero — image 1",
            "sectionKey": "wowwebsites.nav.svc.multilingual-websites.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 2.jpg",
            "contentPath": "hero.images[0]"
          },
          {
            "attributePath": "hero.image2",
            "fieldName": "image2",
            "adminLabel": "Hero — image 2",
            "sectionKey": "wowwebsites.nav.svc.multilingual-websites.hero",
            "index": 1,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "hero.images[1]"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "whatWeImprove",
        "componentDisplayName": "What We Improve",
        "componentUid": "division-nav.wowwebsites-svc-multilingual-websites-what-we-improve",
        "sectionKey": "wowwebsites.nav.svc.multilingual-websites.whatWeImprove",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "whatWeImprove.image1",
            "fieldName": "image1",
            "adminLabel": "What We Improve — image 1",
            "sectionKey": "wowwebsites.nav.svc.multilingual-websites.whatWeImprove",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "whatWeImprove.image"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.website-optimization",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "website-optimization",
    "routeSegment": "websites",
    "path": "services/website-optimization",
    "adminLabel": "WOW Websites / Website Optimization",
    "apiName": "wowwebsites-svc-website-optimization-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-website-optimization-hero",
        "sectionKey": "wowwebsites.nav.svc.website-optimization.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowwebsites.nav.svc.website-optimization.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      }
    ]
  },
  {
    "pageId": "websites.services.website-redesigns",
    "divisionId": "wowWebsites",
    "apiSlug": "wowwebsites",
    "kind": "svc",
    "pageSlug": "website-redesigns",
    "routeSegment": "websites",
    "path": "services/website-redesigns",
    "adminLabel": "WOW Websites / Website Redesigns",
    "apiName": "wowwebsites-svc-website-redesigns-page",
    "sections": [
      {
        "attributeName": "hero",
        "componentDisplayName": "Hero",
        "componentUid": "division-nav.wowwebsites-svc-website-redesigns-hero",
        "sectionKey": "wowwebsites.nav.svc.website-redesigns.hero",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "hero.media",
            "fieldName": "media",
            "adminLabel": "Hero — media",
            "sectionKey": "wowwebsites.nav.svc.website-redesigns.hero",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Website 1.jpg",
            "contentPath": "hero.media"
          }
        ],
        "legacySlots": []
      },
      {
        "attributeName": "advantage",
        "componentDisplayName": "Advantage",
        "componentUid": "division-nav.wowwebsites-svc-website-redesigns-advantage",
        "sectionKey": "wowwebsites.nav.svc.website-redesigns.advantage",
        "contentMode": "imageSlots",
        "slots": [
          {
            "attributePath": "advantage.image1",
            "fieldName": "image1",
            "adminLabel": "Advantage — image 1",
            "sectionKey": "wowwebsites.nav.svc.website-redesigns.advantage",
            "index": 0,
            "staticFallback": "/images/wow/Hero/devision/Mockup 2 Dark.png",
            "contentPath": "advantage.image"
          }
        ],
        "legacySlots": []
      }
    ]
  }
] as const;

export function pageDefByPageId(pageId: string): DivisionNavPageDef | undefined {
  return DIVISION_NAV_PAGE_DEFS.find((d) => d.pageId === pageId);
}

export function pageDefByApiName(apiName: string): DivisionNavPageDef | undefined {
  return DIVISION_NAV_PAGE_DEFS.find((d) => d.apiName === apiName);
}
