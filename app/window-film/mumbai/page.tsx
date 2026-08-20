import type { Metadata } from "next";
import MumbaiLanding, { faqs } from "@/components/MumbaiLanding";

export const metadata: Metadata = {
  title: "Car Window Film in Mumbai | Nano-Ceramic Heat Protection | SUNKOOL",
  description:
    "Looking for car window film in Mumbai? SUNKOOL nano-ceramic films help reduce heat, glare and UV exposure while maintaining clarity and signal-safe performance.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sunkool.in/#organization",
      name: "SUNKOOL",
      url: "https://sunkool.in",
      logo: "https://sunkool.in/logo.png",
    },
    {
      "@type": "Service",
      name: "Car Window Film Installation in Mumbai",
      serviceType: "Nano-Ceramic Car Window Film",
      provider: { "@id": "https://sunkool.in/#organization" },
      areaServed: { "@type": "City", name: "Mumbai" },
      description:
        "SUNKOOL nano-ceramic car window film installation in Mumbai, helping reduce cabin heat, glare and UV exposure while maintaining optical clarity and signal safety.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sunkool.in/" },
        { "@type": "ListItem", position: 2, name: "Window Film", item: "https://sunkool.in/window-film" },
        { "@type": "ListItem", position: 3, name: "Mumbai", item: "https://sunkool.in/window-film/mumbai" },
      ],
    },
    {
      "@type": "ImageObject",
      contentUrl: "https://sunkool.in/images/mumbai-skyline-traffic.png",
      description:
        "Mumbai coastal skyline and expressway traffic near the Bandra-Worli Sea Link at golden hour",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function WindowFilmMumbaiPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MumbaiLanding />
    </>
  );
}
