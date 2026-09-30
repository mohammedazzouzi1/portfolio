import { ArrowUpRight, Trophy } from "lucide-react";
import { type Locale } from "@/lib/i18n";
import { Hero } from "./hero/hero";
import { ExperienceSection } from "./experience/experience-section";
import { SelectedWork } from "./projects/selected-work";
import { EngineeringStack } from "./engineering/engineering-sections";
import { SectionHeading } from "./ui/section-heading";
import { Contact } from "./contact";
export function Home({ locale }: { locale: Locale }) {
  return (
    <main id="main">
      <Hero locale={locale} />
      <About locale={locale} />
      <ExperienceSection locale={locale} />
      <SelectedWork locale={locale} />
      <EngineeringStack locale={locale} />
      <Education locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
function About({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <section id="about" className="section about-section container">
      <SectionHeading
        number="01"
        label={fr ? "À PROPOS" : "ABOUT"}
        title={
          fr ? "Du logiciel aux opérations." : "From software to operations."
        }
      />
      <div className="about-layout">
        <p className="about-statement">
          {fr ? (
            <>
              Vidéo, commandes, sécurité.{" "}
              <em>Trois stages pour apprendre à relier les pièces.</em>
            </>
          ) : (
            <>
              Video, orders, security.{" "}
              <em>Three internships learning how the pieces connect.</em>
            </>
          )}
        </p>
        <div className="about-copy">
          <p>
            {fr
              ? "Étudiant ingénieur à l’Université Privée de Fès, je relie développement applicatif, sécurité et automatisation. Du frontend à la base de données, je m’intéresse au parcours complet."
              : "A computer engineering student at Université Privée de Fès, I connect application development, security and automation. From frontend to database, I focus on the complete workflow."}
          </p>
          <p>
            {fr
              ? "Mes stages m’ont amené de l’audit de systèmes d’information aux commandes WhatsApp, puis au traitement vidéo et à l’IA locale. Des contextes différents, des problèmes opérationnels concrets."
              : "My internships have taken me from information-system audits to WhatsApp ordering, then video processing and local AI. Different contexts, concrete operational problems."}
          </p>
          <a className="text-link" href="#experience">
            {fr
              ? "Le parcours derrière les projets"
              : "The experience behind the projects"}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
function Education({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <section id="education" className="section education-section container">
      <SectionHeading
        number="05"
        label={fr ? "FORMATION & DISTINCTIONS" : "EDUCATION & ACHIEVEMENTS"}
        title={fr ? "Formation et vie d’équipe." : "Education and teamwork."}
      />
      <div className="education-layout">
        <div className="education-main">
          <span className="graduation-year">
            2027<span>↗</span>
          </span>
          <span className="eyebrow">
            {fr ? "DIPLÔME D’INGÉNIEUR PRÉVU" : "EXPECTED ENGINEERING DEGREE"}
          </span>
          <h3>Université Privée de Fès</h3>
          <p>
            {fr
              ? "Cycle Ingénieur en Informatique · 2022–2027"
              : "Computer Engineering program · 2022–2027"}
          </p>
          <small>
            Full Stack ·{" "}
            {fr
              ? "Cybersécurité · Intelligence artificielle"
              : "Cybersecurity · Artificial intelligence"}
          </small>
          <div className="baccalaureate">
            <span>2021</span>
            <p>
              {fr
                ? "Baccalauréat Scientifique — Sciences Physiques"
                : "Scientific Baccalaureate — Physical Sciences"}
            </p>
          </div>
        </div>
        <div className="awards">
          <div className="eyebrow">
            <Trophy size={16} />
            {fr ? "EN ÉQUIPE, AUSSI" : "BEYOND INDIVIDUAL WORK"}
          </div>
          <article>
            <span>2022–2023 / NURC · AUROBAT</span>
            <h3>UPF Robotics</h3>
            <p>
              {fr
                ? "1re place Design et classement général"
                : "1st place in Design and overall ranking"}
            </p>
          </article>
          <article>
            <span>2025–2026</span>
            <h3>UPF Gaming Challenge</h3>
            <p>{fr ? "1re place" : "1st place"}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
