export interface ProjectCaseStudy {
  overview: string;
  problemStatement: string;
  solution: string;
  architectureNote: string;
  architectureDiagrams: {
    title: string;
    layers: string[];
    footer?: string;
  }[];
  customerFeatures: string[];
  adminFeatures: string[];
  authAndSecurity: string[];
  databaseDesign: string[];
  deployment: string[];
  challengesAndSolutions?: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  title: string;
  featured: boolean;
  summary: string;
  screenshot: string;
  screenshotAlt: string;
  liveUrl: string;
  liveLabel: string;
  githubUrl?: string;
  reviewerNote?: string;
  technologies: {
    label: string;
    group?: string;
  }[];
  highlights: string[];
  caseStudy: ProjectCaseStudy;
}

export const projects: ProjectItem[] = [
  {
    id: 'me-store',
    name: 'Me Store',
    title: 'Me Store — Full-Stack E-Commerce Platform',
    featured: true,
    summary:
      'An e-commerce platform with customer authentication, persistent shopping carts, checkout, order history and inventory management.',
    screenshot: '/images/projects/me-store.png',
    screenshotAlt: 'Me Store e-commerce web application storefront interface',
    liveUrl: 'https://me-store-12.web.app/',
    liveLabel: 'Explore Live Store',
    githubUrl: 'https://github.com/Narasimha-Jampana/ME-STORE',
    reviewerNote: 'Choose Demo Customer to explore without signing up.',
    technologies: [
      { label: 'React.js', group: 'Live Application' },
      { label: 'Vite', group: 'Live Application' },
      { label: 'JavaScript', group: 'Live Application' },
      { label: 'CSS3', group: 'Live Application' },
      { label: 'Firebase Auth', group: 'Live Application' },
      { label: 'Cloud Firestore', group: 'Live Application' },
      { label: 'Firebase Hosting', group: 'Live Application' },
      { label: 'Python', group: 'Separate REST Backend' },
      { label: 'FastAPI', group: 'Separate REST Backend' },
      { label: 'SQLAlchemy', group: 'Separate REST Backend' },
      { label: 'Pydantic', group: 'Separate REST Backend' },
      { label: 'PostgreSQL', group: 'Separate REST Backend' },
      { label: 'JWT & Argon2', group: 'Separate REST Backend' },
      { label: 'Alembic', group: 'Separate REST Backend' },
    ],
    highlights: [
      'Implemented customer and admin access controls using Firebase Authentication and Firestore rules.',
      'Developed product management, inventory tracking and batch initialization of 30 sample products.',
      'Built a separate FastAPI and PostgreSQL backend with SQLAlchemy, JWT, Argon2 and Alembic.',
    ],
    caseStudy: {
      overview:
        'Me Store is a full-stack e-commerce platform built to demonstrate both rapid cloud-backed product delivery and structured relational backend engineering. The live deployed storefront runs on React.js and Firebase, while the repository also includes a separate FastAPI and PostgreSQL REST API implementation.',
      problemStatement:
        'Small retail storefronts need a responsive shopping experience where customers can browse inventory, manage persistent carts, and track orders, while store administrators need reliable catalog and stock controls without exposing sensitive customer or inventory write operations.',
      solution:
        'Implemented a React.js single-page storefront with dedicated customer and admin workflows, paired with strict Firestore security rules for the live deployment and a separate, modular FastAPI + PostgreSQL backend service for relational data modeling and token-based authentication.',
      architectureNote:
        'The live application at me-store-12.web.app uses React.js with Firebase Authentication and Cloud Firestore. The FastAPI + PostgreSQL service lives in the repository as a separate REST backend implementation and is not called by the live Firebase storefront.',
      architectureDiagrams: [
        {
          title: 'LIVE APPLICATION',
          layers: ['React.js Frontend', 'Firebase Authentication', 'Cloud Firestore'],
          footer: 'Hosting: Firebase Hosting',
        },
        {
          title: 'SEPARATE BACKEND IMPLEMENTATION',
          layers: ['REST API Client', 'FastAPI', 'SQLAlchemy', 'PostgreSQL'],
          footer: 'Auth & Migrations: JWT, Argon2, Alembic',
        },
      ],
      customerFeatures: [
        'Customer registration, email/password login, password recovery, and one-click Demo Customer access',
        'Product search, category filtering, detailed product views, and stock availability indicators',
        'Persistent shopping cart with quantity updates, checkout workflow, order history, and profile management',
      ],
      adminFeatures: [
        'Dedicated Admin Login and inventory management dashboard',
        'Full product CRUD operations and product image uploads',
        'Batch initialization utility for 30 sample products',
      ],
      authAndSecurity: [
        'Live app: Firebase Authentication with Firestore security rules validating documents, scoping carts/orders to the owning customer, and restricting catalog writes to admin accounts',
        'Separate backend: JWT-based stateless authentication with Argon2 password hashing and Pydantic request/response validation',
      ],
      databaseDesign: [
        'Cloud Firestore collections for products, user profiles, carts, and orders in the live Firebase deployment',
        'PostgreSQL relational schema managed via SQLAlchemy ORM models and Alembic migrations in the separate FastAPI service',
      ],
      deployment: [
        'Frontend production bundle built with Vite and deployed on Firebase Hosting',
        'Source code and separate FastAPI backend maintained in GitHub (Narasimha-Jampana/ME-STORE)',
      ],
      challengesAndSolutions: [
        'Frictionless reviewer onboarding: Added a Demo Customer sign-in flow so technical reviewers can test browsing, cart persistence, and checkout without creating a personal account.',
        'Role-based data isolation: Enforced Firestore rules separating admin catalog mutations from customer-scoped cart and order documents.',
      ],
    },
  },
  {
    id: 'ai-code-converter',
    name: 'AI Code Converter',
    title: 'AI Code Converter',
    featured: false,
    summary:
      'An AI-assisted developer tool that translates source code between programming languages and helps users explore different programming syntaxes.',
    screenshot: '/images/projects/code-converter.png',
    screenshotAlt: 'AI Code Converter dual-pane code translation interface',
    liveUrl: 'https://code-converter-nj.web.app/',
    liveLabel: 'Live Demo',
    githubUrl:
      'https://github.com/Narasimha-jampana/Code-Conveter-Make-Logic-Not-Language-',
    technologies: [
      { label: 'Python' },
      { label: 'JavaScript' },
      { label: 'Firebase' },
      { label: 'Generative AI' },
    ],
    highlights: [
      'Dual-pane source and target code editor for comparing syntax side by side.',
      'Supports selecting between Python, JavaScript, TypeScript, Java, C++, Go, Rust, and more.',
      'Includes file upload and one-click copy controls for quick snippet testing.',
    ],
    caseStudy: {
      overview:
        'AI Code Converter is a browser-based developer utility designed to help learners and developers translate code snippets across programming languages and compare syntax patterns.',
      problemStatement:
        'Developers learning a new language or porting small utility snippets often spend time manually mapping idioms and standard syntax between languages.',
      solution:
        'Built a focused dual-pane web interface with source and target language selectors, file upload support, and generative AI-assisted translation hosted on Firebase.',
      architectureNote:
        'Frontend web application hosted on Firebase Hosting, integrating generative AI translation with client-side source/target editor panes.',
      architectureDiagrams: [
        {
          title: 'APPLICATION FLOW',
          layers: ['Web Editor Interface (JavaScript)', 'Generative AI Translation', 'Firebase Hosting'],
        },
      ],
      customerFeatures: [
        'Side-by-side source and target code panes with UTF-8 file upload and copy actions',
        'Selectable source and target languages (Python, JavaScript, TypeScript, Java, C, C++, Go, Rust, and others)',
      ],
      adminFeatures: ['Static client deployment managed via Firebase Hosting'],
      authAndSecurity: ['No user account required to test translations in the web interface'],
      databaseDesign: ['Stateless snippet translation workflow without persistent user storage'],
      deployment: ['Deployed on Firebase Hosting at code-converter-nj.web.app'],
    },
  },
  {
    id: 'bmart-supermarket',
    name: 'BMart Supermarket',
    title: 'BMart Supermarket',
    featured: false,
    summary:
      'A grocery shopping application that enables customers to browse products, manage a shopping cart and submit orders through WhatsApp.',
    screenshot: '/images/projects/bmart.png',
    screenshotAlt: 'BMart Supermarket online grocery storefront interface',
    liveUrl: 'https://bmart-supermarket-app-9214a.web.app/',
    liveLabel: 'Live Demo',
    githubUrl: 'https://github.com/Narasimha-jampana/B-Mart-supermart-',
    technologies: [
      { label: 'HTML5' },
      { label: 'CSS3' },
      { label: 'JavaScript' },
      { label: 'Firebase' },
    ],
    highlights: [
      'Responsive grocery catalog with product search and category filters.',
      'Interactive shopping cart drawer with item quantity controls and cart clearing.',
      'Formatted WhatsApp order submission directly from the cart.',
    ],
    caseStudy: {
      overview:
        'BMart Supermarket is a mobile-friendly local grocery storefront that streamlines browsing everyday items and sending structured cart orders to the store via WhatsApp.',
      problemStatement:
        'Local grocery shoppers often order via unstructured text messages or phone calls, making item quantities and totals hard to track for both customers and store owners.',
      solution:
        'Created a clean product catalog with category filtering, a client-side shopping cart drawer, and a formatted WhatsApp checkout link that pre-fills the customer order summary.',
      architectureNote:
        'Static web storefront built with HTML5, CSS3, and JavaScript, hosted on Firebase Hosting with WhatsApp URL-based order handoff.',
      architectureDiagrams: [
        {
          title: 'STOREFRONT FLOW',
          layers: ['HTML5 / CSS3 / JavaScript UI', 'Client-Side Cart State', 'WhatsApp Order Handoff'],
          footer: 'Hosting: Firebase Hosting',
        },
      ],
      customerFeatures: [
        'Product catalog with search and category filtering (Fruits & Veg, Dairy, Snacks, Beverages, Dry Fruits)',
        'Slide-over cart drawer with quantity management and total calculation',
        'One-click Checkout on WhatsApp generating a pre-filled order message',
      ],
      adminFeatures: ['Catalog and promotional sections configured for local supermarket items'],
      authAndSecurity: ['Public storefront requiring no login to browse or build a cart'],
      databaseDesign: ['Client-side cart state and catalog data served with Firebase Hosting'],
      deployment: ['Deployed on Firebase Hosting at bmart-supermarket-app-9214a.web.app'],
    },
  },
];
