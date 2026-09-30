"use client";
import { useState } from "react";
import { Braces, ShieldCheck, Workflow, Cpu, ArrowUpRight } from "lucide-react";
import { l, type Locale } from "@/lib/i18n";
const domains = [
  {
    id: "build",
    name: "FULL STACK",
    Icon: Braces,
    detail: l(
      "Interfaces, API et données : concevoir le parcours complet.",
      "Interfaces, APIs and data: designing the complete workflow.",
    ),
    stack: "React / TypeScript / Node.js",
  },
  {
    id: "secure",
    name: "SECURITY",
    Icon: ShieldCheck,
    detail: l(
      "Authentification, rôles et auditabilité au cœur des applications.",
      "Authentication, roles and auditability inside applications.",
    ),
    stack: "RBAC / 2FA / Audit",
  },
  {
    id: "automate",
    name: "AUTOMATION",
    Icon: Workflow,
    detail: l(
      "Relier les étapes métier et orchestrer le traitement vidéo.",
      "Connecting business steps and orchestrating video processing.",
    ),
    stack: "FFmpeg / REST / Jobs",
  },
  {
    id: "ai",
    name: "AI",
    Icon: Cpu,
    detail: l(
      "Intégrer la génération locale de légendes dans un workflow contrôlé.",
      "Integrating local caption generation into a controlled workflow.",
    ),
    stack: "Ollama / Local inference",
  },
];
export function EngineeringMap({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const d = domains[active];
  return (
    <div className="system-map">
      <div className="map-caption">
        <span>MA / SYSTEM MAP</span>
        <span className="map-coordinate">4 DOMAINS · 1 APPROACH</span>
      </div>
      <div className="map-plane">
        <svg
          className="map-lines"
          viewBox="0 0 560 370"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            className="map-line-base"
            d="M280 185H110V90M280 185H450V90M280 185H110V285M280 185H450V285"
          />
          <path
            key={active}
            className="map-line-active"
            d={
              [
                "M280 185H110V90",
                "M280 185H450V90",
                "M280 185H110V285",
                "M280 185H450V285",
              ][active]
            }
          />
        </svg>
        <div className="map-center" aria-hidden="true">
          <span>
            ma<span>.</span>
          </span>
          <small>SYSTEMS THINKING</small>
        </div>
        {domains.map(({ id, name, Icon }, i) => (
          <button
            key={id}
            className={`map-node node-${id}`}
            aria-pressed={active === i}
            aria-controls="domain-description"
            onClick={() => setActive(i)}
          >
            <span className="node-index">0{i + 1}</span>
            <Icon size={22} strokeWidth={1.4} />
            <span>{name}</span>
            <span className="node-indicator" />
          </button>
        ))}
      </div>
      <div className="map-readout" id="domain-description">
        <span className="readout-index">
          0{active + 1}
          <ArrowUpRight size={15} />
        </span>
        <div>
          <strong>{d.stack}</strong>
          <p>{d.detail[locale]}</p>
        </div>
      </div>
      <div className="map-footnote">
        {locale === "fr"
          ? "CARTE DE COMPÉTENCES · SÉLECTIONNEZ UN DOMAINE"
          : "SKILL MAP · SELECT A DOMAIN"}
      </div>
    </div>
  );
}
