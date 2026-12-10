import {
  ArrowDown,
  ShieldCheck,
  Fingerprint,
  BookOpen,
  ClipboardCheck,
  Database,
  ShoppingBag,
  ArrowUpRight,
  Cpu,
} from "lucide-react";
import { engineering } from "@/data/engineering";
import type { Project } from "@/data/projects";
import type { Locale } from "@/lib/i18n";
export function ProjectArchitecture({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const study = engineering[slug];
  return (
    <figure className={`architecture architecture-${slug}`}>
      <figcaption className="plate-label">
        <span>SYS / {slug.toUpperCase()}</span>
        <span>
          {locale === "fr" ? "VUE D’ARCHITECTURE" : "ARCHITECTURE VIEW"}
        </span>
      </figcaption>
      <ol className="architecture-layers">
        {study.layers.map((layer, i) => (
          <li key={layer.name}>
            <span className="layer-index">0{i + 1}</span>
            <div>
              <strong>{layer.name}</strong>
              <span>{layer.detail[locale]}</span>
            </div>
            {i < study.layers.length - 1 && (
              <ArrowDown size={16} className="layer-arrow" />
            )}
          </li>
        ))}
      </ol>
      <p className="diagram-note">
        {locale === "fr"
          ? "Représentation conceptuelle du code, pas un état de production."
          : "Conceptual representation of the code, not a production status."}
      </p>
    </figure>
  );
}
export function SecurityVisual({ locale }: { locale: Locale }) {
  return (
    <div className="security-visual">
      <div className="plate-label">
        <span>SMSI / TRUST BOUNDARIES</span>
        <ShieldCheck size={17} />
      </div>
      <ol className="security-boundaries">
        {[
          {
            Icon: Fingerprint,
            title: locale === "fr" ? "Vérifier l’accès" : "Verify access",
            detail: "JWT · 2FA · RBAC",
          },
          {
            Icon: BookOpen,
            title: locale === "fr" ? "Former et évaluer" : "Teach and assess",
            detail:
              locale === "fr"
                ? "Modules · quiz validés côté serveur"
                : "Modules · server-validated quizzes",
          },
          {
            Icon: ClipboardCheck,
            title: locale === "fr" ? "Tracer les actions" : "Record actions",
            detail:
              locale === "fr"
                ? "Journal d’audit · événements applicatifs"
                : "Audit log · application events",
          },
        ].map(({ Icon, title, detail }, i) => (
          <li key={title}>
            <span className="boundary-index">0{i + 1}</span>
            <Icon size={20} strokeWidth={1.4} />
            <div>
              <strong>{title}</strong>
              <span>{detail}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="diagram-note">
        {locale === "fr"
          ? "Contrôles présents dans le code · aucune certification revendiquée"
          : "Controls present in the code · no certification claimed"}
      </p>
    </div>
  );
}
export function CommerceVisual({ locale }: { locale: Locale }) {
  return (
    <div
      className="commerce-flow"
      aria-label={
        locale === "fr"
          ? "Catalogue, panier persistant, commande WhatsApp"
          : "Catalog, persistent cart, WhatsApp order"
      }
    >
      <span>
        <Database size={22} />
        <small>{locale === "fr" ? "Catalogue" : "Catalog"}</small>
      </span>
      <i />
      <span>
        <ShoppingBag size={22} />
        <small>Zustand</small>
      </span>
      <i />
      <span>
        <ArrowUpRight size={22} />
        <small>WhatsApp</small>
      </span>
    </div>
  );
}
export function SystemsVisual({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  return (
    <div className="security-visual systems-visual">
      <div className="plate-label">
        <span>{project.category} / PIPELINE</span>
        <Cpu size={17} />
      </div>
      <ol className="systems-stages">
        {project.architecture.map((stage, i) => (
          <li key={stage}>
            <span className="boundary-index">0{i + 1}</span>
            <strong>{stage}</strong>
          </li>
        ))}
      </ol>
      <p className="diagram-note">
        {locale === "fr"
          ? "Démo hors ligne et tests automatisés vérifiés · aucune clé requise"
          : "Verified offline demo and automated tests · no credentials required"}
      </p>
    </div>
  );
}
