import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { name, profile } from "@/content/es-AR";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const title = `${name} · Mainframe, software y electrónica`;
const description = `${profile.intro} ${profile.city}, ${profile.country}.`;
const image = {
  url: "/og/agustin-aused.png",
  width: 1200,
  height: 630,
  alt: title,
};

export const viewport: Viewport = {
  themeColor: "#FAFAF8",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: `%s · ${name}` },
  description,
  authors: [{ name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: siteUrl,
    type: "website",
    siteName: name,
    locale: "es_AR",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  url: siteUrl.href,
  description: profile.intro,
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.city,
    addressCountry: "AR",
  },
  sameAs: profile.socials.map(({ url }) => url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <head>
        {["instrument-serif", "instrument-italic", "geist"].map((font) => (
          <link
            key={font}
            rel="preload"
            href={`/fonts/${font}.woff2`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
            fetchPriority="high"
          />
        ))}
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        {children}
        {process.env.NODE_ENV === "production" && (
          <Script
            src="https://plausible.io/js/script.js"
            data-domain={siteUrl.hostname}
            strategy="lazyOnload"
          />
        )}
      </body>
    </html>
  );
}
