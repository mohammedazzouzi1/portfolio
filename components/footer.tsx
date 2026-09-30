import { social } from "@/lib/site";
import type { Locale } from "@/lib/i18n";
export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="footer container">
      <div>
        <a className="footer-name" href="#top">
          Mohammed Azzouzi <span>↑</span>
        </a>
        <p>
          {locale === "fr"
            ? "Génie informatique · Maroc"
            : "Computer Engineering · Morocco"}
        </p>
      </div>
      <span className="footer-build">
        Next.js + TypeScript
        <br />© {new Date().getFullYear()}
      </span>
      <div className="footer-social">
        <a href={social.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
        <a href={social.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>
    </footer>
  );
}
