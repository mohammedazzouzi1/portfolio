import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { engineering } from "@/data/engineering";
import { homePath, projectPath, type Locale } from "@/lib/i18n";
import {
  ProjectArchitecture,
  SecurityVisual,
  CommerceVisual,
  SystemsVisual,
} from "./architecture";
import { ProjectPipeline } from "./projects/project-pipeline";
import { Github } from "./brand-icons";
import { Contact } from "./contact";
export function ProjectDetail({
  project: p,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  const fr = locale === "fr";
  const study = engineering[p.slug];
  const next =
    projects[
      (projects.findIndex((v) => v.slug === p.slug) + 1) % projects.length
    ];
  const repo = `https://github.com/mohammedazzouzi1/${p.github}`;
  const chapters = fr
    ? [
        "Vue d’ensemble",
        "Le problème",
        "Contraintes",
        "Architecture",
        "Décisions d’ingénierie",
        "Fonctionnalités",
        "Défis techniques",
        "Stack",
        "Dépôt source",
      ]
    : [
        "Overview",
        "The problem",
        "Constraints",
        "Architecture",
        "Engineering Decisions",
        "Key features",
        "Technical challenges",
        "Stack",
        "Repository",
      ];
  return (
    <main id="main">
      <article className="case-study container">
        <Link
          className="back-link text-link"
          href={`${homePath(locale)}#projects`}
        >
          <ArrowLeft size={16} />
          {fr ? "Tous les projets" : "All projects"}
        </Link>
        <div className="case-heading">
          <div>
            <span className="eyebrow">
              {p.category} / ENGINEERING CASE STUDY
            </span>
            <h1>{p.title}</h1>
            <p className="case-intro">{p.summary[locale]}</p>
          </div>
        </div>
        <div className="case-meta">
          <div>
            <span className="eyebrow">{fr ? "RÔLE" : "ROLE"}</span>
            <p>{p.role[locale]}</p>
          </div>
          <div>
            <span className="eyebrow">{fr ? "STATUT" : "STATUS"}</span>
            <p>{p.status[locale]}</p>
          </div>
          <a
            className="button secondary"
            href={repo}
            target="_blank"
            rel="noreferrer"
          >
            <Github size={17} />
            {fr ? "Voir le code" : "View source"}
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="case-hero-visual">
          {p.slug === "nordvity" ? (
            <ProjectPipeline locale={locale} />
          ) : p.slug === "whatsapp-orders" ? (
            <ProjectPipeline kind="orders" locale={locale} />
          ) : p.slug === "smsi-platform" ? (
            <SecurityVisual locale={locale} />
          ) : p.slug === "shopmad" ? (
            <CommerceVisual locale={locale} />
          ) : (
            <SystemsVisual project={p} locale={locale} />
          )}
        </div>
        <div className="case-body">
          <aside className="case-contents">
            <span className="eyebrow">
              {fr ? "DANS CETTE ÉTUDE" : "IN THIS STUDY"}
            </span>
            <nav aria-label={fr ? "Sommaire du projet" : "Case study contents"}>
              {chapters.map((name, i) => (
                <a key={name} href={`#chapter-${i + 1}`}>
                  <span>0{i + 1}</span>
                  {name}
                </a>
              ))}
            </nav>
            <span className="source-revision">SOURCE / {study.commit}</span>
          </aside>
          <div className="case-chapters">
            <CaseChapter id={1} title={chapters[0]}>
              <p className="chapter-lead">{p.solution[locale]}</p>
            </CaseChapter>
            <CaseChapter id={2} title={chapters[1]}>
              <p>{p.problem[locale]}</p>
            </CaseChapter>
            <CaseChapter id={3} title={chapters[2]}>
              <ul className="constraint-list">
                {study.constraints.map((c, i) => (
                  <li key={i}>{c[locale]}</li>
                ))}
              </ul>
            </CaseChapter>
            <CaseChapter id={4} title={chapters[3]}>
              <ProjectArchitecture slug={p.slug} locale={locale} />
            </CaseChapter>
            <CaseChapter id={5} title={chapters[4]}>
              <p className="decision-intro">
                {fr
                  ? "Des choix documentés ou directement observables dans le code. Chaque point renvoie à sa source."
                  : "Choices documented or directly observable in the code. Each point links to its source."}
              </p>
              <div className="decision-list">
                {study.decisions.map((d, i) => (
                  <article key={i}>
                    <span className="decision-index">
                      D{String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{d.title[locale]}</h3>
                      <p>{d.detail[locale]}</p>
                      <a
                        className="source-link"
                        href={`${repo}/blob/${study.commit}/${d.path}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {d.path}
                        <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </CaseChapter>
            <CaseChapter id={6} title={chapters[5]}>
              <ul className="feature-list">
                {p.features.map((f, i) => (
                  <li key={i}>
                    <span>0{i + 1}</span>
                    {f[locale]}
                  </li>
                ))}
              </ul>
            </CaseChapter>
            <CaseChapter id={7} title={chapters[6]}>
              <p>{p.challenges[locale]}</p>
              <div className="testing-note">
                <span className="eyebrow">
                  {fr ? "VALIDATION & LIMITES" : "VALIDATION & LIMITS"}
                </span>
                <p>{study.testing[locale]}</p>
              </div>
            </CaseChapter>
            <CaseChapter id={8} title={chapters[7]}>
              <div className="case-stack">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </CaseChapter>
            <CaseChapter id={9} title={chapters[8]}>
              <p className="project-note">{p.note[locale]}</p>
              <a
                className="repository-link"
                href={repo}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={21} />
                <span>
                  mohammedazzouzi1 /<strong>{p.github}</strong>
                </span>
                <ArrowUpRight size={22} />
              </a>
            </CaseChapter>
          </div>
        </div>
        <Link className="next-project" href={projectPath(locale, next.slug)}>
          <div>
            <span className="eyebrow">
              {fr ? "LE SYSTÈME SUIVANT" : "THE NEXT SYSTEM"}
            </span>
            <h2>{next.title}</h2>
          </div>
          <ArrowUpRight size={40} />
        </Link>
      </article>
      <Contact locale={locale} />
    </main>
  );
}
function CaseChapter({
  id,
  title,
  children,
}: {
  id: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={`chapter-${id}`} className="case-chapter">
      <div className="chapter-title">
        <span>0{id}</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}
