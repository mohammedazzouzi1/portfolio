import { l, type Localized } from "@/lib/i18n";
export interface EngineeringDecision {
  title: Localized;
  detail: Localized;
  path: string;
}
export interface EngineeringStudy {
  commit: string;
  constraints: Localized[];
  decisions: EngineeringDecision[];
  layers: { name: string; detail: Localized }[];
  testing: Localized;
}
export const engineering: Record<string, EngineeringStudy> = {
  nordvity: {
    commit: "4ccef5a",
    constraints: [
      l(
        "Un outil local pour une personne, avec un processus serveur et une base SQLite.",
        "A local tool for one person, with one server process and a SQLite database.",
      ),
      l(
        "FFmpeg doit être installé ; Ollama est optionnel. Les plateformes exigent leurs propres autorisations.",
        "FFmpeg must be installed; Ollama is optional. Platforms require their own permissions.",
      ),
    ],
    decisions: [
      {
        title: l("Une file dans la base", "A queue inside the database"),
        detail: l(
          "Le README explicite ce choix : la table jobs est la file. Une date runAt future conserve la planification après redémarrage, sans second système à synchroniser.",
          "The README documents this choice: the jobs table is the queue. A future runAt value preserves scheduling across restarts without a second system to synchronize.",
        ),
        path: "README.md",
      },
      {
        title: l(
          "SQLite, à l’échelle de l’usage",
          "SQLite, matched to the use case",
        ),
        detail: l(
          "Le périmètre mono-utilisateur est explicite. SQLite conserve les données dans un fichier et évite l’installation d’un serveur de base de données.",
          "The single-user scope is explicit. SQLite stores data in one file and avoids installing a database server.",
        ),
        path: "README.md",
      },
      {
        title: l("L’IA derrière l’API", "AI behind the API"),
        detail: l(
          "L’interface appelle Hono, qui appelle le fournisseur Ollama. La documentation isole ce fournisseur derrière AiProvider ; le navigateur ne contacte pas directement le modèle.",
          "The interface calls Hono, which calls the Ollama provider. Documentation isolates the provider behind AiProvider; the browser does not contact the model directly.",
        ),
        path: "docs/ai.md",
      },
      {
        title: l(
          "Rendre une interruption explicite",
          "Make an interruption explicit",
        ),
        detail: l(
          "Au redémarrage, les jobs ACTIVE sont marqués en échec et les états vidéo sont réinitialisés. Le code explique qu’un encodage FFmpeg partiellement écrit ne doit pas être repris à l’aveugle. Les jobs PENDING restent en file.",
          "At startup, ACTIVE jobs are marked failed and video states are reset. The code explains why a partially written FFmpeg encode must not be blindly resumed. PENDING jobs remain queued.",
        ),
        path: "src/server/startup-recovery.ts",
      },
    ],
    layers: [
      {
        name: "WEB CLIENT",
        detail: l("React / Vite · REST + SSE", "React / Vite · REST + SSE"),
      },
      {
        name: "HONO API",
        detail: l("Un processus Node.js", "One Node.js process"),
      },
      {
        name: "JOB ENGINE",
        detail: l(
          "Jobs persistés · planification",
          "Persisted jobs · scheduling",
        ),
      },
      {
        name: "WORKERS + DATA",
        detail: l(
          "FFmpeg · Ollama · Prisma / SQLite",
          "FFmpeg · Ollama · Prisma / SQLite",
        ),
      },
      {
        name: "PUBLISHING",
        detail: l(
          "TikTok · Instagram · Facebook",
          "TikTok · Instagram · Facebook",
        ),
      },
    ],
    testing: l(
      "Le dépôt contient des tests de pipeline, de publication, de planification et de reprise après interruption. Leur présence a été vérifiée ; cette étude ne prétend pas les avoir exécutés.",
      "The repository contains pipeline, publishing, scheduling and crash-recovery tests. Their presence was checked; this study does not claim to have executed them.",
    ),
  },
  "whatsapp-orders": {
    commit: "91275fc",
    constraints: [
      l(
        "Les messages peuvent être dupliqués et les stocks doivent rester cohérents pendant le cycle de commande.",
        "Messages may be duplicated and inventory must stay consistent throughout the order lifecycle.",
      ),
      l(
        "La connexion WhatsApp dépend de la configuration du fournisseur. La confirmation du client reste une étape explicite.",
        "WhatsApp connectivity depends on provider setup. Customer confirmation remains an explicit step.",
      ),
    ],
    decisions: [
      {
        title: l("Découpler la messagerie", "Decouple messaging"),
        detail: l(
          "WhatsAppProvider définit un contrat commun pour envoyer, vérifier et normaliser les messages. Son commentaire documente l’objectif : changer de fournisseur sans modifier la logique des commandes.",
          "WhatsAppProvider defines a shared contract for sending, verifying and normalizing messages. Its comment documents the goal: changing providers without modifying order logic.",
        ),
        path: "apps/api/src/modules/whatsapp/provider.interface.ts",
      },
      {
        title: l(
          "Lier commande et réservation",
          "Link orders and reservations",
        ),
        detail: l(
          "Les services utilisent les transactions Prisma pour modifier commandes et stocks. Le stock est réservé à la soumission, consommé à la confirmation et libéré à l’annulation.",
          "Services use Prisma transactions to update orders and stock. Stock is reserved on submission, consumed on confirmation, and released on cancellation.",
        ),
        path: "apps/api/src/modules/orders/orders.service.ts",
      },
      {
        title: l("Partager les règles de validation", "Share validation rules"),
        detail: l(
          "Un package partagé contient les schémas Zod et les types. La structure du dépôt rend ces contrats réutilisables entre API et interface.",
          "A shared package holds Zod schemas and types. The repository structure makes those contracts reusable across the API and interface.",
        ),
        path: "packages/shared/src/schemas.ts",
      },
    ],
    layers: [
      {
        name: "MESSAGING",
        detail: l("Twilio / Meta / Baileys", "Twilio / Meta / Baileys"),
      },
      {
        name: "API",
        detail: l(
          "Express · webhooks · validation",
          "Express · webhooks · validation",
        ),
      },
      {
        name: "ORDER SERVICES",
        detail: l(
          "Recherche · panier · confirmation",
          "Search · cart · confirmation",
        ),
      },
      {
        name: "DATA",
        detail: l(
          "Prisma / MySQL · stock transactionnel",
          "Prisma / MySQL · transactional inventory",
        ),
      },
      {
        name: "OPERATIONS",
        detail: l(
          "Dashboard React · JWT / RBAC",
          "React dashboard · JWT / RBAC",
        ),
      },
    ],
    testing: l(
      "Les tests présents dans le dépôt couvrent la logique métier. Les fournisseurs WhatsApp et les webhooks doivent aussi être validés dans leur environnement configuré.",
      "Repository tests cover business logic. WhatsApp providers and webhooks also need validation in their configured environment.",
    ),
  },
  "smsi-platform": {
    commit: "923b95a",
    constraints: [
      l(
        "Prototype de sensibilisation et de gestion des accès ; aucune certification ISO 27001 revendiquée.",
        "Awareness and access-management prototype; no ISO 27001 certification claimed.",
      ),
      l(
        "MySQL stocke les données. Redis est un cache optionnel dans la configuration Docker.",
        "MySQL stores data. Redis is an optional cache in the Docker configuration.",
      ),
    ],
    decisions: [
      {
        title: l(
          "Contrôler l’accès au niveau des routes",
          "Control access at route level",
        ),
        detail: l(
          "Le middleware requireAuth vérifie le jeton et transmet l’utilisateur à la route. requireRole ajoute une vérification du rôle pour les opérations concernées.",
          "The requireAuth middleware checks the token and passes the user to the route. requireRole adds a role check for relevant operations.",
        ),
        path: "lib/middleware/auth.ts",
      },
      {
        title: l(
          "Journaliser sans bloquer le parcours",
          "Log without blocking the workflow",
        ),
        detail: l(
          "Le helper d’audit enregistre action, ressource et contexte. Il capture les erreurs de journalisation sans les propager : un compromis visible dans le code, pas une garantie d’audit exhaustif.",
          "The audit helper records the action, resource and context. It catches logging errors without propagating them: a visible code tradeoff, not a guarantee of exhaustive auditing.",
        ),
        path: "lib/audit.ts",
      },
      {
        title: l(
          "Calculer les résultats côté serveur",
          "Calculate results on the server",
        ),
        detail: l(
          "La route de soumission valide les réponses avec Zod, charge les questions et calcule les points côté serveur.",
          "The submission route validates answers with Zod, loads quiz questions and calculates points on the server.",
        ),
        path: "app/api/quiz/submit/route.ts",
      },
    ],
    layers: [
      {
        name: "ACCESS",
        detail: l("JWT · rôles · routes 2FA", "JWT · roles · 2FA routes"),
      },
      {
        name: "AWARENESS",
        detail: l("Modules pédagogiques", "Learning modules"),
      },
      {
        name: "ASSESSMENT",
        detail: l(
          "Quiz · résultats côté serveur",
          "Quizzes · server-side results",
        ),
      },
      {
        name: "TRACEABILITY",
        detail: l(
          "Journal d’audit · administration",
          "Audit log · administration",
        ),
      },
      {
        name: "PERSISTENCE",
        detail: l(
          "MySQL · cache Redis optionnel",
          "MySQL · optional Redis cache",
        ),
      },
    ],
    testing: l(
      "L’étude confirme les routes et contrôles présents dans le code. Elle ne constitue ni un audit de sécurité exhaustif, ni une preuve de conformité.",
      "This study confirms routes and controls present in the code. It is neither an exhaustive security audit nor proof of compliance.",
    ),
  },
  shopmad: {
    commit: "139aef8",
    constraints: [
      l(
        "Le parcours se termine dans WhatsApp ; il n’intègre pas de paiement en ligne.",
        "The journey ends in WhatsApp; it does not include online payment.",
      ),
      l(
        "Le panier est conservé dans le navigateur, pas synchronisé entre plusieurs appareils.",
        "The cart is stored in the browser, not synchronized across devices.",
      ),
    ],
    decisions: [
      {
        title: l(
          "Un panier qui survit à la visite",
          "A cart that survives the visit",
        ),
        detail: l(
          "Le store Zustand utilise persist et la clé cart-storage. Ajout, suppression et quantités partagent le même store ; les totaux sont calculés à partir des articles.",
          "The Zustand store uses persist with the cart-storage key. Adding, removing and updating quantities share the same store; totals are calculated from items.",
        ),
        path: "store/cartStore.ts",
      },
      {
        title: l(
          "Transmettre une commande structurée",
          "Hand off a structured order",
        ),
        detail: l(
          "Le composant WhatsApp vérifie les champs client, construit le récapitulatif puis encode le message dans un lien WhatsApp. Le service de messagerie prend ensuite le relais.",
          "The WhatsApp component checks customer fields, builds the summary and encodes it into a WhatsApp link. The messaging service then takes over.",
        ),
        path: "components/WhatsAppButton.tsx",
      },
    ],
    layers: [
      {
        name: "CATALOG",
        detail: l("Next.js · fiches produits", "Next.js · product pages"),
      },
      {
        name: "CART",
        detail: l("Zustand · localStorage", "Zustand · localStorage"),
      },
      {
        name: "PRODUCT DATA",
        detail: l(
          "API CRUD · MongoDB / Mongoose",
          "CRUD API · MongoDB / Mongoose",
        ),
      },
      {
        name: "HANDOFF",
        detail: l(
          "Récapitulatif · lien WhatsApp",
          "Order summary · WhatsApp link",
        ),
      },
    ],
    testing: l(
      "Catalogue, store de panier et transmission WhatsApp ont été inspectés dans le code. Aucun résultat de paiement ni test de vente en production n’est revendiqué.",
      "Catalog, cart store and WhatsApp handoff were inspected in the code. No payment outcome or production sales test is claimed.",
    ),
  },
  "multi-agent-orchestration-framework": {
    commit: "112bd85",
    constraints: [
      l(
        "Cœur 100 % bibliothèque standard Python 3.12, sans serveur central ni dépendance tierce obligatoire.",
        "100% Python 3.12 standard library core, with no central daemon or required third-party packages.",
      ),
      l(
        "Les actions à risque (publication, identifiants, chemins sensibles) restent bloquées par une porte d’approbation humaine.",
        "High-risk actions (publishing, credentials, sensitive paths) remain blocked behind an owner-approval gate.",
      ),
    ],
    decisions: [
      {
        title: l(
          "Baux exclusifs atomiques et transfert verrouillé",
          "Atomic exclusive leases and locked transfer",
        ),
        detail: l(
          "Les baux utilisent un verrou OS exclusif et détectent tout chevauchement de fichiers entre agents avant réassignation.",
          "Leases rely on OS-level exclusive locking and detect file-set overlaps across agents before reassignment.",
        ),
        path: "orchestrator/leases.py",
      },
      {
        title: l(
          "Routage par capacités et barrière d’approbation",
          "Capability routing and owner-approval gate",
        ),
        detail: l(
          "Le routeur analyse les clauses d’acceptation, interdit les chemins sensibles et isole les tâches d’écriture dans des Git worktrees dédiés.",
          "The router inspects acceptance clauses, blocks sensitive paths, and isolates write tasks into dedicated Git worktrees.",
        ),
        path: "orchestrator/router.py",
      },
      {
        title: l(
          "Nettoyage d’environnement et statut ambigu sur timeout",
          "Environment scrubbing and unknown-outcome timeouts",
        ),
        detail: l(
          "Le pont filtre les variables d’environnement secrètes avant exécution et marque un dépassement de délai comme timeout plutôt que d’autoriser une réexécution aveugle.",
          "The bridge scrubs secret environment variables before dispatch and marks timeouts as ambiguous outcomes instead of blindly retrying.",
        ),
        path: "orchestrator/ag_bridge.py",
      },
    ],
    layers: [
      {
        name: "COORDINATOR",
        detail: l("Registre · file · journal JSONL", "Registry · queue · JSONL journal"),
      },
      {
        name: "POLICY & ROUTER",
        detail: l("Capacités · approbation humaine", "Capabilities · owner approval"),
      },
      {
        name: "LEASES & QUOTA",
        detail: l("Baux O_EXCL · suivi quotas", "O_EXCL leases · quota state"),
      },
      {
        name: "EXECUTION",
        detail: l("Git worktrees · pont IDE / Codex", "Git worktrees · IDE / Codex bridge"),
      },
      {
        name: "HARDENING",
        detail: l("Rédaction logs · ACL Windows", "Log redaction · Windows ACLs"),
      },
    ],
    testing: l(
      "64 tests unitaires unittest et une simulation hors ligne de bascule sur quota validés localement et sur GitHub Actions CI.",
      "64 unittest unit tests and an offline quota-failover simulation verified locally and on GitHub Actions CI.",
    ),
  },
  "cinematic-storytelling-engine": {
    commit: "c7e4f8f",
    constraints: [
      l(
        "Conçu pour une exécution locale reproductible avec adaptateurs mock par défaut et Ollama optionnel.",
        "Designed for reproducible local execution with mock adapters by default and optional local Ollama.",
      ),
      l(
        "Toute publication externe reste désactivée jusqu’à validation humaine explicite.",
        "External publishing remains disabled until explicit human approval.",
      ),
    ],
    decisions: [
      {
        title: l(
          "File SQLite récupérable après crash",
          "Crash-recoverable SQLite task queue",
        ),
        detail: l(
          "Les tâches persistantes gèrent priorités, verrous et récupération des exécutions expirées au redémarrage.",
          "Persistent jobs handle priorities, leasing, and stale-task recovery across restarts.",
        ),
        path: "story_engine/core/task_queue.py",
      },
      {
        title: l(
          "Calibration de l’évaluateur de scénarios",
          "Screenplay judge calibration",
        ),
        detail: l(
          "Des jeux de référence calibrés mesurent la cohérence du juge automatisé avant validation humaine.",
          "Calibrated reference sets measure automated judge agreement before human sign-off.",
        ),
        path: "story_engine/story/judge_calibration.py",
      },
      {
        title: l(
          "Checkpoints de rendu et mise en quarantaine",
          "Render checkpoints and frame quarantine",
        ),
        detail: l(
          "Chaque segment rendu est vérifié et isolé en quarantaine s’il est incomplet, évitant de corrompre le manifeste final.",
          "Rendered frame batches are verified and quarantined when incomplete, preventing corrupted final manifests.",
        ),
        path: "story_engine/quality/render_checkpoint.py",
      },
    ],
    layers: [
      {
        name: "INTAKE & RIGHTS",
        detail: l("Briefs · registre de droits", "Briefs · rights registry"),
      },
      {
        name: "QUEUE & RESOURCES",
        detail: l("SQLite · garde ressources", "SQLite · resource gate"),
      },
      {
        name: "STORY & LLM",
        detail: l("Ollama / Mock · réécriture", "Ollama / Mock · drafting"),
      },
      {
        name: "QA & HUMAN GATE",
        detail: l("Juge calibré · approbation", "Calibrated judge · approval"),
      },
      {
        name: "PRODUCTION",
        detail: l("Audio · sous-titres · checkpoints", "Audio · captions · checkpoints"),
      },
    ],
    testing: l(
      "101 tests unitaires unittest et démonstration hors ligne validés localement et sur GitHub Actions CI.",
      "101 unittest unit tests and offline demo verified locally and on GitHub Actions CI.",
    ),
  },
  "procedural-3d-visualization-engine": {
    commit: "7f1468b",
    constraints: [
      l(
        "Le rendu 3D complet nécessite Blender (bpy) en local ; les tests, le mixage et le mode aperçu fonctionnent sans Blender.",
        "Full 3D rendering requires local Blender (bpy); tests, audio mixing, and preview mode run without Blender.",
      ),
      l(
        "Toutes les animations sont dérivées des horodatages mesurés de la narration.",
        "All animation cues are derived from measured narration timestamps.",
      ),
    ],
    decisions: [
      {
        title: l(
          "Boîte à outils Blender (bpy) partagée",
          "Shared Blender (bpy) toolkit",
        ),
        detail: l(
          "Centralise matériaux, opérations booléennes compatibles Blender 4.x/5.x, caméras et repères mécaniques.",
          "Centralizes materials, Blender 4.x/5.x-compatible boolean solvers, cameras, and mechanical rigs.",
        ),
        path: "viz_engine/blender/toolkit.py",
      },
      {
        title: l(
          "Assemblage FFmpeg validé et sécurisé",
          "Validated FFmpeg assembly",
        ),
        detail: l(
          "Valide strictement les paramètres visuels/lavfi avant invocation de FFmpeg et synchronise piste audio et sous-titres ASS.",
          "Strictly validates visual/lavfi inputs before invoking FFmpeg and synchronizes audio with ASS subtitles.",
        ),
        path: "viz_engine/assemble.py",
      },
      {
        title: l(
          "Contrôle qualité audiovisuel en 12 points",
          "12-check audiovisual QC",
        ),
        detail: l(
          "Vérifie flux, résolution, cadence, durée, images noires/gelées, silences, loudness EBU R128, true peak et couverture des sous-titres.",
          "Checks streams, resolution, FPS, duration, black/frozen frames, silence, EBU R128 loudness, true peak, and subtitle coverage.",
        ),
        path: "viz_engine/pipeline/qc.py",
      },
    ],
    layers: [
      {
        name: "EPISODE SPEC",
        detail: l("Scripts · paramètres scène", "Scripts · scene specs"),
      },
      {
        name: "TIMING & TTS",
        detail: l("Narration · alignement mots", "Narration · word timing"),
      },
      {
        name: "BLENDER (BPY)",
        detail: l("3 scènes mécaniques procédurales", "3 procedural mechanical scenes"),
      },
      {
        name: "AUDIO & SUBS",
        detail: l("SFX · mixage · sous-titres ASS", "SFX · mixing · ASS captions"),
      },
      {
        name: "FFMPEG QC",
        detail: l("12 contrôles automatisés", "12 automated checks"),
      },
    ],
    testing: l(
      "39 tests unitaires unittest et démonstration d’assemblage hors ligne validés localement et sur GitHub Actions CI.",
      "39 unittest unit tests and offline assembly demo verified locally and on GitHub Actions CI.",
    ),
  },
  "ai-media-automation-pipeline": {
    commit: "d559530",
    constraints: [
      l(
        "Exécution autonome bornée par des fenêtres horaires locales et un verrou exclusif.",
        "Unattended execution bounded by local operating windows and an exclusive lock.",
      ),
      l(
        "La publication automatique reste désactivée par défaut (auto_upload_private: false).",
        "Automatic uploading stays disabled by default (auto_upload_private: false).",
      ),
    ],
    decisions: [
      {
        title: l(
          "Invalidation sur dérive SHA-256",
          "SHA-256 artifact drift invalidation",
        ),
        detail: l(
          "L’ordonnanceur compare les empreintes des artefacts amont et invalide automatiquement les étapes prêtes si un fichier a changé.",
          "The scheduler verifies upstream artifact hashes and automatically invalidates ready stages if inputs drifted.",
        ),
        path: "media_pipeline/scheduler.py",
      },
      {
        title: l(
          "Planification UCB1 et garde QA strict",
          "UCB1 slot planning and strict QA gate",
        ),
        detail: l(
          "Le planificateur sélectionne les créneaux via rotation/UCB1 et refuse tout envoi sans rapport QA JSON valide et conforme.",
          "The planner picks slots with rotation/UCB1 and blocks dispatch unless a valid passing QA JSON report exists.",
        ),
        path: "media_pipeline/publishing/planner.py",
      },
      {
        title: l(
          "Mixage procédural asservi au RMS vocal",
          "Voice-gated procedural audio mixing",
        ),
        detail: l(
          "Synthétise des nappes musicales déterministes en NumPy et atténue dynamiquement le fond derrière la narration.",
          "Synthesizes deterministic NumPy music stems and dynamically ducks background levels behind narration.",
        ),
        path: "media_pipeline/audio/mix.py",
      },
    ],
    layers: [
      {
        name: "WINDOWS & LOCK",
        detail: l("Fenêtres locales · verrou exclusif", "Local windows · exclusive lock"),
      },
      {
        name: "SCHEDULER",
        detail: l("SQLite · 6 étapes · SHA-256", "SQLite · 6 stages · SHA-256"),
      },
      {
        name: "AUDIO & RENDER",
        detail: l("Synthèse NumPy · FFmpeg", "NumPy synthesis · FFmpeg"),
      },
      {
        name: "MULTI-LAYER QA",
        detail: l("Texte · variété · voix · vidéo", "Text · variety · voice · video"),
      },
      {
        name: "SLOT PLANNER",
        detail: l("UCB1 · adaptateur Mock opt-in", "UCB1 · opt-in Mock adapter"),
      },
    ],
    testing: l(
      "45 tests unitaires unittest et démonstration complète hors ligne validés localement et sur GitHub Actions CI.",
      "45 unittest unit tests and full offline demo verified locally and on GitHub Actions CI.",
    ),
  },
  "cross-platform-publishing-engine": {
    commit: "417fa12",
    constraints: [
      l(
        "Cœur de file et d’authentification sans dépendance tierce, dry-run par défaut.",
        "Stdlib-only queue and authentication core, defaulting to dry-run mode.",
      ),
      l(
        "Toute mutation distante incertaine bascule en revue manuelle plutôt que de réessayer à l’aveugle.",
        "Any ambiguous remote mutation moves to manual review rather than blindly retrying.",
      ),
    ],
    decisions: [
      {
        title: l(
          "Registre idempotent avec détection de conflits",
          "Idempotent ledger with conflict detection",
        ),
        detail: l(
          "La file verrouillée déduplique par identifiant et empreinte SHA-256 du média et rejette les ré-envois aux paramètres contradictoires.",
          "The locked queue deduplicates by item ID and media SHA-256 and rejects re-enqueues with conflicting parameters.",
        ),
        path: "publishing_engine/core/queue.py",
      },
      {
        title: l(
          "OAuth2 loopback et vérification d’expiration",
          "Loopback OAuth2 and expiry verification",
        ),
        detail: l(
          "Compare l’état OAuth en temps constant (hmac.compare_digest) et rejette les jetons expirés avant persistance.",
          "Compares OAuth state in constant time (hmac.compare_digest) and rejects expired tokens before persisting.",
        ),
        path: "publishing_engine/platforms/auth.py",
      },
      {
        title: l(
          "Double garde de confidentialité Instagram",
          "Explicit Instagram public-visibility gate",
        ),
        detail: l(
          "L’adaptateur Instagram exige allow_public=True et laisse share_to_feed désactivé par défaut afin d’éviter toute diffusion accidentelle.",
          "The Instagram adapter requires allow_public=True and keeps share_to_feed disabled by default to prevent accidental publication.",
        ),
        path: "publishing_engine/platforms/instagram.py",
      },
    ],
    layers: [
      {
        name: "RENDER & QC",
        detail: l("Timeline FFmpeg · ASS · EBU R128", "FFmpeg timeline · ASS · EBU R128"),
      },
      {
        name: "LEDGER QUEUE",
        detail: l("JSON atomique · déduplication SHA-256", "Atomic JSON · SHA-256 dedup"),
      },
      {
        name: "DST SCHEDULER",
        detail: l("Fuseaux IANA · protection DST", "IANA timezones · DST safety"),
      },
      {
        name: "OAUTH2 STORE",
        detail: l("Callback loopback · jetons validés", "Loopback callback · validated tokens"),
      },
      {
        name: "ADAPTERS",
        detail: l("Instagram · YouTube · Mock", "Instagram · YouTube · Mock"),
      },
    ],
    testing: l(
      "37 tests unitaires unittest et démonstration hors ligne validés localement et sur GitHub Actions CI.",
      "37 unittest unit tests and offline demo verified locally and on GitHub Actions CI.",
    ),
  },
  "intelligent-educational-media-engine": {
    commit: "741d791",
    constraints: [
      l(
        "Bloque la génération lorsque des affirmations sensibles dépassent la politique de vérification configurée.",
        "Halts generation when sensitive claims exceed the configured verification policy.",
      ),
      l(
        "Pipeline complet exécutable hors ligne sans service externe.",
        "Complete pipeline runs offline without external services.",
      ),
    ],
    decisions: [
      {
        title: l(
          "Porte de vérification éditoriale par politique",
          "Policy-driven content-verification gate",
        ),
        detail: l(
          "Évalue chaque script selon des règles déclaratives (seuils par catégorie et tags) avant le rendu.",
          "Evaluates every script against declarative policy rules (category thresholds and tags) before rendering.",
        ),
        path: "edu_media_engine/verification/gate.py",
      },
      {
        title: l(
          "Alignement forcé CTC et sous-titres au mot près",
          "CTC forced alignment and word-level captions",
        ),
        detail: l(
          "Aligne les mots connus et hors-vocabulaire sur la trame acoustique pour produire des repères précis sans écrasement à t=0.",
          "Aligns known and out-of-vocabulary words to acoustic frames to emit accurate cues without t=0 collapse.",
        ),
        path: "edu_media_engine/alignment/forced_align.py",
      },
      {
        title: l(
          "Assemblage final durci contre les liens symboliques",
          "Symlink-hardened final assembly",
        ),
        detail: l(
          "Valide les paramètres de cadence, refuse les symlinks/jonctions et vérifie l’assemblage vidéo/audio final.",
          "Validates frame-rate parameters, refuses symlinks/junctions, and verifies final audiovisual assembly.",
        ),
        path: "edu_media_engine/rendering/render_final.py",
      },
    ],
    layers: [
      {
        name: "PLANNING",
        detail: l("Scènes · direction de mouvement", "Scenes · motion direction"),
      },
      {
        name: "VERIFICATION",
        detail: l("Politique éditoriale · blocage", "Editorial policy · blocking gate"),
      },
      {
        name: "ALIGNMENT",
        detail: l("CTC · sous-titres ASS / SRT", "CTC · ASS / SRT subtitles"),
      },
      {
        name: "ANIMATION",
        detail: l("Pillow · tableaux · normalisation arabe", "Pillow · tables · Arabic norm"),
      },
      {
        name: "RENDER & QA",
        detail: l("File FFmpeg · contrôle final", "FFmpeg queue · final QA"),
      },
    ],
    testing: l(
      "35 tests unitaires unittest et démo pédagogique hors ligne validés localement et sur GitHub Actions CI.",
      "35 unittest unit tests and offline educational demo verified locally and on GitHub Actions CI.",
    ),
  },
  "autonomous-media-production-framework": {
    commit: "25cb7d3",
    constraints: [
      l(
        "Un seul moteur dessert plusieurs profils totalement isolés (configurations, files, médias et checkpoints).",
        "A single engine serves multiple fully isolated profiles (configs, queues, assets, and checkpoints).",
      ),
      l(
        "Dégradation gracieuse en mode PCM hors ligne lorsque FFmpeg n’est pas installé.",
        "Graceful degradation to offline PCM mode when FFmpeg is absent.",
      ),
    ],
    decisions: [
      {
        title: l(
          "Isolation stricte des profils et validation d’identifiants",
          "Strict profile isolation and ID validation",
        ),
        detail: l(
          "Chaque profil est validé par schéma, protégé contre la traversée de chemins et les liens symboliques/jonctions.",
          "Each profile is schema-validated and guarded against path traversal and symlinks/junctions.",
        ),
        path: "media_framework/brands.py",
      },
      {
        title: l(
          "Checkpoints atomiques par étape et mode",
          "Atomic per-stage and per-mode checkpoints",
        ),
        detail: l(
          "Les checkpoints écrivent avec fsync + os.replace sous verrou OS et invalident les étapes aval lors d’une réexécution.",
          "Checkpoints write with fsync + os.replace under OS locks and reset downstream stages on reruns.",
        ),
        path: "media_framework/checkpoint.py",
      },
      {
        title: l(
          "Garde ressources système avant étapes lourdes",
          "Host resource gate before heavy stages",
        ),
        detail: l(
          "Contrôle fenêtres horaires, processus FFmpeg actifs, RAM, disque et GPU optionnel sous verrou relatif au workspace.",
          "Checks operating windows, active FFmpeg processes, RAM, disk, and optional GPU under a workspace-relative lock.",
        ),
        path: "media_framework/resources.py",
      },
    ],
    layers: [
      {
        name: "BRAND PROFILES",
        detail: l("Schéma · isolation · échafaudage", "Schema · isolation · scaffold"),
      },
      {
        name: "RESOURCE GATE",
        detail: l("Fenêtres · RAM/disque/GPU · verrou", "Windows · RAM/disk/GPU · lock"),
      },
      {
        name: "CHECKPOINTS",
        detail: l("Reprise atomique par étape/mode", "Atomic per-stage/mode resume"),
      },
      {
        name: "2D & AUDIO",
        detail: l("Pillow · SFX · mixage EBU R128", "Pillow · SFX · EBU R128 mix"),
      },
      {
        name: "SUBS & QC",
        detail: l("ASS · couverture mots · FFmpeg QC", "ASS · word coverage · FFmpeg QC"),
      },
    ],
    testing: l(
      "61 tests unitaires unittest et démo de reprise après interruption validés localement et sur GitHub Actions CI.",
      "61 unittest unit tests and crash-resume demo verified locally and on GitHub Actions CI.",
    ),
  },
};
