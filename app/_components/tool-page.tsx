import { ArrowRight } from "lucide-react"
import SiteHeader from "./site-header"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

export const APP_STORE_URL = "https://apps.apple.com/app/id6836545597"
export const ISSUES_URL = "https://github.com/cameroncooke/AXe/issues"
export const MAC_APP_URL = "https://github.com/cameroncooke/AXe/releases/latest/download/AXe.dmg"

export function AppStoreBadge({ height = 52 }: { height?: number }) {
  return (
    <a href={APP_STORE_URL} className="inline-flex w-fit transition-opacity hover:opacity-85">
      <Image
        src="/mirror/app-store-badge.svg"
        alt="Download AXe Mirror on the App Store"
        width={height * 3}
        height={height}
        className="max-w-full"
      />
    </a>
  )
}

const features = [
  { id: "automation", label: "Device control", href: "/automation", summary: "Use the CLI with agents, scripts and CI/CD." },
  { id: "streaming", label: "Simulator streaming", href: "/streaming", summary: "Control a remote simulator from a Mac, iPhone or iPad." },
  { id: "builds", label: "Install builds", href: "/builds", summary: "Install signed builds directly from your Mac." },
  { id: "developer-vpn", label: "Developer VPN", href: "/developer-vpn", summary: "Debug apps on your device with Xcode over the internet." },
] as const

const tools = [
  { id: "cli", label: "AXe CLI", href: "/cli", summary: "Command line for developers and agents." },
  { id: "mac", label: "AXe for Mac", href: "/mac", summary: "Menu bar controls and simulator viewer." },
  { id: "mirror", label: "AXe Mirror", href: "/mirror", summary: "The client for iPhone and iPad." },
] as const

export const navigation = [
  { label: "Features", items: features },
  { label: "Tools", items: tools },
] as const

type ToolID = (typeof features)[number]["id"] | (typeof tools)[number]["id"]

/** The header and footer the tool pages share. The page lays out its own content. */
export function ToolShell({ children }: { current?: ToolID; children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-axe-dark-100 text-axe-text-primary">
      <SiteHeader groups={navigation} />

      <main className="flex-1">{children}</main>

      <footer className="border-t border-axe-dark-600/30 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1">
              <Image src="/icon.png" alt="AXe" width={20} height={20} className="w-5 h-5 rounded icon-glow" />
              <Image src="/axe-text.png" alt="AXe" width={791} height={315} className="h-5 w-auto" />
              <span className="text-sm text-axe-text-muted ml-2">&copy; {new Date().getFullYear()} Cameron Cooke</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link href="/mirror/support" className="text-sm text-axe-text-muted hover:text-axe-cyan transition-colors">
                Support
              </Link>
              <Link href="/mirror/privacy" className="text-sm text-axe-text-muted hover:text-axe-cyan transition-colors">
                Privacy
              </Link>
              <Link href="/docs" className="text-sm text-axe-text-muted hover:text-axe-cyan transition-colors">
                Docs
              </Link>
              <a
                href="https://github.com/cameroncooke/AXe"
                className="text-sm text-axe-text-muted hover:text-axe-cyan transition-colors"
              >
                GitHub
              </a>
            </div>
          </div>
          <p className="mt-6 text-center sm:text-left text-xs text-axe-text-muted">
            AXe is an independent open-source project and is not affiliated with Deque Systems or its axe® accessibility
            products.
          </p>
        </div>
      </footer>
    </div>
  )
}

/** The top of a tool page: the tool's name, what it gives you in one line, and a paragraph. */
export function ToolHero({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-axe-cyan/10 blur-[130px]" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-20 text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">{eyebrow}</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">{title}</h1>
        {children}
      </div>
    </section>
  )
}

export function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow?: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-axe-dark-600/30 py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {eyebrow ? <p className="mb-3 text-base font-semibold text-axe-cyan">{eyebrow}</p> : null}
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{title}</h2>
        {intro ? <p className="mt-4 max-w-3xl text-lg leading-relaxed text-axe-text-secondary">{intro}</p> : null}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="card-glow rounded-xl border border-axe-dark-600/50 bg-axe-dark-200/50 p-6">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="mt-2 leading-relaxed text-axe-text-secondary">{children}</div>
    </div>
  )
}

export function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded border border-axe-dark-600/50 bg-axe-dark-300 px-1.5 py-0.5 font-mono text-[0.88em] text-axe-text-primary">
      {children}
    </code>
  )
}

export function Command({ children }: { children: string }) {
  return (
    <div className="terminal-glow mt-4 overflow-x-auto rounded-lg border border-axe-dark-600/50 bg-axe-dark-200/80 px-4 py-3 font-mono text-sm text-axe-text-primary">
      <span className="select-none text-axe-cyan">❯ </span>
      {children}
    </div>
  )
}

/** A numbered step: words on one side and a picture, if there is one, on the other. */
export function Step({ n, title, children, picture }: { n: number; title: string; children: ReactNode; picture?: ReactNode }) {
  return (
    <div className={picture ? "grid items-center gap-8 md:grid-cols-[1fr_300px] md:gap-12" : ""}>
      <div>
        <div className="flex items-center gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-axe-cyan/60 bg-axe-dark-200 text-lg font-semibold text-axe-cyan">
            {n}
          </span>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
        </div>
        <div className="mt-4 leading-relaxed text-axe-text-secondary [&_p]:mt-3">{children}</div>
      </div>
      {picture ? <div>{picture}</div> : null}
    </div>
  )
}

/** Continue to one related capability without repeating the main navigation. */
export function OtherTools({ current }: { current?: ToolID }) {
  const next = current === "automation" || current === "mac" ? "streaming"
    : current === "streaming" || current === "mirror" ? "builds"
    : current === "builds" ? "developer-vpn" : "automation"
  const feature = features.find(item => item.id === next)!
  return (
    <div className="border-t border-white/10">
      <Link className="group mx-auto flex max-w-5xl items-center justify-between gap-6 px-6 py-10 sm:py-14" href={feature.href}>
        <div>
          <p className="text-sm font-medium text-cyan-300">Explore next</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">{feature.label}</h2>
          <p className="mt-2 text-[#adbbd1]">{feature.summary}</p>
        </div>
        <ArrowRight className="shrink-0 text-cyan-300 transition-transform motion-safe:group-hover:translate-x-2" />
      </Link>
    </div>
  )
}
