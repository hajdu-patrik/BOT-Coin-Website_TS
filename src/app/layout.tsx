import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./index.css";

// Self-hosted by next/font (was a render-blocking Google Fonts <link>).
const hindSiliguri = Hind_Siliguri({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  // Only a few elements use it (none above the fold on most pages), so a
  // <link rel=preload> just triggers "preloaded but not used" warnings.
  preload: false,
  variable: "--font-hind-siliguri",
});

const SITE_URL = "https://bot-coin.vercel.app";
const SITE_NAME = "Botcoinada";
// Existing site tagline, previously a manual <meta name="description">.
const SITE_DESCRIPTION =
  "BOT, The most NPC community on Cardano; are you dumb & rich? o_o";
// Social links already rendered on the page (see (components)/body/main/social/social.tsx).
const SOCIAL_LINKS = ["https://twitter.com/botcoinada", "https://discord.gg/botcoin"];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  authors: [{ name: "Cnftmart - Hajud10#1779" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    shortcut: "/images/pfp.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: "/",
    images: [{ url: "/images/pfp.png", width: 200, height: 200 }],
  },
  twitter: {
    card: "summary",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: ["/images/pfp.png"],
  },
  other: {
    "revisit-after": "1 Weeks",
    rating: "general",
    distribution: "global",
    language: "EN",
  },
};

// Facts already present on the site: the name/description above (root <head>)
// and the social links rendered in the Social section of the home page.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/pfp.png`,
    sameAs: SOCIAL_LINKS,
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={hindSiliguri.variable}>
      <head>
        {/* The body font is used on every page, including the intro splash.
            (bot.gif is not preloaded: it only appears after the 5 s intro and
            not at all on /memegenerator, so the preload just produced
            "preloaded but not used" console warnings.) */}
        <link
          rel="preload"
          as="font"
          type="font/ttf"
          href="/fonts/wp.ttf"
          crossOrigin="anonymous"
        />
        <meta charSet="UTF-8" />
        <meta httpEquiv="Content-Type" content="text/html" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
