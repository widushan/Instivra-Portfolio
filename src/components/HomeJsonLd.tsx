import { FAQS, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "@/lib/seo";

const HOME_URL = `${SITE_URL}/`;

export default function HomeJsonLd() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      alternateName: [
        "Instivra Platform",
        "Instivra Class Management",
        "instivra.vercel.app",
      ],
      url: HOME_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      alternateName: "Instivra — Smart Institute Management",
      url: HOME_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/instivra-logo.png`,
      },
      sameAs: ["https://github.com/widushan/Instivra-Portfolio"],
      description: SITE_DESCRIPTION,
      contactPoint: [
        {
          "@type": "ContactPoint",
          email: "support@instivra.com",
          telephone: "+94-77-123-4567",
          contactType: "customer support",
          areaServed: "LK",
          availableLanguage: ["English", "Sinhala"],
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: SITE_NAME,
      alternateName: SITE_TITLE,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web",
      url: HOME_URL,
      description: SITE_DESCRIPTION,
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "3900",
        highPrice: "24900",
        priceCurrency: "LKR",
        offerCount: "3",
      },
      featureList: [
        "Role-based portals for Institute Admin, Teacher, and Student",
        "Automated class scheduling and teacher assignment",
        "Real-time student fee tracking and digital receipts",
        "Controlled academic communication with zero student-to-student chat",
        "Instant milestone notifications for registrations, enrollments, and payments",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        ratingCount: "80",
        bestRating: "5",
        worstRating: "1",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      {structuredData.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
