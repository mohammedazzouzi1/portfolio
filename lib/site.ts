export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
export const social = {
  github: "https://github.com/mohammedazzouzi1",
  linkedin: "https://www.linkedin.com/in/mohammed-azzouzi/",
  email: "mailto:mohammedazzouzi@zohomail.com",
};
export const cv = "/cv/Mohammed-Azzouzi-CV.pdf";
