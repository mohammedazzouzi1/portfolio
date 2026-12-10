import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { projectPath, type Locale } from "@/lib/i18n";
import { Github } from "../brand-icons";
import { SectionHeading } from "../ui/section-heading";
import { ProjectPipeline } from "./project-pipeline";
import { CommerceVisual, SecurityVisual } from "../architecture";
function ProjectLinks({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  return (
    <div className="project-actions">
      <Link className="button primary" href={projectPath(locale, project.slug)}>
        {locale === "fr" ? "Explorer l’étude de cas" : "Explore case study"}
        <ArrowUpRight size={17} />
      </Link>
      <a
        className="text-link"
        href={`https://github.com/mohammedazzouzi1/${project.github}`}
        target="_blank"
        rel="noreferrer"
      >
        <Github size={16} />
        {locale === "fr" ? "Voir le code" : "View source"}
      </a>
    </div>
  );
}
export function SelectedWork({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  const [n, w, s, shop, ...aiSystems] = projects;
  return (
    <section id="projects" className="section selected-work container">
      <SectionHeading
        number="03"
        label={fr ? "PROJETS SÉLECTIONNÉS" : "SELECTED WORK"}
        title={fr ? "Projets choisis." : "Selected projects."}
        description={
          fr
            ? "Du traitement vidéo aux frontières de confiance. Le code, les contraintes et les choix derrière chaque projet."
            : "From video processing to trust boundaries. The code, constraints and decisions behind each project."
        }
      />
      <article className="flagship showcase">
        <div className="showcase-top">
          <span className="eyebrow">01 / {n.category}</span>
          <span className="project-status">
            <span className="tiny-dot" />
            {fr ? "STAGE · LEADROGEN" : "INTERNSHIP · LEADROGEN"}
          </span>
        </div>
        <div className="flagship-title">
          <h3>{n.title}</h3>
          <p>{n.summary[locale]}</p>
        </div>
        <ProjectPipeline locale={locale} />
        <div className="flagship-base">
          <div>
            <span className="eyebrow">
              {fr ? "UNE ARCHITECTURE LOCALE" : "A LOCAL ARCHITECTURE"}
            </span>
            <p>
              React / TypeScript <span>→</span> Hono <span>→</span> Prisma /
              SQLite
            </p>
            <small>
              {fr
                ? "FFmpeg pour le média. Ollama pour les légendes. Une validation humaine avant la publication."
                : "FFmpeg for media. Ollama for captions. Human approval before publishing."}
            </small>
          </div>
          <ProjectLinks project={n} locale={locale} />
        </div>
      </article>
      <article className="orders-showcase showcase">
        <div className="showcase-copy">
          <span className="eyebrow">02 / {w.category}</span>
          <h3>
            WhatsApp
            <br />
            Orders
          </h3>
          <p>{w.summary[locale]}</p>
          <div className="project-insight">
            <span>{fr ? "LE DÉFI" : "THE CHALLENGE"}</span>
            <p>
              {fr
                ? "Réserver le stock à la soumission, le consommer à la confirmation et le libérer à l’annulation."
                : "Reserve stock on submission, consume it on confirmation, release it on cancellation."}
            </p>
          </div>
          <div className="inline-stack">React · Express · Prisma · MySQL</div>
          <ProjectLinks project={w} locale={locale} />
        </div>
        <div className="orders-visual">
          <ProjectPipeline kind="orders" locale={locale} />
          <div className="integration-rail">
            <span>WhatsApp providers</span>
            <span>API / JWT / RBAC</span>
            <span>React dashboard</span>
          </div>
        </div>
      </article>
      <article className="security-showcase showcase">
        <SecurityVisual locale={locale} />
        <div className="showcase-copy">
          <span className="eyebrow">03 / {s.category}</span>
          <h3>SMSI Platform</h3>
          <p>{s.summary[locale]}</p>
          <div className="inline-stack">Next.js · MySQL · Redis · JWT</div>
          <ProjectLinks project={s} locale={locale} />
        </div>
      </article>
      <article className="shop-showcase">
        <div>
          <span className="eyebrow">04 / PRODUCT ENGINEERING</span>
          <h3>ShopMAD</h3>
          <p>{shop.summary[locale]}</p>
          <div className="inline-stack">Next.js · MongoDB · Zustand</div>
        </div>
        <CommerceVisual locale={locale} />
        <ProjectLinks project={shop} locale={locale} />
      </article>
      <div className="systems-catalog">
        <div className="systems-catalog-head">
          <span className="eyebrow">
            {fr
              ? "05–11 / SYSTÈMES IA & AUTOMATISATION"
              : "05–11 / AI SYSTEMS & AUTOMATION"}
          </span>
          <h3>
            {fr
              ? "Moteurs Python, orchestration d’agents et pipelines vérifiés."
              : "Python engines, agent orchestration, and verified pipelines."}
          </h3>
          <p>
            {fr
              ? "Sept dépôts autonomes testés hors ligne avec démos déterministes, contrôles qualité automatisés et barrières de sécurité explicites."
              : "Seven standalone repositories verified offline with deterministic demos, automated quality checks, and explicit safety gates."}
          </p>
        </div>
        <div className="systems-grid">
          {aiSystems.map((project, index) => (
            <article key={project.slug} className="system-card">
              <div className="system-card-top">
                <span className="eyebrow">
                  {String(index + 5).padStart(2, "0")} / {project.category}
                </span>
              </div>
              <h4>{project.title}</h4>
              <p>{project.summary[locale]}</p>
              <div className="inline-stack">
                {project.technologies.join(" · ")}
              </div>
              <ProjectLinks project={project} locale={locale} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
