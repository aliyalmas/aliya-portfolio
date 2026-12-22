// All portfolio copy, packages, prices, and projects live here.
// Edit this file to update your website without touching any components.

export const whatsappLink =
  'https://wa.me/96877682806?text=Hi%20Aliya%2C%20I%27m%20interested%20in%20a%20website.';

export function getWhatsappLink() {
  const isMobile =
    typeof navigator !== 'undefined' &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  return isMobile
    ? 'https://wa.me/96877682806?text=Hi%20Aliya%2C%20I%27m%20interested%20in%20a%20website.'
    : 'https://web.whatsapp.com/send?phone=96877682806&text=Hi%20Aliya%2C%20I%27m%20interested%20in%20a%20website.';
}

export const SITE_INFO = {
  name: 'Aliya Almas',
  role: 'Web Developer',
  initials: 'AA',
  email: 'almasaliya881@gmail.com',
  whatsappNumber: '+968 7768 2806',
  whatsappUrl: whatsappLink,
  location: 'Based in Muscat, Oman · Working with clients across Oman, the UAE and the GCC',
  linkedinUrl: 'https://www.linkedin.com/in/aliya-almas/',
  githubUrl: 'https://github.com/aliyalmas',
  cvUrl: '/Aliya-Almas-CV.pdf',
  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  navCta: "Let's Talk",
};

export const HERO_DATA = {
  eyebrow: "HELLO, I’M ALIYA",
  headingBefore: 'I build websites that make businesses look ',
  headingItalic: 'trustworthy',
  headingAfter: ' online',
  subtitle:
    'I design and build fast, mobile-friendly websites for businesses in Oman and the UAE, from one-page landing sites to full company websites, delivered in days, not months.',
  primaryCta: 'View My Work',
  primaryCtaHref: '#work',
  secondaryCta: 'See Packages',
  secondaryCtaHref: '#packages',
  availability: 'Available for new projects',
  image: '/aliya.jpg',
  imageAlt: 'Portrait of Aliya Almas, web developer in Muscat, Oman',
};

export const CLIENT_WORK_DATA = {
  eyebrow: 'SELECTED WORK',
  headingBefore: "Websites I’ve built for ",
  headingItalic: 'real',
  headingAfter: ' businesses',
  visitLabel: 'Visit live site',
  items: [
    {
      id: 'edraj',
      title: 'Edraj International Trading',
      category: 'Company website',
      description:
        'A multi-sector agro-commodities company website presenting nine sectors, products and services, with a direct inquiry form.',
      image: '/work/edraj.png',
      imageAlt: 'Screenshot of edraj.biz website for Edraj International Trading',
      url: 'https://edraj.biz',
    },
    {
      id: 'saifiec',
      title: 'Saif International Engineering Consultancy',
      category: 'Company website',
      description:
        'A corporate website for an engineering consultancy, covering its divisions, projects portfolio and contact pages.',
      image: '/work/saifiec.png',
      imageAlt: 'Screenshot of saifiec.com website for Saif International Engineering Consultancy',
      url: 'https://saifiec.com',
    },
  ],
};

export const CURRENCIES = [
  { code: 'AED', label: 'AED', symbol: 'AED ' },
  { code: 'OMR', label: 'OMR', symbol: 'OMR ' },
  { code: 'SAR', label: 'SAR', symbol: 'SAR ' },
  { code: 'USD', label: 'USD', symbol: '$' },
  { code: 'INR', label: 'INR', symbol: '₹' },
];

