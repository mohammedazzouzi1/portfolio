import { l } from "@/lib/i18n";
export const experience = [
  {
    company: "Leadrogen",
    project: "Nordvity",
    context: l(
      "Automatiser le parcours de la vidéo courte, du fichier à la publication.",
      "Automating the short-form video workflow, from file to publishing.",
    ),
    focus: l(
      "Traitement vidéo · IA locale · Jobs · Publication",
      "Video processing · Local AI · Jobs · Publishing",
    ),
    period: l("Juil. 2026 — Présent", "Jul. 2026 — Present"),
    location: l("À distance", "Remote"),
    role: l(
      "Stage · Full Stack & Automatisation",
      "Internship · Full Stack & Automation",
    ),
    description: l(
      "Développement de Nordvity : frontend, API REST, base de données et pipeline vidéo. Intégration de FFmpeg, génération locale de légendes avec Ollama et workflow de publication multi-plateformes.",
      "Building Nordvity: frontend, REST API, database, and video pipeline. FFmpeg integration, local caption generation with Ollama, and a multi-platform publishing workflow.",
    ),
    stack: ["React", "TypeScript", "Hono", "Prisma", "FFmpeg", "Ollama"],
  },
  {
    company: "CEAC",
    project: "WhatsApp Orders",
    context: l(
      "Relier les commandes WhatsApp au stock et aux opérations de service client.",
      "Connecting WhatsApp orders to inventory and customer-service operations.",
    ),
    focus: l(
      "Cycle de commande · Stock · Intégrations · Accès",
      "Order lifecycle · Inventory · Integrations · Access",
    ),
    period: l("Juil. — Sept. 2025", "Jul. — Sep. 2025"),
    location: l("Fès, Maroc", "Fez, Morocco"),
    role: l(
      "Stage · Full Stack & Automatisation",
      "Internship · Full Stack & Automation",
    ),
    description: l(
      "Développement d’une plateforme de commandes et de service client via WhatsApp : recherche produit, stock, panier et cycle de commande. Dashboard de gestion des produits, clients et conversations.",
      "Developing a WhatsApp ordering and customer-service platform: product search, stock, cart, and order lifecycle. Dashboard for products, customers, and conversations.",
    ),
    stack: ["React", "Express", "Prisma", "MySQL", "Docker", "JWT"],
  },
  {
    company: "Ministère de l’Éducation Nationale",
    project: "DSI",
    context: l(
      "Comprendre les risques du système d’information et sécuriser les accès.",
      "Understanding information-system risk and securing access.",
    ),
    focus: l(
      "Audit SI · Risques · RBAC · 2FA · Chiffrement",
      "IS audit · Risk · RBAC · 2FA · Cryptography",
    ),
    period: l("Juil. — Sept. 2024", "Jul. — Sep. 2024"),
    location: l("DSI · Rabat, Maroc", "DSI · Rabat, Morocco"),
    role: l("Stage · Cybersécurité", "Internship · Cybersecurity"),
    description: l(
      "Audit SI, cartographie des actifs, analyse et traitement des risques autour des concepts ISO 27001/27002 et de la loi 09-08. Application web avec 2FA, RBAC, chiffrement AES et journalisation ; cloisonnement réseau.",
      "Information-system audit, asset mapping, risk analysis and treatment using ISO 27001/27002 concepts and Law 09-08 considerations. Web application with 2FA, RBAC, AES encryption, and logging; network segmentation.",
    ),
    stack: ["React", "Tailwind CSS", "SQL Server", "Git"],
  },
];
