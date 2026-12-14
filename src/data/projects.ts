export type JourneyStep = {
  step: string
  title: string
  description: string
}

export type ProcessStep = {
  title: string
  description: string
  deliverable: string
}

export type Project = {
  slug: string
  number: string
  title: string
  shortTitle: string
  tagline: string
  category: string
  stage: string
  tags: string[]
  description: string
  highlights: string[]
  targets?: { label: string; value: string; note: string }[]
  theme: {
    a: string
    b: string
    c: string
    ink: string
    chip: string
  }
  overview: string[]
  problem: {
    intro: string
    points: { title: string; body: string }[]
  }
  goals: string[]
  research: {
    intro: string
    points: { title: string; body: string }[]
    note: string
  }
  journey: JourneyStep[]
  process: ProcessStep[]
  solution: {
    intro: string
    features: { title: string; body: string }[]
  }
  tools: {
    design: string[]
    technology: string[]
  }
  disclaimer: string
}

export const projects: Project[] = [
  {
    slug: 'assetoptima',
    number: '01',
    title: 'AssetOptima — IT Asset & License Optimizer',
    shortTitle: 'AssetOptima',
    tagline: 'Enterprise platform concept',
    category: 'Enterprise Platform · Product Management · Technology',
    stage: 'Product concept · 2025',
    tags: ['Product Management', 'Enterprise', 'AI-assisted'],
    description:
      'An enterprise platform designed to optimize asset management and SaaS usage through mobile asset inventory tracking, QR-based validation, and AI-powered cost optimization.',
    highlights: [
      'Mobile asset inventory tracking',
      'QR-based validation',
      'Predictive license forecasting using Prophet and ARIMA',
      'Anomaly detection using Isolation Forest',
      'Intelligent offboarding recommendations',
    ],
    targets: [
      {
        label: 'SaaS wastage reduction',
        value: '20–30%',
        note: 'Proposed project target',
      },
      {
        label: 'Anomaly detection F1-score',
        value: '> 85%',
        note: 'Proposed project target',
      },
      {
        label: 'Forecasting MAPE',
        value: '< 15%',
        note: 'Proposed project target',
      },
    ],
    theme: {
      a: '#EAE3F4',
      b: '#D8C7F0',
      c: '#B9C6E8',
      ink: '#765B99',
      chip: '#F3EEFA',
    },
    overview: [
      'AssetOptima is an enterprise platform concept built around a familiar organizational blind spot: the gap between the technology a company owns and the technology it actually uses.',
      'The product brings device inventory, software licenses, and SaaS subscriptions into one operating view. A mobile inventory flow captures physical assets, QR-based validation keeps records trustworthy, and AI-assisted analysis helps teams anticipate license needs and act on unused spend before renewal.',
      'The work sits at the intersection of product thinking, requirements analysis, and system design — translating an operational problem into a coherent platform concept with a clear set of product targets.',
    ],
    problem: {
      intro:
        'Asset and license information often lives across spreadsheets, finance records, and individual memory. The result is a quiet form of operational waste: devices that cannot be located, licenses that renew automatically, and SaaS seats that are no longer used.',
      points: [
        {
          title: 'Low inventory confidence',
          body: 'Asset records age quickly when they depend on manual updates. Teams lose time reconciling what exists, who owns it, and where it is.',
        },
        {
          title: 'Licenses outlive their need',
          body: 'Renewals can happen without a clear picture of active usage, making unused seats difficult to identify and justify.',
        },
        {
          title: 'Offboarding is fragmented',
          body: 'When people leave, access and device recovery depend on coordination across several teams and checklists, leaving room for missed steps.',
        },
      ],
    },
    goals: [
      'Create a single, trustworthy view of IT assets and software licenses.',
      'Make physical inventory fast and reliable through mobile capture and QR validation.',
      'Use forecasting to support proactive license planning rather than reactive renewal.',
      'Surface anomalies and unused capacity so teams can act earlier.',
      'Turn offboarding into a clear, repeatable recommendation flow.',
    ],
    research: {
      intro:
        'The discovery direction was framed around the operational reality of IT and finance teams — how assets are recorded, how renewals are decided, and where information breaks down between departments.',
      points: [
        {
          title: 'Workflow mapping',
          body: 'Trace the end-to-end asset lifecycle: procurement, assignment, maintenance, recovery, and retirement.',
        },
        {
          title: 'Decision context',
          body: 'Understand what information is needed before a license renewal, upgrade, or offboarding decision is made.',
        },
        {
          title: 'Data reliability',
          body: 'Identify the points where manual entry introduces uncertainty and where validation would add the most value.',
        },
      ],
      note: 'Research is presented as the project’s discovery framework. Field findings will be documented as the concept develops.',
    },
    journey: [
      {
        step: '01',
        title: 'Capture',
        description:
          'An IT administrator registers assets through a mobile inventory flow, adding details and attaching a QR identifier.',
      },
      {
        step: '02',
        title: 'Validate',
        description:
          'QR-based validation links the physical asset to its record, confirming that the inventory reflects reality.',
      },
      {
        step: '03',
        title: 'Analyze',
        description:
          'License and SaaS usage data is reviewed for anomalies, unused capacity, and unusual consumption patterns.',
      },
      {
        step: '04',
        title: 'Forecast',
        description:
          'Prophet and ARIMA forecasting models estimate future license needs to support renewal planning.',
      },
      {
        step: '05',
        title: 'Act',
        description:
          'The platform recommends license adjustments and offboarding actions, giving teams a clear next step.',
      },
    ],
    process: [
      {
        title: 'Frame the problem',
        description:
          'Define the operational problem, the people affected, and the decisions the platform needs to support.',
        deliverable: 'Problem statement, stakeholder map, product scope',
      },
      {
        title: 'Translate requirements',
        description:
          'Convert discovery into functional requirements for inventory, validation, analytics, and offboarding.',
        deliverable: 'Requirement set, feature outline, success targets',
      },
      {
        title: 'Shape the system',
        description:
          'Structure the data relationships between assets, users, licenses, and usage — then map the analytical layer.',
        deliverable: 'Data & feature architecture, AI method selection',
      },
      {
        title: 'Design the experience',
        description:
          'Translate the system into an interface direction for administrators, with clarity around status and action.',
        deliverable: 'User flows, interface concept, design direction',
      },
    ],
    solution: {
      intro:
        'AssetOptima is proposed as a single operating layer for asset and license decisions — with mobile-first capture and analysis designed to turn records into action.',
      features: [
        {
          title: 'Mobile asset inventory',
          body: 'A field-ready capture flow for registering devices, ownership, condition, and location without returning to a desk.',
        },
        {
          title: 'QR-based validation',
          body: 'Each asset can be tied to a scannable identifier, making physical audits faster and records more dependable.',
        },
        {
          title: 'Predictive license forecasting',
          body: 'Prophet and ARIMA are proposed to model demand over time and support forward-looking renewal planning.',
        },
        {
          title: 'Anomaly detection',
          body: 'Isolation Forest is proposed to highlight unusual usage or cost patterns that deserve attention.',
        },
        {
          title: 'Offboarding recommendations',
          body: 'A structured recommendation flow connects departing employees to the devices, licenses, and access that need to be recovered.',
        },
      ],
    },
    tools: {
      design: ['Figma', 'FigJam', 'Notion'],
      technology: ['Prophet', 'ARIMA', 'Isolation Forest', 'Jira', 'Trello'],
    },
    disclaimer:
      'AssetOptima is presented as a product concept. The figures shown are project targets, not verified outcomes. Visual placeholders indicate where final interface and architecture documentation will be added.',
  },
  {
    slug: 'findgrid',
    number: '02',
    title: 'FindGrid — AI-Powered Campus Lost & Found',
    shortTitle: 'FindGrid',
    tagline: 'Campus product concept',
    category: 'Product Design · UI/UX · Software Engineering',
    stage: 'Product concept',
    tags: ['UI/UX', 'Software Engineering', 'AI-assisted'],
    description:
      'A campus-based Lost & Found platform designed to simplify reporting, searching for, and recovering lost belongings within university environments.',
    highlights: [
      'AI-powered image recognition',
      'Advanced search and filtering',
      'Lost and found item management',
      'Ownership verification',
      'Private communication between users',
      'Secure authentication',
    ],
    theme: {
      a: '#E4EAF4',
      b: '#D8C7F0',
      c: '#C7DDE4',
      ink: '#5F6E91',
      chip: '#EFF2F9',
    },
    overview: [
      'FindGrid is a campus lost-and-found concept that replaces scattered group chats and notice boards with one structured place to report, search, and recover lost belongings.',
      'The concept pairs a familiar item-listing experience with image-assisted matching, ownership verification, and private communication. The goal is not only to help people find items, but to make the handover feel safe and trustworthy.',
      'The project brings product design and software thinking together: defining the matching logic, mapping the recovery journey, and shaping the interface that supports it.',
    ],
    problem: {
      intro:
        'Lost items on campus are usually reported through informal channels — messaging groups, social posts, or word of mouth. Information disappears quickly, descriptions are inconsistent, and there is no reliable way to confirm who an item really belongs to.',
      points: [
        {
          title: 'Reports are fragmented',
          body: 'Lost and found posts live in different places, making it hard to search or follow up on a single item.',
        },
        {
          title: 'Matching is manual',
          body: 'Owners and finders have to compare descriptions by hand, which slows recovery and misses obvious matches.',
        },
        {
          title: 'Handover needs trust',
          body: 'Without a verification step, returning an item can create uncertainty for both the finder and the owner.',
        },
      ],
    },
    goals: [
      'Give campus communities one clear place to report and search for lost items.',
      'Reduce manual effort through image-assisted matching and structured filters.',
      'Protect both parties with ownership verification and private communication.',
      'Make the recovery journey easy to follow from report to handover.',
      'Design an experience that works for students on the move.',
    ],
    research: {
      intro:
        'The discovery frame focused on how students currently report lost belongings, what they need before trusting a handover, and which moments cause a search to be abandoned.',
      points: [
        {
          title: 'Current behaviour',
          body: 'Map the informal channels students use and the information they typically share when an item goes missing.',
        },
        {
          title: 'Trust moments',
          body: 'Understand what evidence makes an owner or finder comfortable with a handover.',
        },
        {
          title: 'Search friction',
          body: 'Identify the description details that help people recognise an item quickly and accurately.',
        },
      ],
      note: 'Research is presented as the project’s discovery framework. Field findings will be documented as the concept develops.',
    },
    journey: [
      {
        step: '01',
        title: 'Report',
        description:
          'A student reports a lost or found item with a photo, description, category, and last-known location.',
      },
      {
        step: '02',
        title: 'Match',
        description:
          'Image recognition and structured filters surface potential matches from existing reports.',
      },
      {
        step: '03',
        title: 'Verify',
        description:
          'Ownership questions and private messaging help confirm the right owner before any exchange.',
      },
      {
        step: '04',
        title: 'Recover',
        description:
          'The two parties agree on a safe handover, and the item is marked as recovered.',
      },
    ],
    process: [
      {
        title: 'Understand the campus context',
        description:
          'Frame the problem around student behaviour, existing channels, and the trust required for a handover.',
        deliverable: 'Problem framing, user assumptions, scope',
      },
      {
        title: 'Map the recovery journey',
        description:
          'Define the states an item moves through, from report to verified return.',
        deliverable: 'Journey map, item states, key screens',
      },
      {
        title: 'Design the interface',
        description:
          'Create a calm, searchable interface with clear item cards, filters, and a private conversation flow.',
        deliverable: 'Wireframes, UI direction, prototype',
      },
      {
        title: 'Plan the implementation',
        description:
          'Outline the data model, authentication, image handling, and matching approach needed to build it.',
        deliverable: 'Technical outline, feature priorities',
      },
    ],
    solution: {
      intro:
        'FindGrid is proposed as a focused campus utility: fast to report into, easy to search, and careful about the moment an item changes hands.',
      features: [
        {
          title: 'AI-powered image recognition',
          body: 'Uploaded photos are proposed to support visual similarity, helping connect found items with lost reports.',
        },
        {
          title: 'Advanced search and filtering',
          body: 'Category, location, date, and keyword filters make a growing list of reports navigable.',
        },
        {
          title: 'Item management',
          body: 'A clear status model — lost, found, matched, recovered — keeps every report current.',
        },
        {
          title: 'Ownership verification',
          body: 'Structured questions help confirm that an item is being returned to the right person.',
        },
        {
          title: 'Private communication',
          body: 'In-platform messaging keeps contact details private until both parties choose to share them.',
        },
        {
          title: 'Secure authentication',
          body: 'Campus-verified accounts reduce misuse and make interactions more accountable.',
        },
      ],
    },
    tools: {
      design: ['Figma', 'FigJam'],
      technology: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'GitHub'],
    },
    disclaimer:
      'FindGrid is presented as a product concept. Visual placeholders indicate where research artefacts, flows, and interface screens will be added.',
  },
  {
    slug: 'tiket-kita',
    number: '03',
    title: 'Tiket Kita',
    shortTitle: 'Tiket Kita',
    tagline: 'UX research & interface design',
    category: 'UI/UX Design',
    stage: 'UX case study',
    tags: ['UX Research', 'User Flows', 'Wireframes'],
    description:
      'A ticket booking platform project involving UX research, user flow exploration, and wireframe development to create a seamless booking experience.',
    highlights: ['UX Research', 'User Flows', 'Wireframe Development'],
    theme: {
      a: '#F1E4EC',
      b: '#E1D2EF',
      c: '#D8C7F0',
      ink: '#7A5F86',
      chip: '#F8EFF5',
    },
    overview: [
      'Tiket Kita is a UX design case study exploring how people discover, choose, and book tickets online.',
      'The work focused on the early, structural layers of the experience: understanding user expectations through research, mapping the decisions that lead to a booking, and translating those decisions into clear wireframes.',
      'Rather than jumping to visual polish, the project treats clarity as the core design material — reducing hesitation at each step of the booking journey.',
    ],
    problem: {
      intro:
        'Booking a ticket asks people to make a series of connected decisions under time pressure: which event, which date, which seats, which payment. When those decisions are poorly sequenced, the experience feels heavier than it needs to be.',
      points: [
        {
          title: 'Choice overload',
          body: 'Too many options presented at once can slow down or interrupt the path to a decision.',
        },
        {
          title: 'Unclear progression',
          body: 'Users need to know where they are, what comes next, and whether they can still change their mind.',
        },
        {
          title: 'Confidence before payment',
          body: 'The final steps depend on a clear summary of what is being purchased and what happens after.',
        },
      ],
    },
    goals: [
      'Understand user expectations and friction points in online ticket booking.',
      'Map a linear, understandable flow from discovery to confirmation.',
      'Reduce cognitive load at each decision point.',
      'Translate the flow into wireframes that make the structure easy to evaluate.',
    ],
    research: {
      intro:
        'The research direction centred on how users compare options, what information they need before committing, and where uncertainty tends to appear in a booking flow.',
      points: [
        {
          title: 'User expectations',
          body: 'Identify the information users look for first when choosing an event or ticket.',
        },
        {
          title: 'Decision points',
          body: 'Map the moments where users pause, compare, or need reassurance.',
        },
        {
          title: 'Flow continuity',
          body: 'Look for interruptions between selecting a ticket and completing a booking.',
        },
      ],
      note: 'Research is presented as the project’s discovery framework. Findings will be added as the case study is documented.',
    },
    journey: [
      {
        step: '01',
        title: 'Discover',
        description: 'Browse available events and identify an option worth exploring.',
      },
      {
        step: '02',
        title: 'Select',
        description: 'Choose a date, ticket type, and quantity with the necessary details in view.',
      },
      {
        step: '03',
        title: 'Review',
        description: 'Confirm the selection and understand the total before moving forward.',
      },
      {
        step: '04',
        title: 'Book',
        description: 'Complete the booking through a clear, focused confirmation step.',
      },
    ],
    process: [
      {
        title: 'Research',
        description:
          'Explore user needs, booking habits, and common points of hesitation.',
        deliverable: 'Research notes, user assumptions',
      },
      {
        title: 'Flow exploration',
        description:
          'Map the decisions and states involved in moving from interest to a confirmed booking.',
        deliverable: 'User flow, decision map',
      },
      {
        title: 'Wireframing',
        description:
          'Translate the flow into low-fidelity screens that make the structure testable.',
        deliverable: 'Wireframe set, screen hierarchy',
      },
      {
        title: 'Review',
        description:
          'Evaluate the flow for clarity, continuity, and unnecessary steps.',
        deliverable: 'Refined wireframes, design rationale',
      },
    ],
    solution: {
      intro:
        'The proposed direction is a calm, sequential booking experience — showing only what is needed at each step, while keeping the full journey visible.',
      features: [
        {
          title: 'Progressive disclosure',
          body: 'Present decisions in the order users naturally make them, rather than all at once.',
        },
        {
          title: 'Visible progress',
          body: 'A clear sense of position and next step reduces uncertainty throughout the flow.',
        },
        {
          title: 'Confident review',
          body: 'A dedicated summary screen gives users the context they need before confirming.',
        },
        {
          title: 'Structure-first wireframes',
          body: 'Low-fidelity layouts keep attention on hierarchy and flow before visual styling.',
        },
      ],
    },
    tools: {
      design: ['Figma', 'FigJam'],
      technology: ['User Flows', 'Wireframes'],
    },
    disclaimer:
      'Tiket Kita is presented as a UX case study. Visual placeholders indicate where research outputs, user flows, and wireframes will be added.',
  },
  {
    slug: 'charmfashion-glow',
    number: '04',
    title: 'CharmFashion & Glow.AI',
    shortTitle: 'CharmFashion & Glow.AI',
    tagline: 'AI consultation concept',
    category: 'Product Design · UI/UX Design',
    stage: 'Product concept',
    tags: ['Product Design', 'UI/UX', 'AI-assisted'],
    description:
      'An AI-powered fashion and beauty consultation platform that provides personalized style suggestions and product recommendations based on user preferences.',
    highlights: [
      'Product Concept',
      'User-Centered Consultation Flow',
      'UI/UX Design',
      'Personalized Product Recommendations',
    ],
    theme: {
      a: '#F3E8F0',
      b: '#E8DDF4',
      c: '#E3C9E4',
      ink: '#7F5F86',
      chip: '#F9F0F7',
    },
    overview: [
      'CharmFashion & Glow.AI is a product design concept for a fashion and beauty consultation experience powered by personal preference.',
      'The platform imagines a conversation-first alternative to endless browsing: users share their style context, and the experience responds with considered suggestions and product recommendations.',
      'The design work focused on the consultation flow — how to ask better questions, build trust in the recommendations, and keep the experience feeling personal rather than transactional.',
    ],
    problem: {
      intro:
        'Online fashion and beauty discovery is broad but not always personal. Users face a large catalogue, inconsistent guidance, and recommendations that rarely account for their actual preferences, occasion, or constraints.',
      points: [
        {
          title: 'Discovery fatigue',
          body: 'A large catalogue can make it harder, not easier, to find something that feels right.',
        },
        {
          title: 'Generic recommendations',
          body: 'Suggestions built on popularity alone often miss the context behind a user’s choice.',
        },
        {
          title: 'Trust in AI advice',
          body: 'Personalized suggestions need to feel explainable and controllable to be useful.',
        },
      ],
    },
    goals: [
      'Design a consultation flow that feels personal and easy to follow.',
      'Capture user preferences without turning the experience into a long form.',
      'Make AI-assisted recommendations feel relevant, explainable, and optional.',
      'Connect style suggestions to a clear product discovery step.',
    ],
    research: {
      intro:
        'The discovery frame explored how people describe their style, where they look for guidance, and what makes a recommendation feel trustworthy.',
      points: [
        {
          title: 'Style language',
          body: 'Understand how users talk about their preferences, occasions, and the way they want to feel.',
        },
        {
          title: 'Advice behaviour',
          body: 'Map where users currently seek fashion and beauty guidance, and why.',
        },
        {
          title: 'Trust & control',
          body: 'Identify what users need in order to accept, adjust, or reject a recommendation.',
        },
      ],
      note: 'Research is presented as the project’s discovery framework. Findings will be added as the case study is documented.',
    },
    journey: [
      {
        step: '01',
        title: 'Onboard',
        description:
          'The user enters with a goal — an occasion, a look, or a product category to explore.',
      },
      {
        step: '02',
        title: 'Share',
        description:
          'A short, conversational intake captures preferences, context, and constraints.',
      },
      {
        step: '03',
        title: 'Consult',
        description:
          'The experience responds with a curated direction and the reasoning behind it.',
      },
      {
        step: '04',
        title: 'Discover',
        description:
          'Recommendations lead to products the user can explore, save, or refine.',
      },
    ],
    process: [
      {
        title: 'Define the concept',
        description:
          'Clarify the product promise, the user it serves, and the role of AI in the experience.',
        deliverable: 'Concept statement, value proposition',
      },
      {
        title: 'Design the consultation',
        description:
          'Shape a preference flow that feels conversational and stays short enough to complete.',
        deliverable: 'Consultation flow, question set',
      },
      {
        title: 'Design the interface',
        description:
          'Create a visual direction that balances fashion editorial character with clarity.',
        deliverable: 'UI direction, key screens',
      },
      {
        title: 'Refine the recommendation experience',
        description:
          'Make results feel personal, transparent, and easy to adjust.',
        deliverable: 'Recommendation states, refinement controls',
      },
    ],
    solution: {
      intro:
        'The proposed experience treats AI as a thoughtful stylist rather than a search engine — asking, listening, and then offering a direction the user can shape.',
      features: [
        {
          title: 'Guided consultation',
          body: 'A short conversational intake captures occasion, style preferences, and practical constraints.',
        },
        {
          title: 'Personalized direction',
          body: 'Suggestions are grouped into a coherent look or routine rather than a disconnected list.',
        },
        {
          title: 'Explainable recommendations',
          body: 'Each suggestion can reference the preferences it responds to, helping users trust the result.',
        },
        {
          title: 'Refine and explore',
          body: 'Users can adjust their inputs and see how the recommendations respond.',
        },
      ],
    },
    tools: {
      design: ['Figma', 'FigJam'],
      technology: ['Product Concept', 'UI/UX Design', 'Prototype'],
    },
    disclaimer:
      'CharmFashion & Glow.AI is presented as a product design concept. Visual placeholders indicate where concept screens and prototype flows will be added.',
  },
]

export const getProject = (slug: string) => projects.find((project) => project.slug === slug)
