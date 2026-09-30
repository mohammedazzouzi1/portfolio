import { skills, additionalSkills } from "@/data/skills";
import { type Locale } from "@/lib/i18n";
import { SectionHeading } from "../ui/section-heading";
export function EngineeringStack({ locale }: { locale: Locale }) {
  const fr = locale === "fr";
  return (
    <section id="skills" className="section stack-section">
      <div className="container">
        <SectionHeading
          number="04"
          label="ENGINEERING STACK"
          title={fr ? "En pratique." : "Working stack."}
          description={
            fr
              ? "Les outils utilisés dans mes projets et mes stages."
              : "Tools used across my projects and internships."
          }
        />
        <div className="stack-table">
          {skills.map((s, i) => (
            <div className="stack-row" key={s.code}>
              <span className="stack-code">
                <small>0{i + 1}</small>
                {s.code}
              </span>
              <div className="stack-purpose">
                <h3>{s.title[locale]}</h3>
                <p>{s.description[locale]}</p>
              </div>
              <div className="stack-technologies">
                <strong>{s.primary.join(" · ")}</strong>
                <span>{s.secondary.join(" / ")}</span>
              </div>
            </div>
          ))}
        </div>
        <details className="additional-skills">
          <summary>
            {fr
              ? "Autres outils & domaines abordés"
              : "Additional tools & areas of exposure"}
            <span>+</span>
          </summary>
          <p>{additionalSkills.join(" · ")}</p>
        </details>
      </div>
    </section>
  );
}
