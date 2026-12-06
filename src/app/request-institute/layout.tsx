import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const PAGE_TITLE = "Request Your Institute Workspace";
const PAGE_DESCRIPTION =
  "Submit your education institute or tuition center details to onboard onto Instivra. Receive verified Institute Admin credentials within 24 hours and streamline class schedules, student fees, and safe academic communication.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/request-institute",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/request-institute`,
    siteName: SITE_NAME,
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${SITE_NAME}`,
    description: PAGE_DESCRIPTION,
  },
};

export default function RequestInstituteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Request Institute",
        item: `${SITE_URL}/request-institute`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}
