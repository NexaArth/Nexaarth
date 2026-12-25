export type ProductStatus = 'Coming Soon' | 'In Development' | 'Exploring';

export type ProductCategory =
  | 'Business Software'
  | 'SaaS Platforms'
  | 'AI Applications'
  | 'Management Systems'
  | 'Productivity Tools'
  | 'Data Platforms'
  | 'Automation Solutions';

export interface ProductInitiative {
  id: string;
  name: string;
  category: ProductCategory;
  status: ProductStatus;
  shortDescription: string;
  problemItSolves: string;
  plannedFocus: string[];
  honestNote: string;
}

/**
 * Editable Products & Innovation Registry.
 * Add real launched products here without changing page architecture.
 * All current entries represent honest, transparent future product tracks.
 */
export const PRODUCT_INITIATIVES: ProductInitiative[] = [
  {
    id: 'business-operations-suite',
    name: 'Unified Operations Workspace',
    category: 'Business Software',
    status: 'In Development',
    shortDescription:
      'A modular operations foundation being researched to help growing teams manage clients, tasks, and internal records without stitching together half a dozen disconnected tools.',
    problemItSolves:
      'Small and growing organisations often juggle separate spreadsheets, chat groups, and billing tools—losing context every time a team member switches tasks.',
    plannedFocus: [
      'Clean client, record, and task organisation in one place',
      'Lightweight onboarding suitable for non-technical teams',
      'Modular structure that adapts to different sectors without bloat',
    ],
    honestNote:
      'Currently in early internal architecture and problem validation. Not yet publicly released.',
  },
  {
    id: 'project-delivery-tracker',
    name: 'Structured Project & Delivery Hub',
    category: 'Management Systems',
    status: 'Coming Soon',
    shortDescription:
      'A calm, transparent project and milestone tracking platform designed for teams that want clarity on deliverables without overly complex enterprise setup.',
    problemItSolves:
      'Many project tools either feel too informal for client accountability or too heavy for everyday teams to keep updated consistently.',
    plannedFocus: [
      'Clear milestone timelines and ownership visibility',
      'Simple client-friendly progress views',
      'Structured review and feedback checkpoints',
    ],
    honestNote:
      'Planned for early prototype testing following initial workflow validation.',
  },
  {
    id: 'saas-multi-org-core',
    name: 'Sector-Adaptable SaaS Core',
    category: 'SaaS Platforms',
    status: 'Exploring',
    shortDescription:
      'Exploring reusable cloud-native foundations for industry-specific software platforms tailored to Indian and global SMB workflows.',
    problemItSolves:
      'Many specialised industries rely on outdated legacy software because building modern cloud platforms from scratch takes significant time.',
    plannedFocus: [
      'Secure multi-organisation architecture with clean role controls',
      'Mobile-first web accessibility across low-bandwidth environments',
      'Flexible reporting and localisation support',
    ],
    honestNote:
      'In active research and architectural exploration based on recurring client patterns.',
  },
  {
    id: 'practical-ai-workflow-companion',
    name: 'Document & Knowledge Assistant',
    category: 'AI Applications',
    status: 'Exploring',
    shortDescription:
      'Investigating privacy-conscious AI tools that help teams summarise lengthy documents, organise internal notes, and retrieve verified institutional knowledge faster.',
    problemItSolves:
      'Important operational knowledge is often trapped inside long PDFs, meeting notes, and archived folders that teams rarely have time to search manually.',
    plannedFocus: [
      'Source-grounded answers tied directly to an organisation’s own files',
      'Clear human-in-the-loop review before any action is finalised',
      'Privacy-first data boundaries and predictable usage controls',
    ],
    honestNote:
      'Currently in concept validation and technical feasibility testing.',
  },
  {
    id: 'structured-data-collection',
    name: 'Clean Field & Impact Data Platform',
    category: 'Data Platforms',
    status: 'In Development',
    shortDescription:
      'A structured data collection and reporting platform envisioned for organisations that gather recurring field, service, or programme records.',
    problemItSolves:
      'Manual form aggregation and inconsistent spreadsheet entries make accurate monitoring and reporting unnecessarily slow and error-prone.',
    plannedFocus: [
      'Validated digital forms that work smoothly on mobile devices',
      'Automatic organisation into clean, exportable datasets',
      'Straightforward visual dashboards for periodic reviews',
    ],
    honestNote:
      'Early specification underway, informed directly by real operational challenges.',
  },
  {
    id: 'everyday-workflow-automator',
    name: 'Routine Workflow Automator',
    category: 'Automation Solutions',
    status: 'Exploring',
    shortDescription:
      'Exploring lightweight automation templates that connect common forms, notifications, and record updates for teams without dedicated IT departments.',
    problemItSolves:
      'Small teams repeatedly perform the same administrative handoffs every day because custom integrations feel out of reach.',
    plannedFocus: [
      'Plain-English workflow templates for common business routines',
      'Clear audit logs showing what ran and when',
      'Reliable error alerts so nothing silently drops',
    ],
    honestNote:
      'In early exploratory research to identify the most universal automation patterns.',
  },
  {
    id: 'calm-team-productivity',
    name: 'Focused Daily Productivity Suite',
    category: 'Productivity Tools',
    status: 'Exploring',
    shortDescription:
      'Exploring minimal, distraction-free digital tools that help independent professionals and small teams plan priorities, notes, and client follow-ups calmly.',
    problemItSolves:
      'Modern productivity apps often add more notifications and configuration overhead than actual clarity.',
    plannedFocus: [
      'Fast, clutter-free daily planning and lightweight documentation',
      'Clean keyboard and mobile ergonomics',
      'Simple exports with full user ownership of data',
    ],
    honestNote:
      'Long-term exploratory direction aligned with NEXAARTH’s simplicity philosophy.',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Business Software',
  'SaaS Platforms',
  'AI Applications',
  'Management Systems',
  'Productivity Tools',
  'Data Platforms',
  'Automation Solutions',
];
