import { divisionNavBarImageByNavId } from '@/data/divisionNavBarImageMap'
import { landingNavImage } from './landing-nav-images'
import type { LucideIcon } from 'lucide-react'
import {
  Award,
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  Calendar,
  Clapperboard,
  Cloud,
  Code2,
  Compass,
  Cpu,
  FileText,
  Filter,
  FolderOpen,
  Globe,
  GraduationCap,
  Headphones,
  Handshake,
  Heart,
  HeartPulse,
  HelpCircle,
  Landmark,
  LayoutGrid,
  Lightbulb,
  LineChart,
  Mail,
  MapPin,
  Megaphone,
  MoreHorizontal,
  Network,
  Newspaper,
  Palette,
  Plane,
  Receipt,
  RefreshCw,
  Rocket,
  Server,
  Shield,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  SwatchBook,
  Tag,
  Target,
  TrendingUp,
  Users,
  UsersRound,
  Workflow,
  Zap,
} from 'lucide-react'

/** Lucide icons for navigation menu items (links & packages). Division logos use nav-brand-assets.ts */
export const navMenuIcons = {
  // Company — About
  aboutUs: Building2,
  about: Building2,
  strategyCentre: Target,
  teamExperts: Users,
  whySmbs: Store,
  partners: Handshake,
  whyUs: Sparkles,
  ourProcess: Workflow,
  contact: Mail,

  // SoftwareWOW — Services
  customSoftware: Code2,
  customSoftwareDevelopment: Code2,
  webApplications: Globe,
  mobileApplications: Smartphone,
  businessSystemsAutomation: Workflow,
  productDesignPrototyping: Palette,
  integrationsModernization: RefreshCw,
  softwareSupportImprovement: HelpCircle,
  manageMyBusiness: Briefcase,
  serveMyCustomers: Users,
  launchDigitalProduct: Rocket,
  connectMyTools: Network,
  createMobileExperience: Smartphone,
  saasDevelopment: Cloud,
  mobileApps: Smartphone,
  modernizationIntegrations: RefreshCw,

  // SoftwareWOW — Solutions
  startupMvp: Rocket,
  businessSystems: Briefcase,
  saasProducts: Cloud,
  digitalTransformation: Zap,
  aiSolutions: Cpu,

  // SoftwareWOW — Work
  caseStudies: FileText,

  // WOW Marketing — Services
  searchEngineOptimization: TrendingUp,
  payPerClickAdvertising: Target,
  socialMediaMarketing: Share2,
  contentMarketing: FileText,
  emailMarketing: Mail,
  marketingAutomationService: Workflow,
  leadGenerationService: Users,
  analyticsReporting: LineChart,
  localSeo: MapPin,
  digitalStrategy: Compass,

  // WOW Marketing — Solutions
  brandAwarenessVisibility: Megaphone,
  leadGenerationCustomerAcquisition: Target,
  ecommerceSalesGrowth: ShoppingBag,
  productLaunchGoToMarket: Rocket,
  customerRetentionEngagement: Heart,
  marketingPerformanceOptimization: LineChart,

  // WOW Websites — Services
  businessWebsites: LayoutGrid,
  ecommerceWebsites: ShoppingBag,
  websiteRedesigns: RefreshCw,
  landingPages: Megaphone,
  accessibleWebExperiences: HeartPulse,
  multilingualWebsites: Globe,
  conversionOptimization: LineChart,
  websiteOptimization: Zap,

  // WOW Intelligence — AI Solutions & Use Cases
  aiAssistantsChatbots: Bot,
  intelligentAutomation: Workflow,
  businessIntelligencePredictiveInsights: LineChart,
  useCaseSales: TrendingUp,
  useCaseMarketing: Megaphone,
  useCaseCustomerService: Headphones,
  useCaseOperations: Briefcase,

  // WOW Accelerate — Services & Solutions
  leadGeneration: Target,
  salesFunnelDevelopment: Filter,
  crmSetupOptimization: Briefcase,
  salesAutomation: Workflow,
  salesAnalyticsReporting: LineChart,
  salesProcessOptimization: RefreshCw,
  appointmentSettingOutreach: Calendar,
  leadQualificationNurturing: Users,
  leadGenerationOutbound: Target,
  salesFunnelsConversion: Megaphone,
  crmSalesSystems: LayoutGrid,
  salesAutomationEnablement: Zap,

  // WOW Design — Services
  brandIdentityStrategy: SwatchBook,
  graphicMarketingDesign: Palette,
  uiUxDigitalDesign: LayoutGrid,
  videoMotionCreativeContent: Clapperboard,

  // WOW Social — Services
  socialMediaStrategyManagement: LineChart,
  socialInfluencerContentCreation: Megaphone,
  paidSocialAdvertisingCommunityManagement: UsersRound,

  // WOW Host — Hosting & Solutions
  sharedWebHosting: Server,
  vpsHosting: Cpu,
  dedicatedServers: LayoutGrid,
  cloudHosting: Cloud,
  hostDigitalIdentity: Globe,
  hostProfessionalEmail: Mail,
  hostProtectOnline: Shield,

  // WOW Impact — Services
  personalBranding: Award,
  thoughtLeadership: Lightbulb,
  reputationVisibility: TrendingUp,
  speakingMediaPresence: Megaphone,

  // WOW Events — Our Events & Services
  ourEventsConferencesSummits: Calendar,
  ourEventsBrandLaunches: Megaphone,
  ourEventsCorporateExperiences: Building2,
  ourEventsNetworkingCommunity: UsersRound,
  ourEventsHybridVirtual: Globe,
  eventsServicesConferencesCorporate: Briefcase,
  eventsServicesBrandLaunches: Sparkles,
  eventsServicesNetworkingCommunity: Handshake,
  eventsServicesHybridVirtual: Share2,

  // WOW Hub — Courses & Community
  hubCoursesMarketingGrowth: LineChart,
  hubCoursesDesignCreativity: Palette,
  hubCoursesTechnologyAi: Bot,
  hubCoursesSalesBusiness: Briefcase,
  hubCoursesLeadershipBranding: Award,
  hubCoursesCommunityCollaboration: UsersRound,
  hubCommunityAskDiscuss: HelpCircle,
  hubCommunityLiveSessions: GraduationCap,
  hubCommunityMeetConnect: Handshake,
  hubCommunityShareWork: Share2,

  // For You — Solutions
  buildLaunch: Rocket,
  softwareTechnology: Code2,
  marketingGrowth: TrendingUp,
  socialCommunity: UsersRound,
  salesRevenue: Receipt,
  aiAutomation: Bot,
  brandingCreative: Palette,
  hostingInfrastructure: Server,
  learningEvents: GraduationCap,

  // For You — Packages
  startupLaunchPackage: Rocket,
  businessGrowthPackage: LineChart,
  digitalTransformationPackage: Zap,
  aiAutomationPackage: Bot,
  saasProductDevelopmentPackage: Cloud,
  brandAuthorityPackage: Award,
  websiteGrowthEnginePackage: Megaphone,
  salesAccelerationPackage: TrendingUp,
  enterpriseInfrastructurePackage: Server,

  // Explore — Discover
  portfolio: FolderOpen,
  recentWorks: Calendar,
  clients: Users,
  partnerNetwork: Network,
  locations: MapPin,

  // Explore — Industries
  startupsEntrepreneurs: Lightbulb,
  professionalServices: Briefcase,
  retailEcommerce: ShoppingBag,
  healthcareWellness: HeartPulse,
  hospitalityTourism: Plane,
  financeRealEstate: Landmark,
  organizationsNonprofits: Handshake,
  educationTraining: BookOpen,
  technologySaas: Cloud,

  // More
  meet: Calendar,
  thinkTank: Lightbulb,
  quotation: FileText,
  clientPortal: LayoutGrid,
  whiteLabel: Tag,
  affiliate: Share2,
  insights: Newspaper,
  careers: Briefcase,
  helpSupport: HelpCircle,
  helpCenter: BookOpen,
  customerSupport: Headphones,
  brandKit: SwatchBook,
} as const satisfies Record<string, LucideIcon>

