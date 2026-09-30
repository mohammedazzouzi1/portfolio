"use client";
import { useState } from "react";
import {
  ArrowRight,
  Upload,
  ScanLine,
  Eye,
  Cpu,
  Check,
  Send,
  MessageSquare,
  Search,
  ShoppingBag,
  Database,
} from "lucide-react";
import { l, type Locale } from "@/lib/i18n";
const video = [
  {
    name: "Upload",
    Icon: Upload,
    tag: "MEDIA INPUT",
    detail: l(
      "Les fichiers vidéo entrent dans le stockage local. Le pipeline prépare leur traitement.",
      "Video files enter local storage. The pipeline prepares them for processing.",
    ),
  },
  {
    name: "Process",
    Icon: ScanLine,
    tag: "FFMPEG",
    detail: l(
      "FFmpeg normalise le format 9:16 et applique le template vidéo.",
      "FFmpeg normalizes the 9:16 format and applies the video template.",
    ),
  },
  {
    name: "Review",
    Icon: Eye,
    tag: "HUMAN REVIEW",
    detail: l(
      "Le rendu est présenté à l’utilisateur pour vérification avant publication.",
      "The output is presented to the user for review before publication.",
    ),
  },
  {
    name: "Caption",
    Icon: Cpu,
    tag: "OLLAMA",
    detail: l(
      "Ollama génère une proposition de légende localement. Le texte reste modifiable.",
      "Ollama generates a caption suggestion locally. The text remains editable.",
    ),
  },
  {
    name: "Approve",
    Icon: Check,
    tag: "APPROVAL",
    detail: l(
      "L’approbation rend la vidéo éligible à la publication ou à la planification.",
      "Approval makes the video eligible for publishing or scheduling.",
    ),
  },
  {
    name: "Publish",
    Icon: Send,
    tag: "PLATFORM APIs",
    detail: l(
      "Les adaptateurs gèrent TikTok, Instagram et Facebook, avec un état suivi par plateforme.",
      "Adapters handle TikTok, Instagram and Facebook, tracking status per platform.",
    ),
  },
];
const orders = [
  {
    name: "Message",
    Icon: MessageSquare,
    tag: "PROVIDER ADAPTER",
    detail: l(
      "Le fournisseur normalise le message entrant. Le chatbot identifie l’intention.",
      "The provider normalizes the incoming message. The chatbot identifies intent.",
    ),
  },
  {
    name: "Search",
    Icon: Search,
    tag: "PRODUCT CATALOG",
    detail: l(
      "La recherche relie la demande aux produits du catalogue et à leur stock disponible.",
      "Search connects the request to catalog products and available inventory.",
    ),
  },
  {
    name: "Cart",
    Icon: ShoppingBag,
    tag: "DRAFT ORDER",
    detail: l(
      "Le client constitue son panier. La soumission réserve le stock dans une transaction.",
      "The customer builds a cart. Submission reserves stock inside a transaction.",
    ),
  },
  {
    name: "Confirm",
    Icon: Check,
    tag: "ORDER CONFIRMATION",
    detail: l(
      "La confirmation consomme le stock réservé. L’annulation libère la réservation.",
      "Confirmation consumes reserved stock. Cancellation releases the reservation.",
    ),
  },
  {
    name: "Inventory",
    Icon: Database,
    tag: "MYSQL / PRISMA",
    detail: l(
      "Commandes et stock sont gérés par l’API et consultables dans le dashboard React.",
      "Orders and inventory are managed by the API and available in the React dashboard.",
    ),
  },
];
export function ProjectPipeline({
  kind = "video",
  locale,
}: {
  kind?: "video" | "orders";
  locale: Locale;
}) {
  const [active, setActive] = useState(0);
  const steps = kind === "video" ? video : orders;
  const current = steps[active];
  const id = `pipeline-${kind}`;
  return (
    <div className={`pipeline pipeline-${kind}`}>
      <div className="plate-label">
        <span>
          <span className="tiny-dot" />
          {kind === "video"
            ? "NORDVITY / CONTENT PIPELINE"
            : "WHATSAPP / ORDER LIFECYCLE"}
        </span>
        <span>
          {locale === "fr" ? "SCHÉMA INTERACTIF" : "INTERACTIVE DIAGRAM"}
        </span>
      </div>
      <div
        className="pipeline-track"
        role="group"
        aria-label={locale === "fr" ? "Étapes du workflow" : "Workflow steps"}
      >
        {steps.map(({ name, Icon }, i) => (
          <button
            key={name}
            className={active === i ? "pipeline-step active" : "pipeline-step"}
            aria-label={`0${i + 1} ${name}`}
            aria-pressed={active === i}
            aria-controls={id}
            onClick={() => setActive(i)}
          >
            <span className="step-number">0{i + 1}</span>
            <span className="step-icon">
              <Icon size={25} strokeWidth={1.3} />
            </span>
            <span>{name}</span>
            <ArrowRight className="step-arrow" size={15} />
          </button>
        ))}
      </div>
      <div className="pipeline-readout" id={id}>
        <div>
          <span className="eyebrow">
            0{active + 1} / {current.tag}
          </span>
          <strong className="pipeline-stage-name">{current.name}</strong>
        </div>
        <p>{current.detail[locale]}</p>
        <span className="step-counter">
          {String(active + 1).padStart(2, "0")}
          <span> / {String(steps.length).padStart(2, "0")}</span>
        </span>
      </div>
    </div>
  );
}
