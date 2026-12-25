export const SITE_CONFIG = {
  brandName: 'NEXAARTH',
  tagline: 'Technology that makes your work easier.',
  secondaryTagline: 'You bring the idea or the challenge. We will help you figure out the technology.',
  centralPhilosophy: 'We understand your work first, then find a simple technology solution together.',
  shortDescription:
    'A friendly, practical technology partner helping small organisations, institutions, non-profits, businesses, and startups use technology without the stress.',
  marketFocus: 'Working with organisations and teams across India and beyond',
  copyrightYear: 2026,

  contact: {
    emailLabel: 'Email',
    emailValue: 'nexaarth@gmail.com',
    emailHref: 'mailto:nexaarth@gmail.com',
    emailConfigured: true,
    phoneLabel: 'Phone / Mobile',
    phoneValue: '+91 74403 23972',
    phoneRaw: '7440323972',
    phoneHref: 'tel:+917440323972',
    phoneConfigured: true,
    locationLabel: 'Location',
    locationValue: 'India · Happy to collaborate online or remotely',
    responseWindow: 'We reply personally to every message within 1–2 working days.',
  },

  assets: {
    heroTeam: '/src/assets/images/tech_studio_space_1797822536387.jpg',
    orgSupport: '/src/assets/images/tech_systems_core_1797822527404.jpg',
    futureTools: '/src/assets/images/tech_product_matrix_1797822535849.jpg',
    insightsArt: '/src/assets/images/tech_studio_space_1797822536387.jpg',
  },

  fullNav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Products', href: '/products' },
    { label: 'Our Approach', href: '/approach' },
    { label: 'Insights', href: '/insights' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export const FOUR_STEP_WORKING_STYLE = [
  {
    step: '01',
    title: "Let's Talk",
    summary: 'Tell us about your organisation, your idea or the problem you are facing.',
    detail:
      'There is no technical jargon and no pressure—just a friendly conversation about what you want to make easier.',
  },
  {
    step: '02',
    title: "Let's Understand",
    summary: 'We take time to understand how you currently work and what you actually need.',
    detail:
      'We look at your everyday routine, your team’s comfort level, and your available resources before suggesting anything.',
  },
  {
    step: '03',
    title: "Let's Build",
    summary: 'We suggest a suitable solution and work together to develop it.',
    detail:
      'We share progress clearly along the way so you can give feedback and feel comfortable with every screen and step.',
  },
  {
    step: '04',
    title: 'We Stay Connected',
    summary: 'We help with implementation, guidance and ongoing technical support as agreed.',
    detail:
      'We walk your team through using the new tool and remain available whenever you need help, updates, or new features.',
  },
] as const;

export const ORGANISATION_SUPPORT_EXAMPLES = [
  {
    title: 'Organising organisational records',
    description:
      'Moving scattered member details, beneficiary records, or office files into one clean, easy-to-search place.',
  },
  {
    title: 'Creating websites and information portals',
    description:
      'Helping donors, parents, customers, or community members find clear information about your work on any phone.',
  },
  {
    title: 'Managing activities and projects',
    description:
      'Keeping track of ongoing programmes, deadlines, and team responsibilities without endless chat threads.',
  },
  {
    title: 'Collecting and understanding data',
    description:
      'Replacing messy spreadsheets with simple digital forms that keep information tidy from the start.',
  },
  {
    title: 'Preparing reports',
    description:
      'Making monthly, quarterly, or annual summaries faster to put together without copying numbers by hand.',
  },
  {
    title: 'Improving communication',
    description:
      'Setting up clearer ways to share updates, forms, and announcements with staff, partners, or stakeholders.',
  },
  {
    title: 'Simplifying everyday administration',
    description:
      'Reducing repetitive manual tasks so your team can spend more time on the people and mission you serve.',
  },
] as const;

export const WHO_WE_HELP = [
  'Small & growing organisations',
  'Non-profit organisations',
  'Small & educational institutions',
  'Community-based organisations',
  'Social enterprises',
  'Small businesses & startups',
] as const;

export const CORE_BELIEFS = [
  {
    index: '01',
    title: 'Listen before suggesting',
    description:
      'Every organisation has its own rhythm and constraints. We understand how you work before proposing any tool.',
  },
  {
    index: '02',
    title: 'Simple beats complicated',
    description:
      'The best solution is one your team actually enjoys using every day—not a crowded system packed with features nobody touches.',
  },
  {
    index: '03',
    title: 'Plain, honest language',
    description:
      'You should never feel confused by technical words. We explain options, timelines, and trade-offs clearly.',
  },
  {
    index: '04',
    title: 'Step-by-step progress',
    description:
      'Useful technology does not have to happen all at once. Starting small and growing in phases keeps things practical.',
  },
  {
    index: '05',
    title: 'Dependable partnership',
    description:
      'We care about what happens after launch—helping your team get comfortable and staying around when support is needed.',
  },
] as const;

export const SEVEN_STEP_APPROACH = [
  {
    step: '01',
    title: "Let's Talk",
    focus: 'A relaxed, pressure-free first conversation',
    description:
      'Tell us about your work, what is taking too much time, or an idea you want to explore. No formal document or technical background needed.',
    feedbackLoop:
      'You share your situation in everyday words—we listen carefully and ask simple clarifying questions.',
  },
  {
    step: '02',
    title: 'Understanding Your Everyday Work',
    focus: 'Seeing how things really happen today',
    description:
      'We look closely at your current files, forms, or processes so we understand the real bottleneck rather than guessing.',
    feedbackLoop:
      'We share a short, plain-English summary of what we understood so you can confirm or adjust it.',
  },
  {
    step: '03',
    title: 'Finding a Practical Plan',
    focus: 'Matching the solution to your needs and resources',
    description:
      'We suggest sensible options—whether a clean website, a simple digital system, or a phased roadmap—so you only build what genuinely helps.',
    feedbackLoop:
      'We agree on clear steps, priorities, and realistic timelines together before starting.',
  },
  {
    step: '04',
    title: 'Sketching & Designing Together',
    focus: 'Making screens clear and easy to use',
    description:
      'We sketch out pages and screens early so you can see how everything will look and feel for both your team and your visitors.',
    feedbackLoop:
      'Your feedback directly shapes the layout while changes are quick and simple.',
  },
  {
    step: '05',
    title: 'Building & Checking Carefully',
    focus: 'Steady progress you can actually see',
    description:
      'We build cleanly and test everything on phones, tablets, and computers so it loads smoothly and feels dependable.',
    feedbackLoop:
      'We show working previews along the way so there are never any surprises at the end.',
  },
  {
    step: '06',
    title: 'Setting It Up Smoothly',
    focus: 'Comfortable handover and guidance',
    description:
      'We launch your website or tool carefully and walk your team through everyday use in simple, friendly steps.',
    feedbackLoop:
      'We answer every question patiently until your team feels confident using it on their own.',
  },
  {
    step: '07',
    title: 'Staying Connected',
    focus: 'Ongoing help as your needs evolve',
    description:
      'As your organisation grows, we stay available for updates, troubleshooting, small improvements, or next phases whenever agreed.',
    feedbackLoop:
      'Real feedback from your team helps us keep improving what matters most.',
  },
] as const;

export interface ProjectReference {
  id: string;
  title: string;
  category: string;
  projectType: string;
  summary: string;
  whatWeBuilt: string[];
  liveUrl?: string;
  liveUrlLabel?: string;
  demoRequestTopic?: string;
}

/**
 * Editable Selected Projects & Work References.
 * Add more completed websites, apps, or digital tools here as NEXAARTH grows.
 */
export const SELECTED_PROJECTS: ProjectReference[] = [
  {
    id: 'justice-hub-society',
    title: 'Justice Hub Society',
    category: 'Non-Profit & Community Website',
    projectType: 'Live Website',
    summary:
      'A clear, welcoming public website built for Justice Hub Society so visitors, partners, and community members can easily understand their mission, explore initiatives, and connect on any device.',
    whatWeBuilt: [
      'Clean, mobile-friendly public website',
      'Structured presentation of organisational work and mission',
      'Simple navigation designed for everyday visitors',
    ],
    liveUrl: 'https://justicehubsociety.org',
    liveUrlLabel: 'Visit justicehubsociety.org',
  },
  {
    id: 'organisational-app-reference',
    title: 'Custom Organisational Application',
    category: 'Mobile & Digital Operations Tool',
    projectType: 'Built for a Partner Organisation',
    summary:
      'A dedicated application developed for an organisation to simplify everyday internal coordination, keep records organised, and make daily workflows easier for team members without technical complexity.',
    whatWeBuilt: [
      'Tailored app designed around real organisational routines',
      'Simple, easy-to-learn interface for non-technical staff',
      'Structured record handling and day-to-day workflow support',
    ],
    demoRequestTopic: 'Custom Organisational Application walkthrough',
  },
];

