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
  {
    slug: "multi-agent-orchestration-framework",
    title: "Multi-Agent Orchestration Framework",
    category: "AI SYSTEMS",
    summary: l(
      "Orchestrer des agents IA locaux avec baux atomiques, reprise sur checkpoint et bascule sur quota.",
      "Orchestrate local AI coding agents with atomic leases, checkpoint resumption, and quota-aware failover.",
    ),
    problem: l(
      "Déléguer des tâches de code à plusieurs agents expose à des doublons d’exécution, des conflits de fichiers, des quotas épuisés et des risques d’escalade de privilèges.",
      "Delegating coding tasks across multiple agents introduces duplicate runs, overlapping file edits, exhausted quotas, and privilege-escalation risks.",
    ),
    solution: l(
      "Un framework Python 3.12 sans dépendance externe coordonne Codex CLI et un pont IDE via des fichiers JSON/JSONL, des baux exclusifs O_EXCL, un routage par capacités et une barrière d’approbation humaine.",
      "A stdlib-only Python 3.12 framework coordinates Codex CLI and an IDE file bridge using JSON/JSONL state, exclusive O_EXCL leases, capability routing, and an owner-approval gate.",
    ),
    challenges: l(
      "Empêcher toute double exécution sur résultat inconnu, nettoyer l’environnement des secrets transmis aux sous-processus et assurer un transfert atomique des baux.",
      "Preventing duplicate execution on unknown outcomes, scrubbing secret environment variables from child processes, and transferring leases atomically.",
    ),
    features: [
      l(
        "Baux atomiques O_EXCL avec détection de chevauchement de fichiers",
        "Atomic O_EXCL leases with file-set overlap detection",
      ),
      l(
        "Checkpoints persistants et prompts de reprise sans redémarrage",
        "Persistent checkpoints and resume prompts without restarting",
      ),
      l(
        "Routage par capacités/permissions et blocage des actions sensibles",
        "Capability/permission routing with owner-approval gate",
      ),
      l(
        "Suivi des quotas fournisseurs et bascule opt-in entre agents",
        "Provider quota tracking and opt-in cross-agent failover",
      ),
      l(
        "Durcissement optionnel par ACL Windows (aperçu, application, restauration)",
        "Optional Windows ACL hardening (preview, apply, restore)",
      ),
    ],
    technologies: [
      "Python 3.12",
      "Git Worktrees",
      "PowerShell",
      "GitHub Actions",
      "unittest",
    ],
    github: "multi-agent-orchestration-framework",
    status: l("Édition publique vérifiée", "Verified public edition"),
    role: l(
      "Conception & ingénierie système · projet personnel",
      "System design & engineering · personal project",
    ),
    architecture: [
      "Coordinator",
      "Router & Approval Gate",
      "Atomic Leases",
      "Checkpoints & Quota",
      "Worktree / Bridge Workers",
    ],
    note: l(
      "Démo hors ligne et suite de tests automatisés exécutées sans clé API ni appel réseau.",
      "Offline simulation demo and automated test suite run without API keys or network calls.",
    ),
    featured: true,
  },
  {
    slug: "cinematic-storytelling-engine",
    title: "Cinematic Storytelling Engine",
    category: "AI SYSTEMS",
    summary: l(
      "Pipeline narratif piloté par LLM local (Ollama) avec file SQLite, calibration QA et validation humaine.",
      "Local-LLM narrated-story pipeline with SQLite task queue, calibrated QA judge, and human approval gate.",
    ),
    problem: l(
      "Produire des scénarios structurés avec des modèles locaux exige de gérer les crashs, les boucles de répétition LLM, les limites matérielles et la cohérence narrative.",
      "Generating structured screenplays with local models requires handling crashes, LLM repeat loops, hardware budgets, and narrative QA consistency.",
    ),
    solution: l(
      "Une architecture en couches associe client Ollama local, file de tâches SQLite récupérable, gestionnaire de ressources, juge QA calibré, checkpoints de rendu et porte d’approbation humaine obligatoire.",
      "A layered architecture combines a local Ollama client, crash-recoverable SQLite task queue, resource gate, calibrated QA judge, render checkpoints, and a mandatory human approval gate.",
    ),
    challenges: l(
      "Calibrer un évaluateur automatisé, reprendre un rendu frame par frame après interruption et bloquer toute publication sans validation humaine explicite.",
      "Calibrating an automated screenplay judge, resuming frame rendering after interruption, and holding publication until explicit human sign-off.",
    ),
    features: [
      l(
        "File SQLite persistante avec récupération des tâches expirées",
        "Persistent SQLite task queue with stale-task recovery",
      ),
      l(
        "Client Ollama local avec reprise sur répétition de tokens",
        "Local Ollama client with repeat-limit retry handling",
      ),
      l(
        "Évaluateur de scénario calibré et diagnostic QA structuré",
        "Calibrated screenplay judge and structured QA diagnostics",
      ),
      l(
        "Checkpoints de rendu frame par frame avec mise en quarantaine",
        "Frame-level render checkpoints with invalid-frame quarantine",
      ),
      l(
        "Porte d’approbation humaine bloquant la publication par défaut",
        "Human approval gate holding publication by default",
      ),
    ],
    technologies: [
      "Python 3.12",
      "Ollama",
      "SQLite",
      "PyYAML",
      "NumPy",
      "unittest",
    ],
    github: "cinematic-storytelling-engine",
    status: l("Édition publique vérifiée", "Verified public edition"),
    role: l(
      "Architecture & développement · projet personnel",
      "Architecture & development · personal project",
    ),
    architecture: [
      "Story Intake & Rights",
      "SQLite Queue & Resources",
      "Local LLM / Mock Pipeline",
      "Calibrated QA & Human Gate",
      "Checkpointed Render",
    ],
    note: l(
      "Fonctionne hors ligne par défaut avec adaptateurs mock ; Ollama local reste optionnel.",
      "Runs offline by default with mock adapters; local Ollama execution is optional.",
    ),
    featured: true,
  },
  {
    slug: "procedural-3d-visualization-engine",
    title: "Procedural 3D Visualization Engine",
    category: "3D & AUTOMATION",
    summary: l(
      "Scènes mécaniques 3D générées par code dans Blender (bpy) et synchronisées sur la narration.",
      "Procedural Blender (bpy) mechanical explainers driven directly by narration timings.",
    ),
    problem: l(
      "Synchroniser une animation 3D mécanique, des repères visuels, des sous-titres et un mixage audio reproductible demande normalement un montage manuel coûteux.",
      "Synchronizing mechanical 3D animation, callout labels, subtitles, and broadcast-checked audio normally requires brittle manual editing.",
    ),
    solution: l(
      "Un moteur Python pilote trois scènes Blender procédurales (serrure à goupilles, fermeture éclair, roue libre) à partir de repères de narration, avec audio synthétique, sous-titres et contrôle qualité FFmpeg.",
      "A Python engine drives three procedural Blender scenes (pin tumbler, zipper, freewheel) from narration cues, paired with synthetic audio, subtitles, and FFmpeg QC.",
    ),
    challenges: l(
      "Coupler des timings audio mesurés aux courbes d’animation Blender et garantir un rendu/mixage reproductible avec normalisation de loudness.",
      "Binding measured audio timings to Blender animation cues while keeping rendering, loudness normalization, and QC reproducible.",
    ),
    features: [
      l(
        "Boîte à outils Blender (bpy) réutilisable : géométrie, caméras, timings",
        "Reusable Blender (bpy) toolkit: geometry, cameras, cue timings",
      ),
      l(
        "Trois scènes mécaniques procédurales complètes (pin_tumbler, zipper, freewheel)",
        "Three full procedural mechanical scenes (pin_tumbler, zipper, freewheel)",
      ),
      l(
        "Pipeline narration/SFX/mixage normalisé et sous-titres synchronisés",
        "Normalized narration/SFX mixing and synchronized subtitles",
      ),
      l(
        "Contrôle qualité FFmpeg 12 points et mode aperçu hors Blender",
        "12-check FFmpeg QC and offline preview mode without Blender",
      ),
    ],
    technologies: [
      "Python 3.12",
      "Blender (bpy)",
      "FFmpeg",
      "NumPy",
      "unittest",
    ],
    github: "procedural-3d-visualization-engine",
    status: l("Édition publique vérifiée", "Verified public edition"),
    role: l(
      "Ingénierie 3D procédurale & pipeline · projet personnel",
      "Procedural 3D & pipeline engineering · personal project",
    ),
    architecture: [
      "Episode Spec",
      "Narration & Cue Timing",
      "Procedural Blender (bpy)",
      "Audio Mix & Subtitles",
      "FFmpeg 12-Point QC",
    ],
    note: l(
      "Inclut un aperçu Blender réel (docs/assets/blender_preview.png) et un mode de démonstration autonome sans Blender.",
      "Includes a real Blender render preview (docs/assets/blender_preview.png) and a standalone preview mode without Blender.",
    ),
    featured: true,
  },
  {
    slug: "ai-media-automation-pipeline",
    title: "AI Media Automation Pipeline",
    category: "AI & AUTOMATION",
    summary: l(
      "Pipeline vidéo autonome avec checkpoints SHA-256, audio procédural, QA FFmpeg et créneaux UCB1.",
      "Unattended checkpointed video pipeline with SHA-256 manifests, procedural audio, FFmpeg QA, and UCB1 slot planning.",
    ),
    problem: l(
      "Automatiser la production et la planification de vidéos courtes sans superviser chaque étape impose tolérance aux pannes, contrôle qualité strict et gestion des fenêtres d’exécution.",
      "Running unattended short-video production and slot planning requires fault tolerance, strict QA gates, and local operating-window awareness.",
    ),
    solution: l(
      "Un ordonnanceur SQLite à verrou exclusif enchaîne six étapes vérifiées par empreintes SHA-256, synthétise et mixe l’audio en NumPy, contrôle la vidéo via FFmpeg/FFprobe et planifie les créneaux via UCB1.",
      "A locked SQLite scheduler runs six SHA-256-verified stages, synthesizes and mixes audio in NumPy, validates video via FFmpeg/FFprobe, and schedules slots using UCB1.",
    ),
    challenges: l(
      "Invalider proprement les étapes aval en cas de dérive d’artefact et bloquer toute publication sur rapport QA absent ou négatif.",
      "Invalidating downstream checkpoints on artifact drift and blocking upload dispatch whenever QA manifests are missing or failing.",
    ),
    features: [
      l(
        "Ordonnanceur 6 étapes avec reprise et détection de dérive SHA-256",
        "6-stage scheduler with resume and SHA-256 drift invalidation",
      ),
      l(
        "Synthèse musicale procédurale (6 styles) et mixage asservi au RMS vocal",
        "Procedural music synthesis (6 styles) and voice-gated RMS mixing",
      ),
      l(
        "QA texte/variété (Jaccard), rappel vocal multiset et QA FFmpeg/FFprobe",
        "Story/variety Jaccard QA, multiset voice recall, and FFmpeg/FFprobe QA",
      ),
      l(
        "Planification adaptative de créneaux (rotation + UCB1) et publication opt-in",
        "Adaptive slot planning (rotation + UCB1) and opt-in publishing",
      ),
    ],
    technologies: [
      "Python 3.12",
      "SQLite",
      "NumPy",
      "FFmpeg",
      "FFprobe",
      "unittest",
    ],
    github: "ai-media-automation-pipeline",
    status: l("Édition publique vérifiée", "Verified public edition"),
    role: l(
      "Conception & développement · projet personnel",
      "Design & development · personal project",
    ),
    architecture: [
      "Operating Windows",
      "SQLite Stage Scheduler",
      "NumPy Procedural Audio",
      "FFmpeg / Voice QA",
      "UCB1 Slot & Mock Publisher",
    ],
    note: l(
      "Publication automatique désactivée par défaut ; démonstration locale complète avec adaptateurs mock.",
      "Auto-upload disabled by default; complete offline demo runs with local mock adapters.",
    ),
    featured: false,
  },
  {
    slug: "cross-platform-publishing-engine",
    title: "Cross-Platform Publishing Engine",
    category: "API & AUTOMATION",
    summary: l(
      "File de publication idempotente dry-run-first pour Instagram Graph API et YouTube avec OAuth2 et QC.",
      "Idempotent, dry-run-first publishing queue for Instagram Graph API and YouTube with OAuth2 and render QC.",
    ),
    problem: l(
      "Publier via des APIs sociales expose aux doubles envois après crash, aux décalages horaires DST, aux erreurs de confidentialité et aux jetons expirés.",
      "Publishing through social APIs risks duplicate uploads after crashes, DST scheduling bugs, accidental public posts, and expired tokens.",
    ),
    solution: l(
      "Un moteur cœur 100 % stdlib Python offre un registre JSON atomique verrouillé, déduplication SHA-256, OAuth2 loopback, adaptateurs Instagram/YouTube vérifiés et rendu/QC FFmpeg.",
      "A stdlib-only core provides an OS-locked atomic JSON ledger, SHA-256 deduplication, loopback OAuth2, verified Instagram/YouTube adapters, and FFmpeg render/QC.",
    ),
    challenges: l(
      "Transformer toute mutation réseau ambiguë en manual_review sans jamais rejouer aveuglément un upload déjà envoyé.",
      "Routing ambiguous remote mutations to manual_review so partially completed uploads are never replayed blindly.",
    ),
    features: [
      l(
        "Mode dry-run par défaut et double garde allow_public + --confirm",
        "Dry-run default with explicit allow_public + --confirm gates",
      ),
      l(
        "Déduplication par identifiant et empreinte SHA-256 avec détection de conflits",
        "Item-ID and SHA-256 deduplication with parameter-conflict rejection",
      ),
      l(
        "OAuth2 loopback sécurisé (hmac.compare_digest, vérification d’expiration)",
        "Hardened loopback OAuth2 (hmac.compare_digest, expiry validation)",
      ),
      l(
        "Planification fuseau horaire IANA stricte (rejet des trous/chevauchements DST)",
        "Strict IANA timezone scheduling (DST gap/overlap protection)",
      ),
      l(
        "Compositeur timeline FFmpeg/ASS, alignement de sous-titres et QC EBU R128",
        "FFmpeg/ASS timeline compositor, subtitle alignment, and EBU R128 QC",
      ),
    ],
    technologies: [
      "Python 3.12",
      "OAuth2",
      "Instagram Graph API",
      "YouTube Data API",
      "FFmpeg",
      "unittest",
    ],
    github: "cross-platform-publishing-engine",
    status: l("Édition publique vérifiée", "Verified public edition"),
    role: l(
      "Architecture & intégration API · projet personnel",
      "Architecture & API integration · personal project",
    ),
    architecture: [
      "Timeline Render & QC",
      "OS-Locked JSON Queue",
      "DST-Safe Scheduler",
      "Loopback OAuth2 Store",
      "Instagram / YouTube / Mock Adapters",
    ],
    note: l(
      "Aucun identifiant requis pour les tests et la démonstration hors ligne.",
      "No credentials required for the offline test suite and demonstration.",
    ),
    featured: false,
  },
  {
    slug: "intelligent-educational-media-engine",
    title: "Intelligent Educational Media Engine",
    category: "AI & EDTECH",
    summary: l(
      "Moteur vidéo pédagogique : planification de scènes, vérification factuelle, alignement CTC et infographies animées.",
      "Educational video engine: scene planning, content-verification gate, CTC forced alignment, and animated infographics.",
    ),
    problem: l(
      "Générer des vidéos éducatives automatisées exige de bloquer les affirmations non vérifiées, synchroniser précisément les sous-titres au mot près et animer des schémas lisibles.",
      "Automated educational video generation requires blocking unverified claims, synchronizing word-level subtitles accurately, and animating legible infographics.",
    ),
    solution: l(
      "Un moteur Python modulaire combine planification de scènes, porte de vérification configurable, alignement forcé CTC, générateur de sous-titres mot à mot et animations Pillow/FFmpeg.",
      "A modular Python engine combines scene planning, a configurable verification gate, CTC forced alignment, word-level subtitles, and Pillow/FFmpeg motion graphics.",
    ),
    challenges: l(
      "Maintenir une synchronisation sous-titres/visuels précise tout en gardant l’ensemble du pipeline testable hors ligne.",
      "Keeping subtitle-to-visual synchronization tight while keeping the entire pipeline testable offline.",
    ),
    features: [
      l(
        "Planification de scènes et direction de mouvement structurée",
        "Structured scene planning and motion direction",
      ),
      l(
        "Porte de vérification de contenu configurable par politique",
        "Policy-driven content-verification gate",
      ),
      l(
        "Alignement forcé CTC et sous-titres synchronisés au mot près",
        "CTC forced alignment and word-level subtitle cues",
      ),
      l(
        "Animations infographiques procédurales (tableaux, révélations, normalisation arabe)",
        "Procedural infographic animations (tables, reveals, Arabic normalization)",
      ),
    ],
    technologies: ["Python 3.12", "NumPy", "Pillow", "FFmpeg", "unittest"],
    github: "intelligent-educational-media-engine",
    status: l("Édition publique vérifiée", "Verified public edition"),
    role: l(
      "Conception & développement · projet personnel",
      "Design & development · personal project",
    ),
    architecture: [
      "Scene & Motion Planner",
      "Content Verification Gate",
      "CTC Alignment & Subtitles",
      "Pillow Infographic Renderer",
      "FFmpeg Final QA",
    ],
    note: l(
      "Démo hors ligne sur le système solaire produisant un aperçu vidéo vérifié par QA et des sous-titres synchronisés.",
      "Offline solar-system demo produces a QA-verified preview video and synchronized subtitle sidecars.",
    ),
    featured: false,
  },
  {
    slug: "autonomous-media-production-framework",
    title: "Autonomous Media Production Framework",
    category: "AI & AUTOMATION",
    summary: l(
      "Moteur multi-profils isolés avec checkpoints de reprise, garde ressources RAM/disque/GPU/fenêtres, motion graphics et QC.",
      "Multi-profile production engine with isolated configs, resumable checkpoints, RAM/disk/GPU/window resource gates, motion graphics, and QC.",
    ),
    problem: l(
      "Maintenir plusieurs lignes éditoriales automatisées conduit souvent à du code dupliqué et à des risques de mélange de configurations ou de saturation machine.",
      "Operating multiple automated content profiles often leads to duplicated pipelines, cross-profile leakage, and host resource exhaustion.",
    ),
    solution: l(
      "Un framework unique isole chaque profil déclaratif (thème, file de sujets, épisodes), orchestre des étapes avec checkpoints de reprise, contrôle les fenêtres et ressources système (RAM/disque/GPU/FFmpeg) et produit audio, visuels 2D et QC.",
      "A single framework isolates each declarative profile (theme, topic queue, episodes), orchestrates resumable checkpoints, enforces operating-window and RAM/disk/GPU/FFmpeg resource gates, and renders 2D graphics, audio, and QC.",
    ),
    challenges: l(
      "Garantir l’isolation stricte entre profils et la reprise exacte après interruption sans recalculer les étapes validées.",
      "Enforcing strict isolation across profiles and resuming mid-episode without recomputing validated stages.",
    ),
    features: [
      l(
        "Isolation multi-profils par répertoire déclaratif (brands/) et échafaudage",
        "Declarative multi-profile isolation (brands/) and workspace scaffolding",
      ),
      l(
        "Checkpoints résumables par étape (reprise démontrée après interruption TTS)",
        "Resumable per-stage checkpoints (demonstrated mid-TTS resume)",
      ),
      l(
        "Garde ressources système (fenêtres horaires, RAM, disque, GPU optionnel, processus FFmpeg) avant rendu",
        "Host resource gate (operating windows, RAM, disk, optional GPU, active FFmpeg) before rendering",
      ),
      l(
        "Rendu 2D Pillow, ambiance audio procédurale, sous-titres et QC FFmpeg",
        "Pillow 2D motion renderer, procedural ambient audio, subtitles, and FFmpeg QC",
      ),
    ],
    technologies: ["Python 3.12", "NumPy", "Pillow", "FFmpeg", "unittest"],
    github: "autonomous-media-production-framework",
    status: l("Édition publique vérifiée", "Verified public edition"),
    role: l(
      "Architecture & développement · projet personnel",
      "Architecture & development · personal project",
    ),
    architecture: [
      "Isolated Brand Profiles",
      "Resource Gate",
      "Resumable Checkpoint Engine",
      "2D Render & Audio Mix",
      "Subtitles & FFmpeg QC",
    ],
    note: l(
      "Deux profils synthétiques (demo_science, demo_puzzles) vérifient la reprise après interruption hors ligne.",
      "Two synthetic profiles (demo_science, demo_puzzles) verify offline crash-resume behavior.",
    ),
    featured: false,
  },
];
