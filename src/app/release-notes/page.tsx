import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react";
import { RELEASES_URL, releases } from "../releaseNotes";
import { formatReleaseDate } from "../formatting";
import { ThemeToggle } from "../ThemeToggle";

const pageTitle = "Release Notes";
const pageDescription = "See what is new, improved, and fixed in each release of sqlMate, the free, open-source SQL client for macOS and Windows.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "sqlMate release notes",
    "sqlMate changelog",
    "sqlMate new features",
    "SQL client updates",
  ],
  alternates: {
    canonical: "https://sqlmate.io/release-notes/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    url: "https://sqlmate.io/release-notes/",
    title: `${pageTitle} | sqlMate`,
    description: pageDescription,
    images: [
      {
        url: "/app-icon.png",
        width: 512,
        height: 512,
        alt: "sqlMate app icon",
      },
    ],
  },
  twitter: {
    title: `${pageTitle} | sqlMate`,
    description: pageDescription,
    images: ["/app-icon.png"],
  },
};

const withCode = (text: string) => text.split("`").map((part, index) => index % 2
  ? <code key={index} className="font-mono text-[0.9em] text-foreground break-words">{part}</code>
  : part);

export default function ReleaseNotesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border glass">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/app-icon.svg" alt="sqlMate Logo" width={32} height={32} />
            <span className="font-bold text-xl tracking-tight">sqlMate</span>
          </Link>
          <div className="flex items-center gap-3"><ThemeToggle /><Link href="/" className="inline-flex items-center gap-2 text-text-muted hover:text-foreground transition-colors">
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to home</span>
          </Link></div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-muted border border-accent/20 text-accent text-sm font-medium mb-8">
            <Sparkles size={14} />
            Release Notes
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">What&apos;s new in sqlMate</h1>
          <p className="text-text-secondary text-lg leading-relaxed">
            Installed apps offer each update automatically. You can also{" "}
            <Link href="/#download" className="text-accent hover:text-foreground transition-colors">
              download the latest version
            </Link>.
          </p>
        </div>

        {releases.map(({ version, date, summary, sections }) => (
          <article key={version} id={`v${version}`} className="mt-14" aria-labelledby={`v${version}-title`}>
            <div className="max-w-3xl">
              <h2 id={`v${version}-title`} className="text-3xl font-bold tracking-tight">sqlMate {version}</h2>
              <p className="text-text-muted mt-2"><time dateTime={date}>{formatReleaseDate(date)}</time></p>
              <p className="text-text-secondary leading-relaxed mt-4">{summary}</p>
            </div>

            <div className="space-y-8 mt-8">
              {sections.map(({ title, intro, items, outro }) => (
                <section key={title} className="glass rounded-3xl border border-border p-8 md:p-10">
                  <h3 className="text-2xl font-semibold mb-4">{title}</h3>
                  {intro && <p className="text-text-secondary leading-relaxed mb-5">{withCode(intro)}</p>}
                  <ul className="space-y-5">
                    {items.map((item) => (
                      <li key={item.text}>
                        {item.title && <p className="font-medium text-foreground mb-1">{item.title}</p>}
                        <p className="text-text-secondary leading-relaxed">{withCode(item.text)}</p>
                      </li>
                    ))}
                  </ul>
                  {outro && <p className="text-text-secondary leading-relaxed mt-5">{withCode(outro)}</p>}
                </section>
              ))}
            </div>
          </article>
        ))}

        <section className="glass rounded-3xl border border-border p-8 md:p-10 mt-12">
          <h2 className="text-2xl font-semibold mb-6">Related pages</h2>
          <div className="flex flex-col gap-3 text-text-secondary leading-relaxed md:flex-row md:gap-8">
            <a href={RELEASES_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-foreground transition-colors">
              See all releases on GitHub
              <ExternalLink size={16} />
            </a>
            <Link href="/support" className="text-accent hover:text-foreground transition-colors">
              Get support for sqlMate
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
