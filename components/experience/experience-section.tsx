import { experience } from "@/data/experience";
import type { Locale } from "@/lib/i18n";
import { SectionHeading } from "../ui/section-heading";
export function ExperienceSection({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <section id="experience" className="section experience-section container">
      <SectionHeading
        number="02"
        label={fr ? "EXPÉRIENCE" : "EXPERIENCE"}
        title={
          fr
            ? "Trois stages, du terrain au produit."
            : "Three internships, from audit to product."
        }
        description={
          fr
            ? "Audit des SI, gestion de commandes et automatisation vidéo."
            : "Information systems audit, order management and video automation."
        }
      />
      <div className="experience-entries">
        {experience.map((e, i) => (
          <article key={e.company} className="experience-entry">
            <div className="experience-index">
              <span>0{i + 1}</span>
              <span className="experience-line" />
            </div>
            <div className="experience-company">
              <span className="eyebrow">{e.period[locale]}</span>
              <h3>{e.company}</h3>
              <p>{e.role[locale]}</p>
              <span className="experience-location">{e.location[locale]}</span>
              <span className="experience-project">
                {e.project}
                {i === 0 && <span className="tiny-dot" />}
              </span>
            </div>
            <div className="experience-story">
              <div>
                <span className="eyebrow">{fr ? "CONTEXTE" : "CONTEXT"}</span>
                <p className="experience-context">{e.context[locale]}</p>
              </div>
              <div>
                <span className="eyebrow">
                  {fr ? "CE QUE J’AI CONSTRUIT" : "WHAT I BUILT"}
                </span>
                <p>{e.description[locale]}</p>
              </div>
              <div className="experience-focus">
                <span className="eyebrow">ENGINEERING FOCUS</span>
                <p>{e.focus[locale]}</p>
              </div>
              <div className="inline-stack">{e.stack.join(" / ")}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
