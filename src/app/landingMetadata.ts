import { currentRelease } from "./currentRelease.ts";
import { MACOS_MINIMUM } from "./downloadCopy.ts";
import { faqs } from "./landingContent.ts";
import { SITE_URL, pageMetadata, shareImage } from "./pageMetadata.ts";

const description = "Free, open-source database client for macOS and Windows: PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, Redis, and MongoDB. It shows the SQL before it runs.";

export const landingMetadata = pageMetadata({
  path: "/",
  title: "sqlMate | Free SQL Client for macOS & Windows",
  completeTitle: true,
  description,
  feed: true,
  keywords: ["sql client", "TablePlus alternative", "macOS database client", "Windows database client", "postgresql gui", "mysql gui", "sqlite browser", "database schema compare", "data compare", "ai sql"],
});

// The app's docs name no minimum Windows version (WebView2 comes with Windows 10 1803 and later), so none is claimed.
export const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "sqlMate",
    applicationCategory: "DeveloperApplication",
    operatingSystem: `macOS ${MACOS_MINIMUM} or later, Windows (64-bit)`,
    softwareVersion: currentRelease.version,
    datePublished: currentRelease.publishedAt.slice(0, 10),
    downloadUrl: `${SITE_URL}/download/`,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description,
    url: `${SITE_URL}/`,
    screenshot: `${SITE_URL}${shareImage.url}`,
    author: { "@type": "Person", name: "Nitish", url: "https://github.com/Nitish27" },
    license: "https://opensource.org/licenses/MIT",
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  },
];
