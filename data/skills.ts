import { l } from "@/lib/i18n";
export const skills = [
  {
    code: "BUILD",
    title: l("Le parcours utilisateur", "The user journey"),
    primary: ["React", "Next.js", "TypeScript"],
    secondary: ["Tailwind CSS", "Zustand"],
    description: l(
      "Des interfaces connectées à la logique métier.",
      "Interfaces connected to business logic.",
    ),
  },
  {
    code: "SERVE",
    title: l("La logique applicative", "Application logic"),
    primary: ["Node.js", "Express", "Hono"],
    secondary: ["REST APIs"],
    description: l(
      "Des contrats explicites entre les systèmes.",
      "Explicit contracts between systems.",
    ),
  },
  {
    code: "DATA",
    title: l("L’état du système", "System state"),
    primary: ["Prisma", "MySQL", "SQLite"],
    secondary: ["MongoDB", "Redis"],
    description: l(
      "Modéliser, conserver et faire évoluer les données.",
      "Model, persist and evolve data.",
    ),
  },
  {
    code: "SECURE",
    title: l("Les frontières de confiance", "Trust boundaries"),
    primary: ["RBAC", "JWT", "2FA"],
    secondary: ["OWASP", "ISO 27001 concepts", "Cryptography"],
    description: l(
      "Contrôler les accès et rendre les actions traçables.",
      "Control access and make actions traceable.",
    ),
  },
  {
    code: "AUTOMATE",
    title: l("Les tâches répétitives", "Repeatable work"),
    primary: ["Python", "FFmpeg", "Ollama"],
    secondary: ["Multi-Agent Systems", "Blender (bpy)", "AI workflows", "n8n"],
    description: l(
      "Orchestrer le traitement et garder la main.",
      "Orchestrate processing and retain control.",
    ),
  },
  {
    code: "SHIP",
    title: l("Le passage à l’usage", "From code to use"),
    primary: ["Docker", "Git", "GitHub"],
    secondary: ["Linux", "Vercel"],
    description: l(
      "Versionner, documenter et préparer le déploiement.",
      "Version, document and prepare deployment.",
    ),
  },
];
export const additionalSkills = [
  "Angular",
  "Symfony",
  "Flask",
  "JEE",
  ".NET",
  "SQL Server",
  "Oracle",
  "Wireshark",
  "Machine Learning",
  "Deep Learning",
  "Power BI",
  "Postman",
  "Jira",
  "UML",
  "Merise",
  "Agile / Scrum",
];
