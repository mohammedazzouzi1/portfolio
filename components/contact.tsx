import { ArrowUpRight, ArrowDownToLine } from "lucide-react";
import { social, cv } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
export function Contact({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-top">
          <div className="chapter-label">
            <span>06</span>
            <span>CONTACT</span>
          </div>
          <span className="contact-status">
            <span className="tiny-dot" />
            {fr ? "DISPONIBLE · FÉVRIER 2027" : "AVAILABLE · FEBRUARY 2027"}
          </span>
        </div>
        <div className="contact-layout">
          <h2>
            {fr ? (
              <>
                Un stage PFE.
                <br />À partir de février 2027.
              </>
            ) : (
              <>
                A final-year internship.
                <br />
                Starting February 2027.
              </>
            )}
          </h2>
          <div className="contact-copy">
            <p>
              {fr
                ? "Je recherche une équipe de développement où contribuer à un produit et approfondir ma pratique de l’ingénierie logicielle."
                : "I’m looking for a development team where I can contribute to a product and deepen my software engineering practice."}
            </p>
            <p className="contact-fields">
              Full Stack / Software Engineering
              <br />
              {fr
                ? "Cybersécurité / IA & Automatisation"
                : "Cybersecurity / AI & Automation"}
            </p>
            <span className="eyebrow">
              {fr
                ? "FÈS · DISPONIBLE PARTOUT AU MAROC"
                : "FEZ · AVAILABLE THROUGHOUT MOROCCO"}
            </span>
          </div>
        </div>
        <a className="contact-email" href={social.email}>
          <span>mohammedazzouzi@zohomail.com</span>
          <ArrowUpRight size={30} />
        </a>
        <div className="contact-actions">
          <a href={social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
            <ArrowUpRight size={16} />
          </a>
          <a href={social.github} target="_blank" rel="noreferrer">
            GitHub
            <ArrowUpRight size={16} />
          </a>
          <a href={cv} download>
            {fr ? "CV · Télécharger" : "CV · Download"}
            <ArrowDownToLine size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
