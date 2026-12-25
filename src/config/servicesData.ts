export type ServiceIconKey =
  | 'globe'
  | 'layers'
  | 'smartphone'
  | 'workflow'
  | 'database'
  | 'cpu'
  | 'compass'
  | 'cloud'
  | 'pen-tool';

export type ServiceNeedCategoryId =
  | 'get-online'
  | 'manage-work-better'
  | 'build-something-new'
  | 'save-time'
  | 'get-support';

export interface ServiceNeedCategory {
  id: ServiceNeedCategoryId;
  title: string;
  subtitle: string;
  problemSolved: string;
  howItHelps: string;
  whoNeedsIt: string;
  items: string[];
  primaryServiceSlug: string;
  icon: ServiceIconKey;
}

export const SERVICE_NEED_CATEGORIES: ServiceNeedCategory[] = [
  {
    id: 'get-online',
    title: 'Get Online',
    subtitle: 'For organisations and businesses that want a clear, welcoming digital presence.',
    problemSolved:
      'People cannot easily find accurate information about your work, or your current website feels outdated and hard to use on mobile phones.',
    howItHelps:
      'We create clean, easy-to-read websites and information portals that help visitors understand what you do and reach out effortlessly.',
    whoNeedsIt:
      'Small organisations, institutions, non-profits, local businesses, and startups getting started or refreshing their website.',
    items: [
      'Website development',
      'Website redesign',
      'Domain and hosting support',
      'Online information portals',
      'Website maintenance',
    ],
    primaryServiceSlug: 'website-design-development',
    icon: 'globe',
  },
  {
    id: 'manage-work-better',
    title: 'Manage Your Work Better',
    subtitle: 'For teams that want to organise everyday records, activities, and reports.',
    problemSolved:
      'Important details are spread across paper files, notebooks, and multiple Excel sheets, making tracking and reporting stressful.',
    howItHelps:
      'We set up simple digital record systems, project trackers, and clear dashboards so your team always knows where everything stands.',
    whoNeedsIt:
      'Community organisations, schools, non-profits, and growing teams tired of chasing scattered files.',
    items: [
      'Digital record management',
      'Data collection systems',
      'Project management tools',
      'Management dashboards',
      'Documentation systems',
      'Reporting systems',
    ],
    primaryServiceSlug: 'digital-transformation',
    icon: 'database',
  },
  {
    id: 'build-something-new',
    title: 'Build Something New',
    subtitle: 'For organisations, startups, and individuals with an idea to bring to life.',
    problemSolved:
      'You have a clear idea for a useful app, online platform, or custom tool, but do not have developers to turn it into reality.',
    howItHelps:
      'We help shape your idea step-by-step into a working web app, mobile app, or custom digital tool—starting with what matters most.',
    whoNeedsIt:
      'Founders, social entrepreneurs, institutions, and teams building a tailored digital service from scratch.',
    items: [
      'Custom software',
      'Web applications',
      'Mobile applications',
      'Online platforms',
      'Custom digital tools',
    ],
    primaryServiceSlug: 'software-development',
    icon: 'layers',
  },
  {
    id: 'save-time',
    title: 'Save Time with Technology',
    subtitle: 'For teams that want to cut down repetitive, everyday manual work.',
    problemSolved:
      'Your team spends hours every week re-typing forms, preparing routine summaries, or repeating the same administrative tasks.',
    howItHelps:
      'We connect simple digital forms, helpful automation, and practical AI assistants that take routine busywork off your plate.',
    whoNeedsIt:
      'Busy small teams with limited staff who want to spend more energy on people and core work.',
    items: [
      'Workflow automation',
      'AI integration',
      'Digital forms',
      'Automated reporting',
      'Practical AI assistants',
    ],
    primaryServiceSlug: 'ai-and-automation',
    icon: 'cpu',
  },
  {
    id: 'get-support',
    title: 'Get Technology Support',
    subtitle: 'For organisations that need a friendly, dependable hand with existing tools.',
    problemSolved:
      'You do not have an in-house IT team, and small website glitches, updates, or software questions slow everyone down.',
    howItHelps:
      'We provide calm, plain-English guidance, website care, troubleshooting, and honest advice whenever you need technical help.',
    whoNeedsIt:
      'Organisations without a dedicated IT department looking for a reliable partner they can actually talk to.',
    items: [
      'Website maintenance',
      'Technical troubleshooting',
      'Software updates',
      'Hosting support',
      'Technology consulting',
    ],
    primaryServiceSlug: 'technology-consulting',
    icon: 'compass',
  },
];

