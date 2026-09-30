import type { Metadata } from "next";
import { headers } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteUrl } from "@/lib/site";
import "./globals.css";
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Mohammed Azzouzi Portfolio",
  keywords: [
    "Mohammed Azzouzi",
    "Mohammed Azzouzi développeur",
    "Mohammed Azzouzi ingénieur informatique",
    "Full Stack Developer Morocco",
    "Software Engineer Morocco",
    "Cybersecurity Engineer Morocco",
    "PFE informatique Maroc",
    "Stage PFE développement informatique",
    "Stage PFE cybersécurité",
  ],
};
const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch{document.documentElement.dataset.theme='dark'}`;
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = (await headers()).get("x-locale") === "en" ? "en" : "fr";
  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top" className={`${geist.variable} ${mono.variable}`}>
        <a className="skip-link" href="#main">
          {locale === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <Header locale={locale} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
