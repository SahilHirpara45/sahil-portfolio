import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CommandPalette, type PaletteItem } from "@/components/navigation/command-palette";
import { themeScript } from "@/components/ui/theme";
import { getPosts, getProjects } from "@/lib/content";
import { navLinks, site } from "@/lib/site.config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.jobTitle}`,
    template: `%s | ${site.name}`,
  },
  description: site.metaDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [...site.knowsAbout, ...site.roles],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/feed.xml", title: `${site.name} writing` }] },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | ${site.jobTitle}`,
    description: site.metaDescription,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.jobTitle}`,
    description: site.metaDescription,
  },
  robots: { index: true, follow: true },
};

export const ensureStatic = "navigation";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08090a" },
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
  ],
};

async function paletteItems(): Promise<PaletteItem[]> {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return [
    { group: "Pages", label: "Home", href: "/" },
    ...navLinks.map((l) => ({ group: "Pages" as const, label: l.label, href: l.href })),
    { group: "Pages", label: "Resume", href: "/resume" },
    ...projects.map((p) => ({
      group: "Projects" as const,
      label: p.shortTitle,
      hint: p.category,
      href: `/projects/${p.slug}`,
    })),
    ...posts.map((p) => ({
      group: "Writing" as const,
      label: p.title,
      hint: p.category,
      href: `/blog/${p.slug}`,
    })),
    { group: "Actions", label: "Copy email address", hint: site.email, action: "copy-email" },
    { group: "Actions", label: "Download resume (PDF)", action: "resume" },
    { group: "Actions", label: "Toggle light / dark theme", action: "theme" },
  ];
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const items = await paletteItems();
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only z-[60] rounded-lg bg-accent px-4 py-2 font-medium text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
        <CommandPalette items={items} email={site.email} />
      </body>
    </html>
  );
}
