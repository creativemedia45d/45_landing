import React from "react";
import { FAQ_ITEMS } from "@/data/siteData";
import { SERVICE_GROUPS } from "@/data/homeContent";
import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw JSON; escape "<" so content can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Organization + services. No address is given until a real location is confirmed. */
export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE_NAME,
        alternateName: "45°",
        url: SITE_URL,
        logo: `${SITE_URL}/images/45%20Logo.png`,
        email: CONTACT_EMAIL,
        description: SITE_DESCRIPTION,
        makesOffer: SERVICE_GROUPS.flatMap((g) =>
          g.offers
            .filter((o) => !o.comingSoon)
            .map((o) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: o.name, description: o.detail, category: g.title },
            }))
        ),
      }}
    />
  );
}

export function FaqJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }}
    />
  );
}
