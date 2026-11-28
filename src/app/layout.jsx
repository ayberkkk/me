import Providers from "./Providers";
import "../styles/globals.css";
import { Inter, Fraunces, Alex_Brush } from "next/font/google";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter",
});

const script = Alex_Brush({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-script" });

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-display",
});

const SITE_URL = "https://ayberktigli.com";
const TITLE = "Ayberk Tığlı - Full-Stack Developer";
const DESCRIPTION =
  "Ayberk Tığlı, Laravel ve Next.js ile kurumsal site, e-ticaret ve B2B platformlar geliştiren Türkiye merkezli Full-Stack Developer. Full-Stack Developer from Türkiye.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  authors: [{ name: "Ayberk Tığlı", url: SITE_URL }],
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Ayberk Tığlı",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["tr_TR"],
    firstName: "Ayberk",
    lastName: "Tığlı",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Ayberk Tığlı" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
};

// Google'ın kişiyi (entity) tanıması ve GitHub/LinkedIn ile eşleştirmesi için
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ayberk Tığlı",
  url: SITE_URL,
  image: `${SITE_URL}/ayberk-tigli.jpg`,
  jobTitle: "Full-Stack Developer",
  description: DESCRIPTION,
  address: { "@type": "PostalAddress", addressCountry: "TR" },
  worksFor: { "@type": "Organization", name: "Mata - Nada Hub" },
  knowsAbout: ["Laravel", "PHP", "Next.js", "React", "TypeScript", "Prisma", "MySQL", "PostgreSQL", "Tailwind CSS", "E-commerce", "B2B platforms"],
  knowsLanguage: ["tr", "en"],
  sameAs: ["https://github.com/ayberkkk", "https://www.linkedin.com/in/ayberk-tigli/"],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.className} ${inter.variable} ${fraunces.variable} ${script.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
