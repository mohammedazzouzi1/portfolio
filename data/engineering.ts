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
};
