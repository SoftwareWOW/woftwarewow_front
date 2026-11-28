import { divisionNavBarImage } from '@/components/wow/nav/landing-nav-images'

const marketingServices = 'WOW Marketing/Services'
const marketingSolutions = 'WOW Marketing/Solutions'
const softwareServices = 'SoftwareWOW/Services'
const softwareSolutions = 'SoftwareWOW/Solutions'
const websites = 'WOW Websites'
const design = 'WOW Design'
const intelligentAi = 'WOW Intelligent/AI Solutions'
const intelligentUseCases = 'WOW Intelligent/Use Cases'
const accelerateServices = 'WOW Accelerate/Services'
const accelerateSolutions = 'WOW Accelerate/Solutions'
const social = 'WOW Social'
const host = 'WOW Host'

/** Mega-menu detail panel images keyed by nav item id (division mega-nav pills). */
export const divisionNavBarImageByNavId: Record<string, string> = {
  // WOW Marketing — services
  searchEngineOptimization: divisionNavBarImage(
    marketingServices,
    '1. Search Engine Optimization.jpg',
  ),
  payPerClickAdvertising: divisionNavBarImage(
    marketingServices,
    '2. Pay-Per-Click Advertising.jpg',
  ),
  socialMediaMarketing: divisionNavBarImage(marketingServices, '3. Social Media Marketing.jpg'),
  contentMarketing: divisionNavBarImage(marketingServices, '4. Content Marketing.jpg'),
  emailMarketing: divisionNavBarImage(marketingServices, '5. Email marketing.jpg'),
  marketingAutomationService: divisionNavBarImage(
    marketingServices,
    '6. Marketing Automation.jpg',
  ),
  leadGenerationService: divisionNavBarImage(marketingServices, '7. Lead Generation.jpg'),
  analyticsReporting: divisionNavBarImage(marketingServices, '8. Analytics & Reporting.jpg'),
  localSeo: divisionNavBarImage(marketingServices, '9. Local SEO.jpg'),
  digitalStrategy: divisionNavBarImage(marketingServices, '10. Digital Strategy.jpg'),

  // WOW Marketing — solutions
  brandAwarenessVisibility: divisionNavBarImage(
    marketingSolutions,
    '1. Brand Awareness & Visibility.jpg',
  ),
  leadGenerationCustomerAcquisition: divisionNavBarImage(
    marketingSolutions,
    '2. Lead Generation & Customer Acquisition.jpg',
  ),
  ecommerceSalesGrowth: divisionNavBarImage(
    marketingSolutions,
    '3. eCommerce & Sales Growth.jpg',
  ),
  productLaunchGoToMarket: divisionNavBarImage(
    marketingSolutions,
    '4. Product Launch & Go-to-Market.jpg',
  ),
  customerRetentionEngagement: divisionNavBarImage(
    marketingSolutions,
    '5. Customer Retention & Engagement.jpg',
  ),
  marketingPerformanceOptimization: divisionNavBarImage(
    marketingSolutions,
    '6. Marketing Performance & Optimization.jpg',
  ),

  // SoftwareWOW — services
  customSoftwareDevelopment: divisionNavBarImage(softwareServices, '1. Custom software.jpg'),
  webApplications: divisionNavBarImage(softwareServices, '2. Web & Mobile app.jpg'),
  mobileApplications: divisionNavBarImage(softwareServices, '2. Web & Mobile app.jpg'),
  businessSystemsAutomation: divisionNavBarImage(softwareServices, '3. Business system.jpg'),
  productDesignPrototyping: divisionNavBarImage(
    softwareServices,
    '4. Product Design & Prototyping.jpg',
  ),
  integrationsModernization: divisionNavBarImage(
    softwareServices,
    '5. Integrations & Modernization.jpg',
  ),
  softwareSupportImprovement: divisionNavBarImage(
    softwareServices,
    '6. Software Support & Improvement.jpg',
  ),

  // SoftwareWOW — solutions
  manageMyBusiness: divisionNavBarImage(softwareSolutions, '1. Manage My Business.jpg'),
  serveMyCustomers: divisionNavBarImage(softwareSolutions, '2. Serve My Customers.jpg'),
  launchDigitalProduct: divisionNavBarImage(softwareSolutions, '3. Launch a Digital Product.jpg'),
  connectMyTools: divisionNavBarImage(softwareSolutions, '4. Connect My Tools.jpg'),
  createMobileExperience: divisionNavBarImage(
    softwareSolutions,
    '5. Create a Mobile Experience.jpg',
  ),

  // WOW Websites
  businessWebsites: divisionNavBarImage(websites, '1. Business Websites.jpg'),
  ecommerceWebsites: divisionNavBarImage(websites, '2. eCommerce Websites.jpg'),
  websiteRedesigns: divisionNavBarImage(websites, '3. Website Redesigns.jpg'),
  landingPages: divisionNavBarImage(websites, '4. Landing pages.jpg'),
  accessibleWebExperiences: divisionNavBarImage(websites, '5.Accessible Web Experiences.jpg'),
  multilingualWebsites: divisionNavBarImage(websites, '6. Multilingual Websites.jpg'),
  websiteOptimization: divisionNavBarImage(websites, '7. Website Optimization.jpg'),
  conversionOptimization: divisionNavBarImage(websites, '8. Conversion Optimization.jpg'),

  // WOW Design
  brandIdentityStrategy: divisionNavBarImage(design, '1. Brand Identity & Strategy.jpg'),
  graphicMarketingDesign: divisionNavBarImage(design, '2. Graphic & Marketing Design.jpg'),
  uiUxDigitalDesign: divisionNavBarImage(design, '3. UI UX Design.jpg'),
  videoMotionCreativeContent: divisionNavBarImage(
    design,
    '4. Video, Motion & Creative Content.jpg',
  ),

  // WOW Intelligent — AI solutions
  aiAssistantsChatbots: divisionNavBarImage(
    intelligentAi,
    '1. AI Assistants & Chatbots.jpg',
  ),
  intelligentAutomation: divisionNavBarImage(intelligentAi, '2. Intelligent Automation.jpg'),
  businessIntelligencePredictiveInsights: divisionNavBarImage(
    intelligentAi,
    '3. Business Intelligence & Predictive Insights.jpg',
  ),

  // WOW Intelligent — use cases
  useCaseSales: divisionNavBarImage(intelligentUseCases, '1. Sales (2).jpg'),
  useCaseMarketing: divisionNavBarImage(intelligentUseCases, '2. Marketing.jpg'),
  useCaseCustomerService: divisionNavBarImage(intelligentUseCases, '3. Customer Service.jpg'),
  useCaseOperations: divisionNavBarImage(intelligentUseCases, '4. Operations.jpg'),

  // WOW Accelerate — services
  leadGeneration: divisionNavBarImage(accelerateServices, '1. Lead Generation.jpg'),
  appointmentSettingOutreach: divisionNavBarImage(
    accelerateServices,
    '7. Appointment Setting & Outreach.jpg',
  ),
  salesFunnelDevelopment: divisionNavBarImage(
    accelerateServices,
    '2. Sales Funnel Development.jpg',
  ),
  leadQualificationNurturing: divisionNavBarImage(
    accelerateServices,
    '8. Lead Qualification & Nurturing.jpg',
  ),
  crmSetupOptimization: divisionNavBarImage(
    accelerateServices,
    '3. CRM Setup & Optimization.jpg',
  ),
  salesAutomation: divisionNavBarImage(accelerateServices, '4. Sales Automation.jpg'),
  salesAnalyticsReporting: divisionNavBarImage(
    accelerateServices,
    '5. Sales Analytics & Reporting.jpg',
  ),
  salesProcessOptimization: divisionNavBarImage(
    accelerateServices,
    '6. Sales Process Optimization.jpg',
  ),

  // WOW Accelerate — solutions
  leadGenerationOutbound: divisionNavBarImage(
    accelerateSolutions,
    '1. Lead Generation & Outbound.jpg',
  ),
  salesFunnelsConversion: divisionNavBarImage(
    accelerateSolutions,
    '2.  Sales Funnels & Conversion.jpg',
  ),
  crmSalesSystems: divisionNavBarImage(accelerateSolutions, '3. CRM & Sales Systems.jpg'),
  salesAutomationEnablement: divisionNavBarImage(
    accelerateSolutions,
    '4. Sales Automation & Enablement.jpg',
  ),

  // WOW Social
  socialMediaStrategyManagement: divisionNavBarImage(
    social,
    '1. Social Media Strategy & Management.jpg',
  ),
  socialInfluencerContentCreation: divisionNavBarImage(
    social,
    '2. Social & Influencer Content Creation.jpg',
  ),
  paidSocialAdvertisingCommunityManagement: divisionNavBarImage(
    social,
    '3. Paid Social Advertising & Community Management.jpg',
  ),

  // WOW Host — hosting services only (solutions keep landing-nav fallbacks)
  sharedWebHosting: divisionNavBarImage(host, '1. Shared Web Hosting.jpg'),
  vpsHosting: divisionNavBarImage(host, '2. VPS Hosting.jpg'),
  dedicatedServers: divisionNavBarImage(host, '3. Dedicated Servers.jpg'),
  cloudHosting: divisionNavBarImage(host, '4. Cloud Hosting.jpg'),
}
