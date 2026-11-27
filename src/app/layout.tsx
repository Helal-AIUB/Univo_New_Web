import type { Metadata, Viewport } from "next";
import { Anek_Bangla, Bricolage_Grotesque, DM_Sans, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";
import { localize } from "@/lib/i18n";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { BackToTop, CursorFollower, ScrollProgress } from "@/components/motion/Effects";

/* Typography: expressive display + friendly body (English); Anek Bangla + Hind Siliguri (Bangla).
   Bangla fonts are not preloaded: the browser fetches only the weights a visitor actually sees. */
const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-bricolage", display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dmsans", display: "swap" });
const banglaDisplay = Anek_Bangla({ subsets: ["bengali", "latin"], weight: ["500", "600", "700", "800"], variable: "--font-anek", display: "swap", preload: false });
const bangla = Hind_Siliguri({ subsets: ["bengali", "latin"], weight: ["400", "500", "600", "700"], variable: "--font-hind", display: "swap", preload: false });

const en = localize(site, "en");

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${en.tagline}`, template: `%s | ${site.name}` },
  description: en.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: "/",
    title: `${site.name} — ${en.tagline}`,
    description: en.description,
    images: [{ url: site.ogImage.src, width: site.ogImage.width, height: site.ogImage.height, alt: site.ogImage.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${en.tagline}`,
    description: en.description,
    images: [site.ogImage.src],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#24103a",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before the page paints, independent of React. It turns on the
 * hidden-until-seen state (html[data-js]) and reveals every [data-reveal]
 * element as it scrolls into view — see "REVEAL SYSTEM" in globals.css.
 * If this script can't run, all content simply stays visible.
 */
const REVEAL_SCRIPT = `(function(){var d=document,h=d.documentElement;if(!("IntersectionObserver" in window))return;h.setAttribute("data-js","");var show=function(el){if(el.hasAttribute("data-in"))return;el.setAttribute("data-in","");setTimeout(function(){el.setAttribute("data-done","")},1700)};var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){show(e.target);io.unobserve(e.target)}})},{rootMargin:"0px 0px -4% 0px"});window.__reveal=function(el){if(!el.hasAttribute("data-in"))io.observe(el)};var scan=function(){d.querySelectorAll("[data-reveal]:not([data-in])").forEach(window.__reveal)};d.addEventListener("DOMContentLoaded",scan);window.addEventListener("load",scan);setTimeout(scan,3000)})();`;

/**
 * Visitors who chose Bangla: start downloading the Bangla fonts at once, so they
 * are ready when the text switches and the page doesn't jump.
 */
const BANGLA_FONT_SCRIPT = `try{if(localStorage.getItem("univo-lang")==="bn"){var s=getComputedStyle(document.documentElement);[["--font-hind",[400,500,600,700]],["--font-anek",[700,800]]].forEach(function(f){var n=s.getPropertyValue(f[0]);n&&f[1].forEach(function(w){document.fonts.load(w+" 16px "+n,"\\u0985")})})}}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.name,
  alternateName: site.legalName.bn,
  url: site.url,
  logo: `${site.url}${site.logo.src}`,
  description: en.description,
  telephone: site.contact.phoneHref || undefined,
  email: site.contact.email || undefined,
  address: { "@type": "PostalAddress", addressLocality: "Borhanuddin", addressRegion: "Bhola", addressCountry: "BD" },
  sameAs: site.socials.filter((s) => s.url).map((s) => s.url),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${banglaDisplay.variable} ${bangla.variable}`}
    >
      <body id="top">
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: BANGLA_FONT_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <LanguageProvider>
          <MotionProvider>
            <SmoothScroll />
            <ScrollProgress />
            <CursorFollower />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <BackToTop />
          </MotionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