export interface ServiceDefinition {
  id: string;
  slug: string;
  homeTitle: string;
  title: string;
  needCategory: ServiceNeedCategoryId;
  needCategoryLabel: string;
  icon: ServiceIconKey;
  /** Toggle `published` to control whether this service is active or shown as Launching Soon. */
  published: boolean;
  availabilityLabel: 'Available' | 'Launching Soon' | 'Temporarily Paused';
  shortDescription: string;
  whatItIs: string;
  problemSolved: string;
  whoNeedsIt: string[];
  includedItems: string[];
  approachSteps: string[];
  benefits: string[];
  startSteps: string[];
}

export const SERVICES_REGISTRY: ServiceDefinition[] = [
  {
    id: 'website-design-development',
    slug: 'website-design-development',
    homeTitle: 'Get Online',
    title: 'Website Design and Development',
    needCategory: 'get-online',
    needCategoryLabel: 'Get Online',
    icon: 'globe',
    published: true,
    availabilityLabel: 'Available',
    shortDescription:
      'Clear, welcoming websites and information portals that work smoothly on mobile phones and help people understand your work.',
    whatItIs:
      'We design and build clean, friendly websites tailored to your organisation—whether you need your very first website, a clearer redesign, an online information portal, or a simple store. Everything is easy to read on phones and simple to keep updated.',
    problemSolved:
      'Many capable organisations feel held back because they do not have a website yet, or their existing site looks outdated, loads slowly on phones, and makes it hard for people to get in touch.',
    whoNeedsIt: [
      'Small organisations, non-profits, and community groups sharing their work clearly',
      'Schools and small institutions creating helpful information portals',
      'Small businesses and startups building a trustworthy presence online',
      'Teams needing a fresh redesign or ongoing help keeping their site updated',
    ],
    includedItems: [
      'Organisation and business websites',
      'Online information portals',
      'Website redesign and refresh',
      'Portfolio and programme pages',
      'Simple e-commerce websites',
      'Mobile-friendly layouts',
      'Domain and hosting guidance',
      'Website maintenance and updates',
    ],
    approachSteps: [
      'Talk through who visits your site and what they should find right away.',
      'Organise your pages in plain, welcoming language without clutter.',
      'Design a warm, clean look that feels right on both phones and computers.',
      'Launch smoothly and show your team how updates work.',
    ],
    benefits: [
      'People immediately understand what you do and feel comfortable reaching out',
      'Works smoothly on Android phones, iPhones, tablets, and laptops',
      'Simple structure that can grow as your work expands',
      'No confusing technical jargon—we explain every step clearly',
    ],
    startSteps: [
      'Share your current website (if you have one) or tell us a little about your organisation.',
      'We suggest a simple page plan suited to your goals and resources.',
      'Review designs early, share feedback, and launch together.',
    ],
  },
  {
    id: 'software-development',
    slug: 'software-development',
    homeTitle: 'Custom Software & Web Tools',
    title: 'Custom Software & Web Applications',
    needCategory: 'build-something-new',
    needCategoryLabel: 'Build Something New',
    icon: 'layers',
    published: true,
    availabilityLabel: 'Available',
    shortDescription:
      'Simple, custom web tools, portals, and software built around the exact way your team works.',
    whatItIs:
      'When ready-made tools feel too complicated or do not fit your work, we build focused web applications and internal portals tailored to your everyday tasks—like managing members, staff, projects, or client records in one place.',
    problemSolved:
      'Teams often waste hours trying to force rigid software or tangled spreadsheets to match their real daily work.',
    whoNeedsIt: [
      'Organisations outgrowing spreadsheets and manual registers',
      'Founders and startups turning a fresh idea into a working web application',
      'Institutions needing a tidy online portal for staff, students, or members',
      'Small businesses wanting simple tools built specifically for their workflow',
    ],
    includedItems: [
      'Custom software',
      'Web applications',
      'Online portals',
      'Project and team management tools',
      'Member and customer records',
      'Custom dashboards',
      'Simple digital tools built in phases',
    ],
    approachSteps: [
      'Understand your daily routine and which tasks cause the most trouble.',
      'Start with the most useful core features so you see value quickly.',
      'Share working screens along the way so your team can try them early.',
      'Help everyone get comfortable using it and stay connected for updates.',
    ],
    benefits: [
      'Fits how your team actually works instead of forcing awkward habits',
      'Everything lives neatly in one place with fewer mistakes',
      'Can be built step-by-step in manageable phases',
      'Clean and easy for non-technical team members to learn',
    ],
    startSteps: [
      'Tell us about the idea you have or the everyday task you want to simplify.',
      'We talk through what a practical first version could look like.',
      'Move forward calmly with clear checkpoints and regular previews.',
    ],
  },
  {
    id: 'mobile-application-development',
    slug: 'mobile-application-development',
    homeTitle: 'Mobile Applications',
    title: 'Mobile Application Development',
    needCategory: 'build-something-new',
    needCategoryLabel: 'Build Something New',
    icon: 'smartphone',
    published: true,
    availabilityLabel: 'Available',
    shortDescription:
      'Friendly, dependable Android and iOS mobile apps for field teams, communities, and new product ideas.',
    whatItIs:
      'We build straightforward mobile apps that help people access services, submit field updates, or use your digital product right from their phones—designed to be simple, fast, and comfortable to tap through.',
    problemSolved:
      'Many community workers, customers, and small teams work mostly on their phones rather than at a desk, making desktop-only tools hard to use.',
    whoNeedsIt: [
      'Field teams and community organisations collecting updates on the move',
      'Startups and founders bringing a mobile app idea to life',
      'Businesses and institutions offering convenient phone access to their community',
    ],
    includedItems: [
      'Android applications',
      'iOS applications',
      'Cross-platform apps (one shared build for both phones)',
      'Simple field data collection apps',
      'Ongoing app updates and care',
    ],
    approachSteps: [
      'First check whether a mobile app or a mobile-friendly web app makes better practical sense for you.',
      'Keep screens clean, readable, and easy to use even on everyday phones.',
      'Test carefully across different phone sizes before release.',
      'Support ongoing updates as your users share feedback.',
    ],
    benefits: [
      'Easy for staff, students, or customers to use anywhere',
      'Honest advice on whether you truly need an app or a simpler web tool first',
      'Smooth connection with your web records and dashboards',
      'Built to grow steadily without unnecessary complexity',
    ],
    startSteps: [
      'Share who will use the app and the main thing you want it to help them do.',
      'We suggest the simplest, most practical way to build version one.',
      'Review screen sketches together before development starts.',
    ],
  },
  {
    id: 'digital-transformation',
    slug: 'digital-transformation',
    homeTitle: 'Organise Everyday Work',
    title: 'Digital Records & Everyday Workflows',
    needCategory: 'manage-work-better',
    needCategoryLabel: 'Manage Your Work Better',
    icon: 'workflow',
    published: true,
    availabilityLabel: 'Available',
    shortDescription:
      'Gentle, step-by-step transition from paper registers and scattered files into calm, organised digital workflows.',
    whatItIs:
      'Moving from paper files and scattered spreadsheets to digital tools does not need to feel overwhelming. We help small organisations and institutions modernise one practical process at a time—at a pace your team feels comfortable with.',
    problemSolved:
      'Paper documentation, endless WhatsApp messages, and scattered Excel files make finding records slow and preparing monthly updates stressful.',
    whoNeedsIt: [
      'Non-profits and community organisations managing programmes and records',
      'Schools and small institutions moving away from paper registers',
      'Small businesses organising daily activities, approvals, and documentation',
    ],
    includedItems: [
      'Digital record management',
      'Online documentation systems',
      'Project and activity tracking',
      'Simple approval and task workflows',
      'Organised reporting systems',
      'Team onboarding and simple walkthroughs',
    ],
    approachSteps: [
      'Sit with your team to see how paper files or spreadsheets currently work.',
      'Pick one high-friction routine to simplify first rather than changing everything overnight.',
      'Introduce clean, easy-to-use digital screens with zero jargon.',
      'Guide your team patiently and refine based on real daily use.',
    ],
    benefits: [
      'Less paperwork and fewer lost or duplicated records',
      'Everyone on the team can find needed details in seconds',
      'Gentle transition built around real people and real comfort levels',
      'More time for your actual mission instead of chasing files',
    ],
    startSteps: [
      'Tell us which everyday paperwork or file routine takes up the most time.',
      'We map a simple, phased plan that fits your team and budget.',
      'Start with one helpful improvement and expand only when ready.',
    ],
  },
  {
    id: 'data-management-analytics',
    slug: 'data-management-analytics',
    homeTitle: 'Data & Clear Reporting',
    title: 'Data Collection & Reporting Systems',
    needCategory: 'manage-work-better',
    needCategoryLabel: 'Manage Your Work Better',
    icon: 'database',
    published: true,
    availabilityLabel: 'Available',
    shortDescription:
      'Simple digital forms, tidy records, and easy-to-read reporting dashboards that save hours every month.',
    whatItIs:
      'We help organisations collect information neatly through simple online forms, store it safely in one place, and turn it into clear visual summaries and reports—without hours of manual Excel copy-pasting.',
    problemSolved:
      'When numbers live in ten different spreadsheets and paper notebooks, putting together a simple monthly or donor report can take days.',
    whoNeedsIt: [
      'Non-profits and social enterprises tracking programme reach and impact',
      'Institutions and schools keeping clean student, staff, or activity records',
      'Small businesses wanting clear visibility into everyday progress and sales',
    ],
    includedItems: [
      'Simple data collection forms',
      'Clean record organisation',
      'Easy-to-read dashboards',
      'Monthly and programme reporting tools',
      'Exportable spreadsheets and summaries',
    ],
    approachSteps: [
      'Look at the reports and summaries you have to prepare most often.',
      'Design simple digital forms that prevent messy or missing entries.',
      'Build a calm, readable dashboard showing only the numbers you genuinely care about.',
      'Make sure you can export your own data anytime with one click.',
    ],
    benefits: [
      'Reports that once took days can be checked in minutes',
      'Tidy, consistent records stored safely in one place',
      'Clearer understanding of what is working well and where support is needed',
      'Full ownership of all your organisation’s information',
    ],
    startSteps: [
      'Show us an example of the records you keep or reports you prepare manually.',
      'We design a cleaner way to collect and view that information.',
      'Test it with real entries so your team sees the time savings right away.',
    ],
  },
  {
    id: 'ai-and-automation',
    slug: 'ai-and-automation',
    homeTitle: 'Save Time with Automation & AI',
    title: 'Practical Automation & AI Tools',
    needCategory: 'save-time',
    needCategoryLabel: 'Save Time with Technology',
    icon: 'cpu',
    published: true,
    availabilityLabel: 'Available',
    shortDescription:
      'Helpful workflow automation, digital forms, and practical AI assistants that reduce repetitive office work.',
    whatItIs:
      'Automation and AI do not have to feel futuristic or complicated. We use them in grounded, practical ways—like automatically turning form responses into tidy reports, organising documents, or setting up helpful assistants for routine questions.',
    problemSolved:
      'Small teams with limited time end up repeating the same copy-paste work, sorting documents manually, or answering the exact same questions over and over.',
    whoNeedsIt: [
      'Small organisations handling lots of forms, registrations, or routine documents',
      'Growing teams wanting automated reminders and cleaner report preparation',
      'Businesses curious about practical AI without hype or heavy budgets',
    ],
    includedItems: [
      'Workflow automation',
      'Digital forms connected to your records',
      'Automated report preparation',
      'Document sorting and summarising help',
      'Practical AI assistants',
      'Safe AI integration with human review',
    ],
    approachSteps: [
      'Identify the repetitive tasks taking up your team’s week.',
      'Recommend simple automation first, and add AI only where it truly helps.',
      'Keep a person in control of important decisions and respect privacy carefully.',
      'Start with one small, useful time-saver so you see real value quickly.',
    ],
    benefits: [
      'Reclaims hours of repetitive administrative work every week',
      'Fewer manual typing errors across forms and summaries',
      'Plain-English guidance with honest boundaries—zero unnecessary hype',
      'Gentle adoption that supports your team rather than replacing human care',
    ],
    startSteps: [
      'Tell us which repetitive task feels most tiring for your team right now.',
      'We suggest a simple way to automate or assist with it.',
      'Try a small working version first before expanding further.',
    ],
  },
  {
    id: 'technology-consulting',
    slug: 'technology-consulting',
    homeTitle: 'Friendly Technology Advice',
    title: 'Technology Guidance & Consulting',
    needCategory: 'get-support',
    needCategoryLabel: 'Get Technology Support',
    icon: 'compass',
    published: true,
    availabilityLabel: 'Available',
    shortDescription:
      'Honest, jargon-free guidance when you are unsure which software, website, or digital approach makes sense.',
    whatItIs:
      'Not sure whether you need custom software or a simple ready-made tool? Unsure how to plan a digital project within your resources? We sit down with you, explain your options in everyday language, and help you choose a practical path.',
    problemSolved:
      'Without an in-house technical person, it is easy to feel confused by sales pitches, technical words, or uncertainty over where to begin.',
    whoNeedsIt: [
      'Leaders of small organisations unsure which digital tools to pick',
      'Founders shaping a new idea and wanting honest technical feedback',
      'Teams with an existing website or tool that feels hard to manage',
    ],
    includedItems: [
      'Plain-English technology planning',
      'Choosing between ready-made vs. custom tools',
      'Website and software health checkups',
      'Step-by-step phased digital roadmaps',
      'Ongoing technical advice and support',
    ],
    approachSteps: [
      'Listen to your goals, team comfort level, and available resources.',
      'Explain realistic options honestly—including when a free or simple tool is enough.',
      'Outline clear, practical next steps without pushing unnecessary work.',
      'Stay available if you would like help putting the plan into action.',
    ],
    benefits: [
      'Clarity and peace of mind before spending time or money',
      'Zero technical intimidation—ask any question freely',
      'Avoid paying for complicated tools your team will never use',
      'A realistic plan tailored to your exact stage and budget',
    ],
    startSteps: [
      'Reach out and tell us what you are trying to decide or improve.',
      'We have a friendly conversation to understand your context.',
      'Walk away with clear, practical options you can actually act on.',
    ],
  },
  {
    id: 'cloud-technical-support',
    slug: 'cloud-technical-support',
    homeTitle: 'Website & Hosting Care',
    title: 'Hosting, Maintenance & Technical Support',
    needCategory: 'get-support',
    needCategoryLabel: 'Get Technology Support',
    icon: 'cloud',
    published: false,
    availabilityLabel: 'Launching Soon',
    shortDescription:
      'Dedicated ongoing help with domains, hosting, backups, software updates, and everyday technical troubleshooting.',
    whatItIs:
      'A calm, dependable support track focused on keeping your website and digital tools healthy—handling domain renewals, hosting setup, backups, updates, and troubleshooting when something stops working.',
    problemSolved:
      'Small organisations often worry when a website goes down, a domain needs renewal, or a small technical issue pops up with nobody to call.',
    whoNeedsIt: [
      'Organisations without an internal IT staff member',
      'Teams wanting peace of mind around backups, security updates, and uptime',
      'Websites that need periodic content updates and technical care',
    ],
    includedItems: [
      'Website maintenance',
      'Domain and hosting support',
      'Software updates',
      'Regular backups and safety checks',
      'Friendly technical troubleshooting',
    ],
    approachSteps: [
      'Check how your current website, domain, and hosting are set up.',
      'Put clean backups and simple safety practices in place.',
      'Stay reachable whenever updates or fixes are needed.',
    ],
    benefits: [
      'Less worry about unexpected website issues or lost files',
      'A real person to ask when technical questions come up',
      'Keeps your digital tools working smoothly long after launch',
    ],
    startSteps: [
      'Our standalone maintenance plans are currently being prepared.',
      'We already provide support alongside projects we build—feel free to message us if you need help today.',
    ],
  },
  {
    id: 'ui-ux-product-design',
    slug: 'ui-ux-product-design',
    homeTitle: 'Simple Interface Design',
    title: 'Friendly Interface & Product Design',
    needCategory: 'build-something-new',
    needCategoryLabel: 'Build Something New',
    icon: 'pen-tool',
    published: false,
    availabilityLabel: 'Launching Soon',
    shortDescription:
      'Clear sketches, clickable previews, and easy-to-use screen layouts designed for everyday people.',
    whatItIs:
      'A dedicated design track for mapping out new websites, apps, and digital tools clearly before coding starts—making sure every screen feels intuitive and welcoming.',
    problemSolved:
      'Tools often fail simply because screens feel confusing, crowded, or stressful for everyday users.',
    whoNeedsIt: [
      'Founders wanting to see and test their app idea before building it',
      'Teams redesigning a confusing existing website or portal',
    ],
    includedItems: [
      'Simple screen wireframes',
      'Clickable previews',
      'Friendly visual layouts',
      'Ease-of-use reviews',
    ],
    approachSteps: [
      'Understand who will use the screen and what they want to finish quickly.',
      'Sketch clean, uncluttered layouts anyone can follow naturally.',
      'Refine together using clickable previews before development.',
    ],
    benefits: [
      'Easier for staff and visitors to learn with minimal training',
      'Prevents costly rework by testing ideas visually first',
      'Warm, trustworthy look across phones and desktops',
    ],
    startSteps: [
      'Our standalone design-only track is launching soon.',
      'Friendly design is already included inside every website and software project we build.',
    ],
  },
];

