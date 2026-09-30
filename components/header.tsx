"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { Github } from "./brand-icons";
import { cv, social } from "@/lib/site";
import { homePath, type Locale } from "@/lib/i18n";
const ids = [
  "about",
  "experience",
  "projects",
  "skills",
  "education",
  "contact",
];
export function Header({ locale }: { locale: Locale }) {
  const path = usePathname();
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const fr = locale === "fr";
  const labels = fr
    ? [
        "À propos",
        "Expérience",
        "Projets",
        "Compétences",
        "Formation",
        "Contact",
      ]
    : ["About", "Experience", "Projects", "Skills", "Education", "Contact"];
  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => !!s);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [path]);
  const selected = path.includes("/projects/") ? "projects" : active;
  const switchTheme = () => {
    const theme =
      document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  };
  const showMenu = () => {
    dialog.current?.showModal();
    setOpen(true);
    document.body.style.overflow = "hidden";
  };
  const closeMenu = () => {
    dialog.current?.close();
  };
  const finishClose = () => {
    setOpen(false);
    document.body.style.overflow = "";
    toggle.current?.focus();
  };
  useEffect(
    () => () => {
      document.body.style.overflow = "";
    },
    [],
  );
  const other = fr
    ? `/en${path === "/" ? "" : path}`
    : path.replace(/^\/en/, "") || "/";
  return (
    <header className="header">
      <div className="nav-wrap">
        <Link className="brand" href={homePath(locale)}>
          <span className="monogram">
            ma<span>.</span>
          </span>
          <span className="brand-name">
            Mohammed
            <br />
            Azzouzi
          </span>
        </Link>
        <nav
          className="desktop-navigation"
          aria-label={fr ? "Navigation principale" : "Main navigation"}
        >
          {ids.map((id, i) => (
            <Link
              key={id}
              href={`${homePath(locale)}#${id}`}
              aria-current={selected === id ? "location" : undefined}
            >
              {labels[i]}
            </Link>
          ))}
        </nav>
        <div className="nav-tools">
          <a className="language" href={other} hrefLang={fr ? "en" : "fr"}>
            <span className={fr ? "selected" : ""}>FR</span>
            <span>/</span>
            <span className={!fr ? "selected" : ""}>EN</span>
            <span className="sr-only">
              {fr ? " — Switch to English" : " — Passer en français"}
            </span>
          </a>
          <button
            className="icon-button"
            onClick={switchTheme}
            aria-label={fr ? "Changer de thème" : "Toggle color theme"}
          >
            <Sun className="sun-icon" size={17} />
            <Moon className="moon-icon" size={17} />
          </button>
          <a
            className="nav-github icon-button"
            href={social.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a className="nav-cv" href={cv} download>
            <ArrowDownToLine size={15} />
            CV
          </a>
          <button
            ref={toggle}
            className="menu-button icon-button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={fr ? "Menu de navigation" : "Navigation menu"}
            onClick={showMenu}
          >
            <Menu size={21} />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        className="mobile-navigation"
        aria-labelledby="mobile-menu-title"
        onClose={finishClose}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            ),
          );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
      >
        <div className="mobile-sheet">
          <div className="mobile-sheet-top">
            <span id="mobile-menu-title" className="eyebrow">
              {fr ? "EXPLORER LE PORTFOLIO" : "EXPLORE THE PORTFOLIO"}
            </span>
            <button
              className="icon-button"
              onClick={closeMenu}
              aria-label={fr ? "Fermer le menu" : "Close menu"}
              autoFocus
            >
              <X size={24} />
            </button>
          </div>
          <nav aria-label={fr ? "Navigation mobile" : "Mobile navigation"}>
            {ids.map((id, i) => (
              <Link
                key={id}
                href={`${homePath(locale)}#${id}`}
                onClick={closeMenu}
                aria-current={selected === id ? "location" : undefined}
              >
                <span aria-hidden="true">0{i + 1}</span>
                {labels[i]}
                <ArrowUpRight size={21} />
              </Link>
            ))}
          </nav>
          <div className="mobile-sheet-bottom">
            <a href={cv} download className="text-link">
              <ArrowDownToLine size={16} />
              {fr ? "Télécharger le CV" : "Download CV"}
            </a>
            <a
              href={social.github}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              GitHub
              <ArrowUpRight size={16} />
            </a>
          </div>
          <p className="eyebrow">
            PFE / {fr ? "FÉVRIER" : "FEBRUARY"} 2027 ·{" "}
            {fr ? "MAROC" : "MOROCCO"}
          </p>
        </div>
      </dialog>
    </header>
  );
}