export type NavMenuIconId = keyof typeof navMenuIcons

/** Lucide icons for mobile bottom navigation tabs */
export const mobileBottomNavIcons = {
  company: Building2,
  forYou: Heart,
  explore: Compass,
  more: MoreHorizontal,
  // SoftwareWOW division
  services: Code2,
  solutions: Rocket,
  work: FolderOpen,
} as const satisfies Record<string, LucideIcon>

export type MobileBottomNavIconId = keyof typeof mobileBottomNavIcons

const cardsBase = '/images/wow/nav/cards'

function landingNav(...pathSegments: string[]) {
  return landingNavImage(...pathSegments)
}

function cardImage(filename: string) {
  return `${cardsBase}/${encodeURIComponent(filename)}`
}

/** Placeholder until WOW Events / Impact / Hub division_nav_bar folders are uploaded. */
const eventsPlaceholder = () => landingNav('Company', 'WOW Events.jpg')
const impactPlaceholder = () => landingNav('Company', 'WOW Impact.jpg')
const hubPlaceholder = () => cardImage('explore-default.jpg')

export const navCardImages = {
  default: cardImage('explore-default.jpg'),
  exploreDefault: cardImage('explore-default.jpg'),

  // Company — Divisions
  softwareWow: landingNav('Company', 'SoftwareWOW.jpg'),
  wowMarketing: landingNav('Company', 'WOW Markeing.jpg'),
  wowDesign: landingNav('Company', 'WOW Design.jpg'),
  wowIntelligence: landingNav('Company', 'WOW Intelligence.jpg'),
  wowSocial: landingNav('Company', 'WOW Social.jpg'),
  wowAccelerate: landingNav('Company', 'WOW accelerate.jpg'),
  wowWebsites: landingNav('Company', 'WOW Websites.jpg'),
  wowImpact: landingNav('Company', 'WOW Impact.jpg'),
  wowHost: landingNav('Company', 'WOW Host.jpg'),
  wowHub: hubPlaceholder(),
  wowEvents: landingNav('Company', 'WOW Events.jpg'),

  // Company — About
  aboutUs: landingNav('Company', 'About', 'About Us.jpg'),
  strategyCentre: landingNav('Company', 'About', 'Strategy Center.jpg'),
  teamExperts: landingNav('Company', 'About', 'Teams & Experts.jpg'),
  whySmbs: landingNav('Company', 'About', 'Why Smbs.jpg'),
  partners: landingNav('Company', 'About', 'Partner.jpg'),
  whyUs: landingNav('Company', 'About', 'Why us.jpg'),

  // For You — Solutions
  buildLaunch: landingNav('For You', 'Solutions', '1. Build & Launch.jpg'),
  softwareTechnology: landingNav('For You', 'Solutions', '2. Software & Tech.jpg'),
  marketingGrowth: landingNav('For You', 'Solutions', '3. Marketing and growth.jpg'),
  socialCommunity: landingNav('For You', 'Solutions', 'Social and Community.jpg'),
  salesRevenue: landingNav('For You', 'Solutions', 'Sales and growth.jpg'),
  aiAutomation: landingNav('For You', 'Solutions', 'AI & Automation.jpg'),
  brandingCreative: landingNav('For You', 'Solutions', 'Branding & creative.jpg'),
  hostingInfrastructure: landingNav('For You', 'Solutions', 'Hosting.jpg'),
  learningEvents: landingNav('For You', 'Solutions', 'Learning & Eventz.jpg'),

  // For You — Packages
  startupLaunchPackage: landingNav('For You', 'Packages', '1.Startup launch package.jpg'),
  businessGrowthPackage: landingNav('For You', 'Packages', '2. Business growth.jpg'),
  digitalTransformationPackage: landingNav('For You', 'Packages', '3. Digital transformation.jpg'),
  aiAutomationPackage: landingNav('For You', 'Packages', '4. AI Automation package.jpg'),
  saasProductDevelopmentPackage: landingNav('For You', 'Packages', '5. Saas development package.jpg'),
  brandAuthorityPackage: landingNav('For You', 'Packages', '6. Brand authority.jpg'),
  websiteGrowthEnginePackage: landingNav('For You', 'Packages', '7. Website grwoth enginge.jpg'),
  salesAccelerationPackage: landingNav('For You', 'Packages', '8. sales acceleration.jpg'),
  enterpriseInfrastructurePackage: landingNav('For You', 'Packages', '9. Enterprise.jpg'),

  // Explore — Discover
  portfolio: landingNav('Explore', 'Portfolio.jpg'),
  recentWorks: landingNav('Explore', 'Recent work.jpg'),
  clients: landingNav('Explore', 'Clients.jpg'),
  partnerNetwork: landingNav('Explore', 'Partner network.jpg'),
  locations: landingNav('Explore', 'Locations.jpg'),

  // Explore — Industries
  startupsEntrepreneurs: landingNav('Explore', 'Industries', 'Startup.jpg'),
  professionalServices: landingNav('Explore', 'Industries', 'professional services cropped.png'),
  retailEcommerce: landingNav('Explore', 'Industries', 'Retail Ecom.png'),
  healthcareWellness: landingNav('Explore', 'Industries', 'healthcare & wellness.png'),
  hospitalityTourism: landingNav('Explore', 'Industries', 'hospitality.png'),
  financeRealEstate: landingNav('Explore', 'Industries', 'finance & real estate.png'),
  organizationsNonprofits: landingNav('Explore', 'Industries', 'Organizations & Non profits.jpg'),
  educationTraining: landingNav('Explore', 'Industries', 'Education & Training.jpg'),
  technologySaas: landingNav('Explore', 'Industries', 'Tech & SaaS.jpg'),

  // More
  meet: landingNav('Company', 'About', 'Meet.jpg'),
  thinkTank: landingNav('More', 'Think Tank 1.jpg'),
  quotation: landingNav('More', 'Quotation request 2.jpg'),
  clientPortal: landingNav('More', 'Client Portal 2.jpg'),
  whiteLabel: landingNav('More', 'White Label 2.jpg'),
  affiliate: landingNav('More', 'affiliate and refereal 2.jpg'),
  insights: landingNav('More', 'Insights 2.jpg'),
  careers: landingNav('More', 'Careers 2.jpg'),
  helpSupport: landingNav('More', 'Dreamy Blue Lifebuoy Render 2.jpg'),
  helpCenter: landingNav('More', 'Dreamy Blue Lifebuoy Render 2.jpg'),
  customerSupport: landingNav('More', 'Client Portal 2.jpg'),
  brandKit: landingNav('More', 'Brand Kit 2.jpg'),

  // SoftwareWOW / Marketing / Websites / Intelligence / Accelerate / Design / Social / Host
  // detail panels are resolved via divisionNavBarImageByNavId (see getNavCardImage).
  // Keep fallbacks here for any id not covered by that map.
  customSoftwareDevelopment: landingNav('Company', 'SoftwareWOW.jpg'),
  webApplications: landingNav('Company', 'WOW Websites.jpg'),
  mobileApplications: landingNav('Company', 'SoftwareWOW.jpg'),
  businessSystemsAutomation: landingNav('Company', 'WOW Intelligence.jpg'),
  productDesignPrototyping: landingNav('Company', 'WOW Design.jpg'),
  integrationsModernization: landingNav('Company', 'SoftwareWOW.jpg'),
  softwareSupportImprovement: landingNav('Company', 'WOW Host.jpg'),
  manageMyBusiness: landingNav('Company', 'SoftwareWOW.jpg'),
  serveMyCustomers: landingNav('Company', 'SoftwareWOW.jpg'),
  launchDigitalProduct: landingNav('Company', 'SoftwareWOW.jpg'),
  connectMyTools: landingNav('Company', 'SoftwareWOW.jpg'),
  createMobileExperience: landingNav('Company', 'SoftwareWOW.jpg'),

  searchEngineOptimization: landingNav('Company', 'WOW Markeing.jpg'),
  payPerClickAdvertising: landingNav('Company', 'WOW Markeing.jpg'),
  socialMediaMarketing: landingNav('Company', 'WOW Social.jpg'),
  contentMarketing: landingNav('Company', 'WOW Markeing.jpg'),
  emailMarketing: landingNav('Company', 'WOW Markeing.jpg'),
  marketingAutomationService: landingNav('Company', 'WOW Markeing.jpg'),
  leadGenerationService: landingNav('Company', 'WOW Markeing.jpg'),
  analyticsReporting: landingNav('Company', 'WOW Markeing.jpg'),
  localSeo: landingNav('Company', 'WOW Markeing.jpg'),
  digitalStrategy: landingNav('Company', 'WOW Markeing.jpg'),
  brandAwarenessVisibility: landingNav('Company', 'WOW Markeing.jpg'),
  leadGenerationCustomerAcquisition: landingNav('Company', 'WOW Markeing.jpg'),
  ecommerceSalesGrowth: landingNav('Company', 'WOW Markeing.jpg'),
  productLaunchGoToMarket: landingNav('Company', 'WOW Markeing.jpg'),
  customerRetentionEngagement: landingNav('Company', 'WOW Markeing.jpg'),
  marketingPerformanceOptimization: landingNav('Company', 'WOW Markeing.jpg'),

  businessWebsites: landingNav('Company', 'WOW Websites.jpg'),
  ecommerceWebsites: landingNav('Company', 'WOW Websites.jpg'),
  websiteRedesigns: landingNav('Company', 'WOW Websites.jpg'),
  landingPages: landingNav('Company', 'WOW Websites.jpg'),
  accessibleWebExperiences: landingNav('Company', 'WOW Websites.jpg'),
  multilingualWebsites: landingNav('Company', 'WOW Websites.jpg'),
  conversionOptimization: landingNav('Company', 'WOW Websites.jpg'),
  websiteOptimization: landingNav('Company', 'WOW Websites.jpg'),

  aiAssistantsChatbots: landingNav('Company', 'WOW Intelligence.jpg'),
  intelligentAutomation: landingNav('Company', 'WOW Intelligence.jpg'),
  businessIntelligencePredictiveInsights: landingNav('Company', 'WOW Intelligence.jpg'),
  useCaseSales: landingNav('Company', 'WOW Intelligence.jpg'),
  useCaseMarketing: landingNav('Company', 'WOW Intelligence.jpg'),
  useCaseCustomerService: landingNav('Company', 'WOW Intelligence.jpg'),
  useCaseOperations: landingNav('Company', 'WOW Intelligence.jpg'),

  leadGeneration: landingNav('Company', 'WOW accelerate.jpg'),
  salesFunnelDevelopment: landingNav('Company', 'WOW accelerate.jpg'),
  crmSetupOptimization: landingNav('Company', 'WOW accelerate.jpg'),
  salesAutomation: landingNav('Company', 'WOW accelerate.jpg'),
  salesAnalyticsReporting: landingNav('Company', 'WOW accelerate.jpg'),
  salesProcessOptimization: landingNav('Company', 'WOW accelerate.jpg'),
  appointmentSettingOutreach: landingNav('Company', 'WOW accelerate.jpg'),
  leadQualificationNurturing: landingNav('Company', 'WOW accelerate.jpg'),
  leadGenerationOutbound: landingNav('Company', 'WOW accelerate.jpg'),
  salesFunnelsConversion: landingNav('Company', 'WOW accelerate.jpg'),
  crmSalesSystems: landingNav('Company', 'WOW accelerate.jpg'),
  salesAutomationEnablement: landingNav('Company', 'WOW accelerate.jpg'),

  brandIdentityStrategy: landingNav('Company', 'WOW Design.jpg'),
  graphicMarketingDesign: landingNav('Company', 'WOW Design.jpg'),
  uiUxDigitalDesign: landingNav('Company', 'WOW Design.jpg'),
  videoMotionCreativeContent: landingNav('Company', 'WOW Design.jpg'),

  socialMediaStrategyManagement: landingNav('Company', 'WOW Social.jpg'),
  socialInfluencerContentCreation: landingNav('Company', 'WOW Social.jpg'),
  paidSocialAdvertisingCommunityManagement: landingNav('Company', 'WOW Social.jpg'),

  sharedWebHosting: landingNav('Company', 'WOW Host.jpg'),
  vpsHosting: landingNav('Company', 'WOW Host.jpg'),
  dedicatedServers: landingNav('Company', 'WOW Host.jpg'),
  cloudHosting: landingNav('Company', 'WOW Host.jpg'),
  hostDigitalIdentity: landingNav('Company', 'WOW Host.jpg'),
  hostProfessionalEmail: landingNav('Company', 'WOW Host.jpg'),
  hostProtectOnline: landingNav('Company', 'WOW Host.jpg'),

  // WOW Impact / Events / Hub — no divisions_nav_bar upload yet; use company card / default
  personalBranding: impactPlaceholder(),
  thoughtLeadership: impactPlaceholder(),
  reputationVisibility: impactPlaceholder(),
  speakingMediaPresence: impactPlaceholder(),

  ourEventsConferencesSummits: eventsPlaceholder(),
  ourEventsBrandLaunches: eventsPlaceholder(),
  ourEventsCorporateExperiences: eventsPlaceholder(),
  ourEventsNetworkingCommunity: eventsPlaceholder(),
  ourEventsHybridVirtual: eventsPlaceholder(),
  eventsServicesConferencesCorporate: eventsPlaceholder(),
  eventsServicesBrandLaunches: eventsPlaceholder(),
  eventsServicesNetworkingCommunity: eventsPlaceholder(),
  eventsServicesHybridVirtual: eventsPlaceholder(),

  hubCoursesMarketingGrowth: hubPlaceholder(),
  hubCoursesDesignCreativity: hubPlaceholder(),
  hubCoursesTechnologyAi: hubPlaceholder(),
  hubCoursesSalesBusiness: hubPlaceholder(),
  hubCoursesLeadershipBranding: hubPlaceholder(),
  hubCoursesCommunityCollaboration: hubPlaceholder(),
  hubCommunityAskDiscuss: hubPlaceholder(),
  hubCommunityLiveSessions: hubPlaceholder(),
  hubCommunityMeetConnect: hubPlaceholder(),
  hubCommunityShareWork: hubPlaceholder(),
} as const

export type NavCardImageId = keyof typeof navCardImages

export function getNavCardImage(id: string): string {
  return (
    divisionNavBarImageByNavId[id] ??
    navCardImages[id as NavCardImageId] ??
    navCardImages.default
  )
}
