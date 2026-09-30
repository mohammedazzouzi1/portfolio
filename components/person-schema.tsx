import { siteUrl, social } from "@/lib/site";
export function PersonSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Mohammed Azzouzi",
          url: siteUrl,
          jobTitle: "Computer Engineering Student",
          email: "mohammedazzouzi@zohomail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Fès",
            addressCountry: "MA",
          },
          sameAs: [social.github, social.linkedin],
          knowsAbout: [
            "Full Stack Development",
            "Cybersecurity",
            "Artificial Intelligence",
            "Automation",
          ],
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
