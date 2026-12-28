import type enUS from '@/messages/en-US.json'

export type Dictionary = typeof enUS

export type HelpCenterCopy = Dictionary['helpCenter']

export type SupportPortalCopy = Dictionary['supportPortal']

export type NavigationItem = Dictionary['navigation']['items'][number]

export type FooterSection = Dictionary['footer']['sections'][number]

export type LocaleOption = Dictionary['languageSwitcher']['options'][number]