export const PUBLISHED_SERVICES = SERVICES_REGISTRY.filter((s) => s.published);
export const UPCOMING_SERVICES = SERVICES_REGISTRY.filter((s) => !s.published);

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES_REGISTRY.find((s) => s.slug === slug);
}

export interface ProblemSolutionItem {
  id: string;
  challenge: string;
  everydayReality: string;
  simpleSolutionTitle: string;
  simpleSolution: string;
  howItFeels: string;
  serviceSlug: string;
  serviceLabel: string;
}

export const PROBLEMS_WE_SOLVE: ProblemSolutionItem[] = [
  {
    id: 'multiple-excel-files',
    challenge: 'Managing records in multiple Excel files',
    everydayReality:
      'Different team members keep separate versions of spreadsheets on their own computers, making it easy to lose updates or mix up numbers.',
    simpleSolutionTitle: 'One tidy online record system',
    simpleSolution:
      'We set up a simple, shared digital space where your team enters and finds records in one place—always up to date and safely backed up.',
    howItFeels: 'No more asking "which Excel file is the latest one?"',
    serviceSlug: 'data-management-analytics',
    serviceLabel: 'Manage Your Work Better',
  },
  {
    id: 'paper-documentation',
    challenge: 'Maintaining paper-based documentation',
    everydayReality:
      'Registers, printed forms, and folders pile up quickly and make finding older information slow—especially when someone works outside the office.',
    simpleSolutionTitle: 'Simple digital forms & searchable records',
    simpleSolution:
      'We help you gently move key paper forms and registers online so details are neatly stored and searchable from a computer or phone.',
    howItFeels: 'Find any record in seconds instead of flipping through binders.',
    serviceSlug: 'digital-transformation',
    serviceLabel: 'Manage Your Work Better',
  },
  {
    id: 'manual-reports',
    challenge: 'Preparing reports manually',
    everydayReality:
      'Every month or quarter, someone has to spend days copying numbers from different files and notebooks just to put a basic report together.',
    simpleSolutionTitle: 'Automatic summaries & clean dashboards',
    simpleSolution:
      'When your daily details are recorded digitally, monthly and programme reports can be viewed and downloaded in just a few clicks.',
    howItFeels: 'Hours of stressful end-of-month copying turn into a quick review.',
    serviceSlug: 'data-management-analytics',
    serviceLabel: 'Save Time with Technology',
  },
  {
    id: 'projects-and-activities',
    challenge: 'Managing projects and activities',
    everydayReality:
      'Tasks, events, and team responsibilities get buried inside long messaging groups, making it hard to see what is finished and what still needs attention.',
    simpleSolutionTitle: 'A clear activity & project tracker',
    simpleSolution:
      'We create a straightforward workspace tailored to your programmes so everyone can see upcoming tasks, dates, and progress calmly.',
    howItFeels: 'Everyone stays on the same page without constant follow-up calls.',
    serviceSlug: 'software-development',
    serviceLabel: 'Manage Your Work Better',
  },
  {
    id: 'keeping-info-organised',
    challenge: 'Keeping information organised',
    everydayReality:
      'Important contacts, guidelines, photos, and documents end up scattered across personal phones, email threads, and folders.',
    simpleSolutionTitle: 'A neat central hub for your team',
    simpleSolution:
      'We organise your key documents and internal information into an easy-to-navigate online portal with clear access for the right people.',
    howItFeels: 'New and existing team members know exactly where everything lives.',
    serviceSlug: 'digital-transformation',
    serviceLabel: 'Manage Your Work Better',
  },
  {
    id: 'professional-online-presence',
    challenge: 'Building a professional online presence',
    everydayReality:
      'You are doing meaningful work, yet people searching for your organisation online cannot easily find a clear, trustworthy website.',
    simpleSolutionTitle: 'A warm, clear, mobile-friendly website',
    simpleSolution:
      'We build a clean website that tells your story clearly, looks great on phones, and makes it easy for supporters, clients, or partners to contact you.',
    howItFeels: 'A website you feel proud to share on every message and brochure.',
    serviceSlug: 'website-design-development',
    serviceLabel: 'Get Online',
  },
  {
    id: 'communicating-stakeholders',
    challenge: 'Communicating with different stakeholders',
    everydayReality:
      'Sharing updates, notices, or forms with community members, parents, donors, or customers takes too much manual back-and-forth.',
    simpleSolutionTitle: 'Clear information portals & online forms',
    simpleSolution:
      'We create simple public pages, notice boards, and digital forms so updates reach people clearly and responses arrive organised automatically.',
    howItFeels: 'Clearer communication with far fewer repetitive phone calls.',
    serviceSlug: 'website-design-development',
    serviceLabel: 'Get Online',
  },
  {
    id: 'repetitive-admin',
    challenge: 'Managing repetitive administrative work',
    everydayReality:
      'Small teams spend precious hours repeating routine entries, formatting the same letters, or sorting incoming enquiries by hand.',
    simpleSolutionTitle: 'Helpful automation & practical AI tools',
    simpleSolution:
      'We automate predictable everyday steps and set up simple, human-reviewed tools that handle routine busywork quietly in the background.',
    howItFeels: 'More hours back every week for the real people you serve.',
    serviceSlug: 'ai-and-automation',
    serviceLabel: 'Save Time with Technology',
  },
  {
    id: 'finding-tech-support',
    challenge: 'Finding the right technical support',
    everydayReality:
      'Without an IT department, even small website updates, hosting issues, or choosing the right software can feel confusing and stressful.',
    simpleSolutionTitle: 'A friendly technology partner you can call',
    simpleSolution:
      'We explain options in plain English, help maintain your digital tools, and guide you honestly without pushing things you do not need.',
    howItFeels: 'Knowing there is someone approachable ready to help when you get stuck.',
    serviceSlug: 'technology-consulting',
    serviceLabel: 'Get Technology Support',
  },
];
