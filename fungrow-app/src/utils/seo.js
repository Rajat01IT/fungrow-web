/**
 * SEO utility for Funngro website
 * Provides meta tag configurations for each page
 */

export const defaultSEO = {
  title: 'Funngro - Learn, Earn & Build Real Skills',
  description: 'Empowering teens to learn real-world skills, work on projects, and earn money. Join the future of teen development.',
  keywords: 'funngro, teen skills, learn earn, teen projects, student internships, coding for teens',
  ogImage: '/og-image.png',
  ogUrl: 'https://funngro.com',
  twitterCard: 'summary_large_image',
};

export const seoConfig = {
  home: {
    title: 'Funngro - Learn, Earn & Build Real Skills',
    description: 'Empowering teens to learn real-world skills, work on projects, and earn money. Join thousands of teens building their future.',
    keywords: 'funngro, learn earn, teen development, student projects, teen skills',
    ogTitle: 'Funngro - Learn, Earn & Build Real Skills',
    ogDescription: 'Empowering teens to learn real-world skills, work on projects, and earn money.',
    path: '/',
  },
  teen: {
    title: 'For Teens - Funngro | Learn, Earn & Build Your Future',
    description: 'Join Funngro as a teen. Access real projects, learn new skills, earn money, build your resume, and get internships. Start your journey today!',
    keywords: 'teen skills, teen internships, learn earn for teens, student projects, teen development',
    ogTitle: 'For Teens - Funngro | Learn, Earn & Build Your Future',
    ogDescription: 'Join Funngro as a teen. Access real projects, learn new skills, earn money, and build your resume.',
    path: '/teen',
  },
  company: {
    title: 'For Companies - Funngro | Hire Teen Talent',
    description: 'Hire talented teens for real projects. Get fresh perspectives, innovative ideas, and cost-effective solutions from the next generation of professionals.',
    keywords: 'hire teens, teen talent, student projects, teen workforce, fresh talent',
    ogTitle: 'For Companies - Funngro | Hire Teen Talent',
    ogDescription: 'Hire talented teens for real projects. Get fresh perspectives from the next generation.',
    path: '/company',
  },
  projects: {
    title: 'Projects - Funngro | Real Projects for Real Skills',
    description: 'Browse real-world projects for teens. Build your portfolio, gain experience, and earn money by completing projects from real companies.',
    keywords: 'teen projects, student projects, real world projects, portfolio building',
    ogTitle: 'Projects - Funngro | Real Projects for Real Skills',
    ogDescription: 'Browse real-world projects for teens. Build your portfolio and earn money.',
    path: '/projects',
  },
  about: {
    title: 'About Us - Funngro | Empowering Teen Development',
    description: 'Learn about Funngro\'s mission to empower teens with real-world skills, projects, and earning opportunities. Our story, team, and vision.',
    keywords: 'about funngro, teen empowerment, mission, team',
    ogTitle: 'About Us - Funngro | Empowering Teen Development',
    ogDescription: 'Learn about Funngro\'s mission to empower teens with real-world skills.',
    path: '/about',
  },
  contact: {
    title: 'Contact Us - Funngro | Get In Touch',
    description: 'Get in touch with Funngro. Have questions about our teen programs, partnerships, or anything else? We\'d love to hear from you.',
    keywords: 'contact funngro, support, partnerships, inquiries',
    ogTitle: 'Contact Us - Funngro | Get In Touch',
    ogDescription: 'Get in touch with Funngro. We\'d love to hear from you.',
    path: '/contact',
  },
};

/**
 * Generates SEO metadata object for React Helmet
 */
export function getSEOData(pageKey) {
  const config = seoConfig[pageKey] || seoConfig.home;
  return {
    title: config.title,
    meta: [
      { name: 'description', content: config.description },
      { name: 'keywords', content: config.keywords },
      { property: 'og:title', content: config.ogTitle || config.title },
      { property: 'og:description', content: config.ogDescription || config.description },
      { property: 'og:image', content: defaultSEO.ogImage },
      { property: 'og:url', content: `https://funngro.com${config.path}` },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: defaultSEO.twitterCard },
      { name: 'twitter:title', content: config.ogTitle || config.title },
      { name: 'twitter:description', content: config.ogDescription || config.description },
      { name: 'twitter:image', content: defaultSEO.ogImage },
    ],
    link: [
      { rel: 'canonical', href: `https://funngro.com${config.path}` },
    ],
  };
}
