import { ArrowDown, ArrowUpRight, ArrowDownToLine } from "lucide-react";
import { cv } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
import { EngineeringMap } from "./engineering-map";
export function Hero({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <>
      <section className="hero container" aria-labelledby="hero-name">
        <div className="hero-topline">
          <span className="eyebrow">
            {fr
              ? "PORTFOLIO / GÉNIE INFORMATIQUE"
              : "PORTFOLIO / SOFTWARE ENGINEERING"}
          </span>
          <span className="eyebrow">
            FÈS, {fr ? "MAROC" : "MOROCCO"}{" "}
            <span className="coordinate-plus">+</span>
          </span>
        </div>
        <div className="hero-layout">
          <div className="hero-identity">
            <div className="identity-label">
              <span className="tiny-dot" />
              {fr
                ? "Étudiant ingénieur · Promotion 2027"
                : "Computer engineering student · Class of 2027"}
            </div>
            <h1 id="hero-name">
              Mohammed
              <br />
              <span>
                Azzouzi<span className="name-period">.</span>
              </span>
            </h1>
            <p className="hero-position">
              Full Stack <span>/</span> {fr ? "Cybersécurité" : "Cybersecurity"}
              <br />
              {fr ? "IA & Automatisation" : "AI & Automation"}
            </p>
            <p className="hero-value">
              {fr
                ? "Je conçois des systèmes full-stack sécurisés et des workflows qui relient logiciel, APIs, IA et opérations métier."
                : "I build secure full-stack systems and workflows connecting software, APIs, AI and real-world processes."}
            </p>
          </div>
          <div className="hero-system">
            <EngineeringMap locale={locale} />
            <div className="availability-panel">
              <span className="status-symbol">
                <span />
              </span>
              <div>
                <span className="eyebrow">
                  {fr ? "RECHERCHE DE STAGE" : "INTERNSHIP SEARCH"}
                </span>
                <strong>
                  {fr
                    ? "Stage PFE · Février 2027"
                    : "PFE internship · February 2027"}
                </strong>
              </div>
              <span className="availability-location">
                {fr ? "Disponible" : "Available"}
                <br />
                {fr ? "Partout au Maroc" : "Throughout Morocco"}
              </span>
            </div>
          </div>
        </div>
        <div className="hero-bottom">
          <a className="hero-project-link" href="#projects">
            <span>{fr ? "Voir les projets" : "View selected projects"}</span>
            <ArrowDown size={20} />
          </a>
          <a className="text-link" href={cv} download>
            {fr ? "Télécharger mon CV" : "Download my CV"}
            <ArrowDownToLine size={16} />
          </a>
        </div>
      </section>
      <div className="signal-bar">
        <div className="container signal-inner">
          <a href="#experience">
            <strong>03</strong>
            <span>{fr ? "Stages en entreprise" : "Industry internships"}</span>
          </a>
          <a href="#projects">
            <strong>04</strong>
            <span>{fr ? "Projets d’ingénierie" : "Engineering projects"}</span>
          </a>
          <a href="#education">
            <strong>2027</strong>
            <span>
              {fr ? "Diplôme d’ingénieur prévu" : "Expected engineering degree"}
            </span>
          </a>
          <a href="#contact" className="signal-contact">
            <span>{fr ? "Discuter d’un stage" : "Discuss an internship"}</span>
            <ArrowUpRight size={20} />
          </a>
        </div>
      </div>
    </>
  );
}
