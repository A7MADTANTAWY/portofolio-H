export const profile = {
  name: 'Hassan Abd El-Rahman',
  initials: 'HA',
  title: 'Junior Data Analyst',
  summary:
    'Junior Data Analyst equipped with strong technical skills in Excel, SQL, Python, and Power BI. Proven ability to clean, analyze, and visualize complex datasets to uncover actionable insights and support data-driven decision-making. Adept at building interactive dashboards and solving business problems. Looking for an entry-level position to apply technical skills and grow within a dynamic, data-driven environment.',
  email: 'Hassanabdelrahman180@gmail.com',
  phone: '01507031920',
  location: 'Egypt (Cairo)',
  linkedin: 'https://linkedin.com/in/hassan-abdu',
  github: '',
  whatsapp: 'https://wa.me/201507031920',
  cvUrl: '/Hassan_Abd_El-Rahman_CV.pdf',

  contactDetails: [
    { id: 'email', label: 'Email', value: 'Hassanabdelrahman180@gmail.com', href: 'mailto:Hassanabdelrahman180@gmail.com' },
    { id: 'phone', label: 'Phone', value: '01507031920', href: 'tel:01507031920' },
    { id: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/hassan-abdu', href: 'https://linkedin.com/in/hassan-abdu' },
    { id: 'location', label: 'Location', value: 'Egypt (Cairo)', href: '' },
  ],

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ],

  roles: ['Data Analyst', 'Power BI Developer', 'SQL & Python'],

  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/hassan-abdu' },
    { id: 'github', label: 'GitHub', href: '' },
    { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/201507031920' },
    { id: 'email', label: 'Email', href: 'mailto:Hassanabdelrahman180@gmail.com' },
  ],

  stats: [
    { id: 'experience', value: 2, suffix: '+', label: 'Years of Experience' },
    { id: 'dashboards', value: 3, suffix: '', label: 'Dashboards Built' },
    { id: 'tools', value: 4, suffix: '', label: 'Core Tools' },
  ],

  approach: [
    {
      id: 'understand',
      number: '01',
      title: 'Understand the business problem',
      description: 'Translating business problems into data-driven solutions rather than just using tools.',
    },
    {
      id: 'prepare',
      number: '02',
      title: 'Clean & prepare the data',
      description: 'Practical projects involving data cleaning and exploratory analysis.',
    },
    {
      id: 'dashboards',
      number: '03',
      title: 'Build clear, interactive dashboards',
      description: 'Interactive dashboards and visualization built to extract actionable insights.',
    },
  ],

  copy: {
    hero: {
      hello: 'Hello',
      tagline: 'Junior Data Analyst — turning complex datasets into clear, actionable insights.',
      iAm: 'I am',
      downloadCv: 'Download CV',
      viewProjects: 'View Projects',
    },
    about: {
      eyebrow: 'A little about me',
      title: 'About Me',
      approachEyebrow: 'How I work',
      approachTitle: 'My Approach',
    },
    services: {
      eyebrow: 'Services',
      title: 'What I can do for you',
      subtitle: 'Designing clean, scalable, responsive reporting solutions backed by solid data preparation.',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Engineering success stories',
      subtitle: 'Real responsibilities, real operational impact — and the tools behind the work.',
    },
    skills: {
      eyebrow: 'Skills',
      title: 'My Skills and Development',
      subtitle: 'The analytics stack, business systems and working habits I bring to every project.',
    },
    projects: {
      eyebrow: 'Projects',
      title: 'My Recent Projects',
      subtitle: 'A closer look at the dashboards, datasets and decisions behind the work.',
      all: 'All',
      liveDemo: 'Live Demo',
      viewMore: 'View More',
      whatIDid: 'What I did',
      github: 'GitHub',
      openDetails: 'Open details for',
    },
    education: {
      eyebrow: 'Learning',
      title: 'Courses & Education',
      subtitle: 'Continuous practice, structured learning and the foundations behind the analytics work.',
    },
    contact: {
      eyebrow: 'Contact',
      title: "Let's work together",
      subtitle: "Have an opening, a dataset, or a dashboard idea? Send a message and let's talk.",
      cardTitle: "Let's work together",
      intro: "I'm looking for an entry-level position where I can apply my technical skills and grow in a data-driven environment.",
      name: 'Your name',
      email: 'Your email',
      message: 'Message',
      namePlaceholder: 'Hassan',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'Tell me about the role or project...',
      send: 'Send Message',
      success: 'Your email app is opening with the message ready to send.',
      errorName: 'Please enter your name.',
      errorEmail: 'Please enter a valid email address.',
      errorMessage: 'Please write a short message.',
      subject: 'Portfolio inquiry from',
    },
    footer: { rights: 'All rights reserved.' },
    navbar: { cta: "Let's Talk" },
  },

  aboutHighlights: [
    {
      id: 'insights',
      icon: 'ChartNoAxesCombined',
      title: 'Insights that support decisions',
      description: 'Clean, analyze, and visualize complex datasets to uncover actionable insights and support data-driven decision-making.',
      target: 'projects',
    },
    {
      id: 'dashboards',
      icon: 'Layers3',
      title: 'Dashboards built for people',
      description: 'Adept at building interactive dashboards and solving business problems.',
      target: 'skills',
    },
  ],
}

export default profile
