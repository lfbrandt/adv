import { JsonLd } from "@/components/internal/JsonLd";
import { contact, locations } from "@/data/contact";
import { site } from "@/data/site";

export function InstitutionalStructuredData() {
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "LegalService",
      name: site.name,
      description: site.description,
      email: contact.email,
      sameAs: [contact.instagram.url],
      ...(site.url ? { url: site.url.href } : {}),
      department: locations.map((location) => ({
        "@type": "LegalService",
        name: `${site.name} — ${location.city}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: location.addressLines.join(", "),
          addressLocality: location.city,
          addressRegion: location.state,
          postalCode: location.postalCode,
        },
      })),
    }} />
  );
}
