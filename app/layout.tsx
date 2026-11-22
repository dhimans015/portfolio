import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Stack_Sans_Headline } from "next/font/google";
import Link from "next/link";
import { nav, profile, siteUrl } from "../content";
import { Header } from "./client";
import { brandIcons, FileText, Mail } from "./icons";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const display = Stack_Sans_Headline({
  subsets: ["latin"],
  variable: "--font-stack",
  adjustFontFallback: false,
  fallback: ["system-ui", "sans-serif"],
});

const title = `${profile.name} — ${profile.seoTitle}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${profile.name}` },
  description: profile.intro,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Noida", addressCountry: "IN" },
  sameAs: profile.links.map((l) => l.href),
  knowsAbout: [".NET", "ASP.NET Core", "Angular", "SQL Server", "Microservices", "Generative AI"],
};

const themeScript = `try{var d=document.documentElement;d.dataset.theme=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");if(sessionStorage.getItem("seen"))d.dataset.seen="1";else sessionStorage.setItem("seen","1")}catch(e){}`;

const footerLink = "inline-flex items-center gap-2.5 text-muted transition-colors hover:text-ink";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body suppressHydrationWarning className="flex min-h-screen flex-col font-sans antialiased">
        <div className="site-loader print:hidden" aria-hidden="true">
          <div className="flex flex-col items-center gap-5">
            <span className="site-loader-mark flex size-14 items-center justify-center rounded-panel bg-ink font-display text-xl font-semibold text-canvas">
              {profile.initials}
            </span>
            <span className="h-0.5 w-24 overflow-hidden rounded-full bg-line">
              <span className="site-loader-bar block h-full w-full bg-accent" />
            </span>
          </div>
        </div>
        <a
          href="#main"
          className="sr-only rounded-button bg-ink px-4 py-2 text-canvas focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-5 pt-12 pb-28 sm:px-8 sm:pt-20 print:p-0">
          {children}
        </main>
        <footer className="relative overflow-hidden border-t border-line print:hidden">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-12 sm:px-8">
            <div className="sm:col-span-6">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-chip bg-ink font-display text-sm font-semibold text-canvas">
                  {profile.initials}
                </span>
                <span className="font-semibold tracking-tight">{profile.name}</span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                Built with Next.js and Tailwind CSS. Set in Stack Sans, Geist and Geist Mono.
              </p>
            </div>
            <div className="sm:col-span-3">
              <p className="eyebrow">Pages</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {nav.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className={footerLink}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sm:col-span-3">
              <p className="eyebrow">Elsewhere</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href={`mailto:${profile.email}`} className={footerLink}>
                    <Mail />
                    Email
                  </a>
                </li>
                <li>
                  <Link href="/resume" className={footerLink}>
                    <FileText />
                    Resume
                  </Link>
                </li>
                {profile.links.map((l) => {
                  const Icon = brandIcons[l.icon];
                  return (
                    <li key={l.href}>
                      <a href={l.href} className={footerLink}>
                        <Icon />
                        {l.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 font-mono text-xs text-muted sm:px-8">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
            <p>{profile.location}</p>
          </div>
          <p
            aria-hidden="true"
            className="wordmark display pointer-events-none mt-6 -mb-[0.18em] text-center text-[clamp(3rem,12vw,11rem)] whitespace-nowrap select-none"
          >
            {profile.name}
          </p>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