export const SERVICES_DATA = {
  eyebrow: 'WHAT I DO',
  headingBefore: 'How I can ',
  headingItalic: 'help',
  headingAfter: ' your business',
  services: [
    {
      id: 'business-websites',
      icon: 'Globe',
      title: 'Business Websites',
      description:
        'Professional company websites that build trust and bring in inquiries.',
    },
    {
      id: 'landing-pages',
      icon: 'LayoutTemplate',
      title: 'Landing Pages',
      description:
        'Single-page sites for launches, offers and ad campaigns.',
    },
    {
      id: 'website-redesign',
      icon: 'RefreshCw',
      title: 'Website Redesign',
      description:
        'Turn an outdated website into a modern, mobile-friendly one.',
    },
    {
      id: 'business-dashboards',
      icon: 'BarChart3',
      title: 'Business Dashboards',
      description:
        'Power BI and Excel dashboards that turn your sales and customer data into clear reports.',
    },
  ],
  packagesHeading: 'Packages',
  popularBadge: 'Most popular',
  packageCta: 'Get Started on WhatsApp',
  packages: [
    {
      id: 'launch',
      name: 'Launch',
      bestFor: 'New businesses, offers, ad campaigns',
      pages: '1-page landing site',
      delivery: '5 days',
      revisions: '2 rounds',
      popular: false,
      included:
        'Mobile-friendly design, WhatsApp button, contact form, basic SEO',
      prices: {
        AED: 'AED 1,500',
        OMR: 'OMR 150',
        SAR: 'SAR 1,500',
        USD: '$400',
        INR: '₹25,000',
      },
    },
    {
      id: 'business',
      name: 'Business',
      bestFor: 'Small businesses and service companies',
      pages: 'Up to 5 pages',
      delivery: '10 days',
      revisions: '3 rounds',
      popular: true,
      included:
        'Everything in Launch + Google Map, domain setup, Google Business Profile help',
      prices: {
        AED: 'AED 3,500',
        OMR: 'OMR 360',
        SAR: 'SAR 3,500',
        USD: '$950',
        INR: '₹55,000',
      },
    },
    {
      id: 'professional',
      name: 'Professional',
      bestFor: 'Growing companies',
      pages: 'Up to 10 pages',
      delivery: '21 days',
      revisions: '4 rounds',
      popular: false,
      included:
        'Everything in Business + English & Arabic, animations, news/blog section, analytics, speed optimisation',
      prices: {
        AED: 'AED 6,500',
        OMR: 'OMR 675',
        SAR: 'SAR 6,500',
        USD: '$1,750',
        INR: '₹1,00,000',
      },
    },
  ],
  addonsHeading: 'Add-ons',
  addons: [
    {
      id: 'extra-page',
      title: 'Extra page',
      prices: {
        AED: 'AED 300',
        OMR: 'OMR 30',
        SAR: 'SAR 300',
        USD: '$80',
        INR: '₹5,000',
      },
    },
    {
      id: 'arabic-version',
      title: 'Arabic version',
      prices: {
        AED: 'AED 1,500',
        OMR: 'OMR 150',
        SAR: 'SAR 1,500',
        USD: '$400',
        INR: '₹25,000',
      },
    },
    {
      id: 'dashboard',
      title: 'Power BI / Excel business dashboard',
      prices: {
        AED: 'from AED 2,000',
        OMR: 'from OMR 200',
        SAR: 'from SAR 2,000',
        USD: 'from $550',
        INR: 'from ₹35,000',
      },
    },
    {
      id: 'care-plan',
      title: 'Monthly care plan (updates, backups, small edits)',
      prices: {
        AED: 'AED 250 / month',
        OMR: 'OMR 25 / month',
        SAR: 'SAR 250 / month',
        USD: '$70 / month',
        INR: '₹4,000 / month',
      },
    },
  ],
  smallPrint:
    'Prices exclude domain and hosting, which are bought in your company’s name. 50% to start, 50% before launch.',
  whatsappCta: 'Not sure which one? Message me on WhatsApp',
};

export const PROCESS_DATA = {
  eyebrow: 'HOW I WORK',
  headingBefore: 'Simple, ',
  headingItalic: 'clear',
  headingAfter: ' and on time',
  steps: [
    {
      number: '01',
      title: 'Discover',
      description:
        'A quick call or WhatsApp chat about your business, goals and audience.',
    },
    {
      number: '02',
      title: 'Design',
      description:
        'I share the layout and style for your approval before building.',
    },
    {
      number: '03',
      title: 'Build',
      description:
        'Your website is built, tested on mobile and desktop, and reviewed with you.',
    },
    {
      number: '04',
      title: 'Launch',
      description:
        'I connect your domain, set up SEO basics and hand everything over.',
    },
  ],
};

export const ABOUT_DATA = {
  eyebrow: 'ABOUT ME',
  headingBefore: 'Hi, I’m ',
  headingItalic: 'Aliya',
  headingAfter: '',
  bio: 'I’m a web developer and Computer Science Engineering graduate based in Muscat, Oman. I’ve built and launched company websites for an agro-commodities trading company and an engineering consultancy, and I currently manage web and IT operations for the consultancy. I also have a background in data analysis, so I can help businesses understand their numbers as well as their online presence.',
  values: [
    {
      icon: 'MessageCircle',
      title: 'Clear communication',
      description: 'You always know what’s happening and when.',
    },
    {
      icon: 'Zap',
      title: 'Fast delivery',
      description: 'Most websites are ready in 5 to 21 days.',
    },
    {
      icon: 'Smartphone',
      title: 'Mobile first',
      description: 'Every site is built for phones first, where your customers are.',
    },
  ],
  cvLabel: 'Download CV',
  linkedinLabel: 'LinkedIn',
};

