import { l, type Localized } from "@/lib/i18n";
export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: Localized;
  problem: Localized;
  solution: Localized;
  challenges: Localized;
  features: Localized[];
  technologies: string[];
  github: string;
  status: Localized;
  role: Localized;
  architecture: string[];
  note: Localized;
  featured: boolean;
}
export const projects: Project[] = [
  {
    slug: "nordvity",
    title: "Nordvity",
    category: "AI & AUTOMATION",
    summary: l(
      "Du fichier vidéo à la publication. Un pipeline local, piloté de bout en bout.",
      "From video file to publication. A local pipeline, controlled end to end.",
    ),
    problem: l(
      "Préparer et publier des vidéos courtes implique plusieurs outils, des tâches répétitives et un suivi distinct pour chaque réseau.",
      "Preparing and publishing short-form video involves multiple tools, repetitive tasks, and separate tracking for each platform.",
    ),
    solution: l(
      "Une application local-first réunit traitement FFmpeg, validation humaine, génération de légendes avec Ollama et publication via les APIs des plateformes. React dialogue avec une API Hono ; Prisma conserve les états dans SQLite.",
      "A local-first application brings together FFmpeg processing, human review, Ollama captions, and publishing through platform APIs. React talks to a Hono API; Prisma persists state in SQLite.",
    ),
    challenges: l(
      "Orchestrer les jobs persistants, reprendre après une interruption et isoler les échecs de publication par plateforme. Les événements SSE synchronisent le suivi dans l’interface.",
      "Orchestrating persistent jobs, recovering after interruption, and isolating publishing failures per platform. SSE events keep the interface up to date.",
    ),
    features: [
      l(
        "Normalisation vidéo 9:16, templates et FFmpeg",
        "9:16 video normalization, templates, and FFmpeg",
      ),
      l(
        "Légendes générées localement avec Ollama",
        "Locally generated captions with Ollama",
      ),
      l(
        "Approbation humaine et planification",
        "Human approval and scheduling",
      ),
      l(
        "Adaptateurs TikTok, Instagram et Facebook",
        "TikTok, Instagram, and Facebook adapters",
      ),
      l(
        "Tests de pipeline, reprise et publication dans le dépôt",
        "Pipeline, recovery, and publishing tests in the repository",
      ),
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Hono",
      "Prisma",
      "SQLite",
      "FFmpeg",
      "Ollama",
    ],
    github: "nordvity-auto",
    status: l("En développement", "In development"),
    role: l(
      "Développement Full Stack · stage Leadrogen",
      "Full Stack development · Leadrogen internship",
    ),
    architecture: [
      "React / Vite",
      "Hono · REST / SSE",
      "Prisma / SQLite",
      "FFmpeg + Ollama",
      "Social APIs",
    ],
    note: l(
      "Outil local mono-utilisateur. La publication nécessite les identifiants et autorisations des plateformes. Aucun déploiement public vérifié.",
      "Local single-user tool. Publishing requires platform credentials and permissions. No verified public deployment.",
    ),
    featured: true,
  },
  {
    slug: "whatsapp-orders",
    title: "WhatsApp Orders",
    category: "BUSINESS AUTOMATION",
    summary: l(
      "Transformer une conversation en commande, sans perdre le fil du stock.",
      "Turn a conversation into an order, while keeping inventory in sync.",
    ),
    problem: l(
      "Les commandes reçues par messagerie doivent rester cohérentes avec les produits, les stocks et les échanges clients.",
      "Orders received through messaging need to stay consistent with products, inventory, and customer conversations.",
    ),
    solution: l(
      "Un chatbot guide la recherche produit, le panier et la confirmation. Un dashboard React centralise les opérations ; une API Express et Prisma gèrent les données MySQL.",
      "A chatbot guides product search, cart building, and confirmation. A React dashboard centralizes operations; an Express API and Prisma manage MySQL data.",
    ),
    challenges: l(
      "Réserver et libérer le stock dans des transactions, traiter les webhooks sans doublons et découpler la logique métier des fournisseurs WhatsApp.",
      "Reserving and releasing stock transactionally, handling webhooks without duplication, and decoupling business logic from WhatsApp providers.",
    ),
    features: [
      l(
        "Recherche, panier et cycle de commande",
        "Search, cart, and order lifecycle",
      ),
      l(
        "Adaptateurs Twilio, Meta et Baileys",
        "Twilio, Meta, and Baileys adapters",
      ),
      l(
        "Import Excel et ingestion PDF avec OCR",
        "Excel import and PDF ingestion with OCR",
      ),
      l(
        "Authentification JWT, RBAC et journal d’audit",
        "JWT authentication, RBAC, and audit log",
      ),
      l(
        "Dashboard produits, commandes et conversations",
        "Products, orders, and conversations dashboard",
      ),
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "MySQL",
      "Docker",
      "JWT",
      "RBAC",
    ],
    github: "whatsapp-orders-bot",
    status: l("Implémentation disponible", "Implementation available"),
    role: l(
      "Développement Full Stack · stage CEAC",
      "Full Stack development · CEAC internship",
    ),
    architecture: [
      "WhatsApp providers",
      "Express / Webhooks",
      "Order services",
      "Prisma / MySQL",
      "React admin",
    ],
    note: l(
      "Les intégrations nécessitent une configuration fournisseur. La présence de tests ne constitue pas une validation des services externes en production.",
      "Integrations require provider configuration. Included tests do not establish production validation of external services.",
    ),
    featured: true,
  },
  {
    slug: "smsi-platform",
    title: "SMSI Platform",
    category: "CYBERSECURITY / GRC",
    summary: l(
      "Sensibiliser, sécuriser les accès et rendre les actions traçables.",
      "Build security awareness, protect access, and make actions traceable.",
    ),
    problem: l(
      "La sensibilisation à la sécurité doit s’accompagner d’un suivi des parcours et d’une gestion contrôlée des accès.",
      "Security awareness needs learning progress tracking and controlled access management.",
    ),
    solution: l(
      "Une plateforme Next.js rassemble modules pédagogiques, quiz, suivi des résultats et administration. Les données sont stockées dans MySQL, avec un cache Redis optionnel.",
      "A Next.js platform brings together learning modules, quizzes, results tracking, and administration. Data is stored in MySQL, with optional Redis caching.",
    ),
    challenges: l(
      "Protéger les routes avec authentification et rôles, intégrer la 2FA et journaliser les actions utiles à l’audit.",
      "Protecting routes with authentication and roles, integrating 2FA, and recording auditable actions.",
    ),
    features: [
      l("Modules de sensibilisation et quiz", "Awareness modules and quizzes"),
      l(
        "Suivi des résultats et administration",
        "Results tracking and administration",
      ),
      l(
        "Authentification JWT et routes 2FA",
        "JWT authentication and 2FA routes",
      ),
      l("Journalisation des actions et exports", "Action logging and exports"),
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "MySQL",
      "Redis",
      "Docker",
      "JWT",
    ],
    github: "smsi-platform",
    status: l("Prototype fonctionnel", "Functional prototype"),
    role: l("Développement de la plateforme", "Platform development"),
    architecture: [
      "Next.js / React",
      "Authenticated API",
      "Learning + Audit",
      "MySQL",
      "Redis cache",
    ],
    note: l(
      "Projet logiciel autour des concepts SMSI. Il ne constitue ni une certification ISO 27001 ni une preuve de conformité réglementaire.",
      "Software project built around ISMS concepts. It is neither an ISO 27001 certification nor proof of regulatory compliance.",
    ),
    featured: true,
  },
  {
    slug: "shopmad",
    title: "ShopMAD",
    category: "E-COMMERCE / FULL STACK",
    summary: l(
      "Un parcours d’achat fluide, du catalogue à la commande WhatsApp.",
      "A streamlined shopping journey, from catalog to WhatsApp order.",
    ),
    problem: l(
      "Proposer un catalogue web avec un panier persistant, tout en conservant la messagerie comme canal de commande.",
      "Providing a web catalog with a persistent cart while retaining messaging as the ordering channel.",
    ),
    solution: l(
      "Next.js sert le catalogue et les fiches produits. Zustand conserve le panier côté navigateur. MongoDB et Mongoose alimentent les produits, gérés dans un dashboard administrateur.",
      "Next.js serves the catalog and product details. Zustand persists the browser cart. MongoDB and Mongoose power products, managed in an admin dashboard.",
    ),
    challenges: l(
      "Maintenir la cohérence du panier entre les visites, générer le récapitulatif WhatsApp et relier les opérations CRUD au catalogue.",
      "Keeping the cart consistent across visits, generating the WhatsApp summary, and connecting CRUD operations to the catalog.",
    ),
    features: [
      l(
        "Catalogue responsive et fiches produits",
        "Responsive catalog and product pages",
      ),
      l("Panier persistant avec Zustand", "Persistent cart with Zustand"),
      l("Commande par lien WhatsApp", "Orders through WhatsApp links"),
      l("Dashboard de gestion des produits", "Product management dashboard"),
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Zustand",
      "Tailwind CSS",
    ],
    github: "ecommerce",
    status: l("Implémentation disponible", "Implementation available"),
    role: l("Développement Full Stack", "Full Stack development"),
    architecture: [
      "Next.js catalog",
      "Zustand cart",
      "Product API",
      "MongoDB / Mongoose",
      "WhatsApp link",
    ],
    note: l(
      "La commande se poursuit dans WhatsApp. Aucun paiement en ligne n’est revendiqué.",
      "Ordering continues in WhatsApp. No online payment functionality is claimed.",
    ),
    featured: true,
  },
];
