import type { Locale } from '@/i18n/config'

export type CoreFaq = { question: string; answer: string }

/**
 * Basic questions that the FAQ list in Strapi does not answer yet. They are shown before it on /faq.
 * Facts come from the site itself: the division list, the industry pages, the quotation form and the support portal.
 */
export const CORE_FAQS: Record<Locale, CoreFaq[]> = {
  'en-US': [
    {
      question: 'What is WOW Superagency?',
      answer:
        'WOW Superagency is eleven specialised divisions working as one team. They cover websites, software, marketing, design, AI, sales, social media, personal branding, hosting, training and events for small and mid-sized businesses, so you deal with one partner instead of several agencies.',
    },
    {
      question: 'How do I request a quotation?',
      answer:
        'Fill in the quotation form on this website (wow.onl/en-US/quotation) and describe your project, your goals and your requirements. Our team reviews them and replies with the next step. You can also call +1 (833) 763-8969.',
    },
    {
      question: 'Which industries does WOW Superagency work with?',
      answer:
        'We work with professional services, retail and ecommerce, healthcare and wellness, hospitality and tourism, finance and real estate, education and training, technology and SaaS, startups, and organizations and nonprofits.',
    },
    {
      question: 'How do I contact customer support?',
      answer:
        'Go to support.wow.onl and enter your email address. We send you a one-time code to sign in, and you can then create a ticket and follow our replies. Guides and answers are also available at help.wow.onl.',
    },
  ],
  'fr-CA': [
    {
      question: "Qu'est-ce que WOW Superagency?",
      answer:
        "WOW Superagency, c'est onze divisions spécialisées qui travaillent comme une seule équipe. Elles couvrent les sites Web, les logiciels, le marketing, le design, l'IA, les ventes, les médias sociaux, la marque personnelle, l'hébergement, la formation et les événements pour les petites et moyennes entreprises. Vous avez donc un seul partenaire au lieu de plusieurs agences.",
    },
    {
      question: 'Comment demander une soumission?',
      answer:
        'Remplissez le formulaire de soumission de ce site (wow.onl/fr-CA/quotation) en décrivant votre projet, vos objectifs et vos besoins. Notre équipe les examine et vous répond avec la prochaine étape. Vous pouvez aussi appeler au +1 833 763-8969.',
    },
    {
      question: 'Avec quels secteurs WOW Superagency travaille-t-elle?',
      answer:
        "Nous travaillons avec les services professionnels, le commerce de détail et en ligne, la santé et le mieux-être, l'hôtellerie et le tourisme, la finance et l'immobilier, l'éducation et la formation, la technologie et le SaaS, les entreprises en démarrage, ainsi que les organismes et les OBNL.",
    },
    {
      question: 'Comment joindre le soutien à la clientèle?',
      answer:
        "Rendez-vous sur support.wow.onl et entrez votre adresse courriel. Nous vous envoyons un code unique pour vous connecter; vous pouvez ensuite créer un billet et suivre nos réponses. Des guides sont aussi offerts sur help.wow.onl.",
    },
  ],
}