export const PROJECTS_DATA = {
  eyebrow: 'MORE WORK',
  headingBefore: 'Projects & ',
  headingItalic: 'case studies',
  headingAfter: '',
  liveDemoLabel: 'Live demo',
  codeLabel: 'GitHub Repo',
  items: [
    // Leave liveUrl or codeUrl empty ('') to hide that button until its link is ready.
    {
      id: 'task-manager',
      title: 'Task Management App',
      placeholderIcon: 'CheckSquare',
      description:
        'A full-stack task manager with sign-up, task categories, due dates and progress tracking.',
      image: '', // TODO: Add screenshot in public/projects/
      imageAlt: 'Screenshot of Task Management App',
      tags: ['React', 'Node.js', 'Express', 'MongoDB'],
      liveUrl: '', // TODO: Add deployed demo URL
      codeUrl: 'https://github.com/aliyalmas/Zidio_Task_Management',
    },
    {
      id: 'beautyverse',
      title: 'BeautyVerse (Team Project)',
      placeholderIcon: 'Sparkles',
      description:
        'An AI skincare platform with skin analysis, product recommendations and a chatbot, built in a team.',
      image: '', // TODO: Add screenshot in public/projects/
      imageAlt: 'Screenshot of BeautyVerse AI skincare platform',
      tags: ['React', 'Python', 'FastAPI', 'ML'],
      liveUrl: '', // TODO: Add deployed demo URL
      codeUrl: 'https://github.com/anjubhargavi1224/Beauty_Verse',
    },
    {
      id: 'ipl-analysis',
      title: 'IPL Performance Analysis',
      placeholderIcon: 'BarChart3',
      description:
        'Exploratory analysis of IPL ball-by-ball data to find player, team and match trends.',
      image: '/projects/ipl-analysis.png',
      imageAlt: 'IPL Purple Cap Winners - Highest Wicket Takers per Season chart',
      tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
      liveUrl: '',
      codeUrl: 'https://github.com/aliyalmas/Cricket-IPL-Data-Analysis',
    },
    // Add Dubai demo business websites here once built:
    // {
    //   id: 'dubai-restaurant',
    //   title: 'Dubai Restaurant Concept',
    //   description: 'Concept website for a Dubai restaurant business.',
    //   image: '',
    //   imageAlt: 'Screenshot of Dubai Restaurant Concept website',
    //   tags: ['React', 'Tailwind'],
    //   liveUrl: '',
    //   codeUrl: '',
    // },
  ],
};

export const SKILLS_DATA = {
  items: [
    { name: 'React', icon: 'Atom' },
    { name: 'JavaScript', icon: 'FileCode2' },
    { name: 'HTML', icon: 'Code2' },
    { name: 'CSS', icon: 'Palette' },
    { name: 'Tailwind', icon: 'Wind' },
    { name: 'Node.js', icon: 'Server' },
    { name: 'MongoDB', icon: 'Database' },
    { name: 'Python', icon: 'Terminal' },
    { name: 'SQL', icon: 'Table2' },
    { name: 'Power BI', icon: 'BarChart3' },
    { name: 'Git', icon: 'GitBranch' },
  ],
};

export const CONTACT_DATA = {
  eyebrow: 'LET’S WORK TOGETHER',
  headingBefore: 'Have a ',
  headingItalic: 'project',
  headingAfter: ' in mind?',
  subtitle:
    'Tell me about your business and what you need. I usually reply within a few hours.',
  form: {
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    infoHeading: 'Direct Contact',
  emailLabel: 'Email',
    emailPlaceholder: 'you@example.com',
    whatsappLabel: 'WhatsApp number (optional)',
    whatsappPlaceholder: '+968 / +971 ...',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell me about your business and what you need...',
    submitLabel: 'Send Message',
    sendingLabel: 'Sending…',
    successMessage: "Thank you! I'll get back to you soon.",
    errorMessage: 'Something went wrong. Please message me on WhatsApp instead.',
    configMissingMessage:
      'EmailJS is not configured yet. Please add your Service ID, Template ID, and Public Key in src/config.js, or reach out via WhatsApp.',
  },
  infoHeading: 'Direct Contact',
  emailLabel: 'Email',
  whatsappLabel: 'WhatsApp',
  locationLabel: 'Location',
};

export const FOOTER_DATA = {
  brandLine: 'Aliya Almas · Web Developer',
  copyright: '© 2026 Aliya Almas',
};
