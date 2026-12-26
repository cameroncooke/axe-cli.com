import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { APP_STORE_URL, Card, Code, MAC_APP_URL, OtherTools, Section, Step, ToolHero, ToolShell } from "../_components/tool-page"

const TITLE = "AXe for Mac - your Mac, ready wherever you are"
const DESCRIPTION =
  "A menu bar app that keeps your simulators and builds within reach of your iPhone or iPad, and lets Xcode reach a device that has left the house. Turn it on once and leave your desk."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://axe-cli.com/mac",
    images: [{ url: "https://axe-cli.com/home/axe-tour-poster.jpg", width: 1920, height: 1080 }],
  },
}

const NEEDS = "Free and open source. Apple silicon, macOS 14.5 or later."

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Is it free?",
    a: "Yes. It is free and open source, like the rest of AXe. There is no account and nothing to sign up for.",
  },
  {
    q: "Do I need to install the axe command as well?",
    a: (
      <>
        No. The app has AXe inside and updates itself along with it. If you already have <Code>axe</Code> from Homebrew,
        the two get along: they run the same services and see the same paired devices.
      </>
    ),
  },
  {
    q: "Should I use the app or the command line?",
    a: (
      <>
        The app, on a Mac you sit at. The <Code>axe remote</Code> commands, on a Mac with no screen, in a script, or when
        a coding agent sets things up for you. They do the same job, so you can use both. See{" "}
        <Link href="/docs/remote-services">background services</Link>.
      </>
    ),
  },
  {
    q: "Does my project leave my Mac?",
    a: (
      <>
        No. Your project, your simulators and your agent stay on your Mac. Your devices reach it over a connection that
        only devices you have paired can use, encrypted from end to end. See{" "}
        <Link href="/mirror#how-it-connects">how it connects</Link>.
      </>
    ),
  },
  {
    q: "Is it safe to open?",
    a: "It is signed with a Developer ID and notarised by Apple, so macOS opens it like any other app you download. The source is in the AXe repository if you would rather build it.",
  },
  {
    q: "Does it work on an Intel Mac?",
    a: (
      <>
        No. The app, Mirror and Builds need Apple silicon. The <Code>axe</Code> command&apos;s UI automation still runs
        on Intel.
      </>
    ),
  },
]

/**
 * The corner of a Mac's screen: the right-hand end of the menu bar, with AXe's icon in it, and the
 * AXe menu open underneath. The bar is drawn here; the menu is a picture of the real one.
 */
function MenuBarShot() {
  const icon = "h-[15px] w-auto text-black/80"
  return (
    <div
      role="img"
      aria-label="A Mac's menu bar with AXe's icon in it, and the AXe menu open underneath. AXe Server is in use: an iPhone Duo is using an iPhone 17 Pro simulator. Wireless Bridge is in use: Xcode is using the iPhone Duo. Below are recent activity, Pair a Device and Connect to Another Mac."
      className="terminal-glow mx-auto mt-12 w-full max-w-[460px] overflow-hidden rounded-2xl border border-axe-dark-600/60 bg-gradient-to-br from-[#1b3a5c] via-[#27336b] to-[#4a2a6b] text-left"
    >
      <div className="flex h-7 items-center justify-end gap-[14px] bg-white/75 px-3 backdrop-blur" aria-hidden="true">
        {/* AXe: a Mac's screen with a phone in front of it, lit while its menu is open, with a dot for "in use". */}
        <span className="relative flex h-[22px] w-[30px] items-center justify-center rounded-[5px] bg-black/15">
          <svg viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={icon}>
            <path d="M11 11.5H2.5A1.5 1.5 0 0 1 1 10V3a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 15 3v1.5M5 14.5h4.5M7.5 11.5v3" />
            <rect x="13" y="6.5" width="6" height="8.5" rx="1.3" />
          </svg>
          <span className="absolute right-[3px] top-[2px] h-[6px] w-[6px] rounded-full bg-[#30b34d]" />
        </span>
        <svg viewBox="0 0 20 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={icon}>
          <path d="M1.5 5.2a12 12 0 0 1 17 0M4.5 8.4a7.8 7.8 0 0 1 11 0M7.5 11.5a3.6 3.6 0 0 1 5 0" />
        </svg>
        <svg viewBox="0 0 28 13" fill="none" className="h-[12px] w-auto text-black/80">
          <rect x="0.7" y="0.7" width="23.6" height="11.6" rx="3.4" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          <rect x="2.4" y="2.4" width="17" height="8.2" rx="2" fill="currentColor" />
          <path d="M26 4.5v4a2 2 0 0 0 1.3-2 2 2 0 0 0-1.3-2Z" fill="currentColor" fillOpacity="0.5" />
        </svg>
        <svg viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" className={icon}>
          <rect x="1" y="1" width="16" height="5" rx="2.5" />
          <rect x="1" y="8" width="16" height="5" rx="2.5" />
          <circle cx="4" cy="3.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14" cy="10.5" r="1.4" fill="currentColor" stroke="none" />
        </svg>
        <span className="text-[13px] font-medium tracking-tight text-black/85">Tue 9:41</span>
      </div>
      <div className="px-3 pb-6 pt-[5px]">
        <Image
          src="/mac/menu.png"
          alt=""
          width={696}
          height={1020}
          priority
          className="ml-auto h-auto w-full max-w-[348px] drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
        />
      </div>
    </div>
  )
}

function DownloadButton() {
  return (
    <a
      href={MAC_APP_URL}
      className="inline-flex items-center gap-2 rounded-lg bg-axe-cyan-deep px-6 py-3 font-medium text-white transition-all hover:bg-axe-cyan hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16" />
      </svg>
      Download for Mac
    </a>
  )
}

export default function MacPage() {
  return (
    <ToolShell current="mac">
      <ToolHero
        eyebrow="AXe for Mac"
        title={
          <>
            Your Mac, ready
            <br className="hidden sm:block" /> wherever you are.
          </>
        }
      >
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-axe-text-secondary">
          AXe for Mac is a menu bar app that keeps your simulators and builds within reach of your iPhone or iPad. Turn
          it on once and leave your desk: no terminal left open, and no commands to remember.
        </p>
        <div className="mt-8">
          <DownloadButton />
        </div>
        <p className="mt-3 text-sm text-axe-text-muted">{NEEDS}</p>
        <MenuBarShot />
      </ToolHero>

      <Section
        id="what-it-is-for"
        eyebrow="What it is for"
        title="Turn it on and leave it"
        intro="Mirroring a simulator to your phone, installing a build on it and reaching it from Xcode all need something running on your Mac. AXe for Mac is that something, with a switch."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <Card title="It keeps things running">
            It can open when you log in and starts a service again if it stops. The menu says who is connected and what
            they are doing.
          </Card>
          <Card title="Pairing is built in">
            Add an iPhone, an iPad or another Mac from the menu. You pair once, and only devices you have paired can
            connect.
          </Card>
          <Card title="Nothing else to install">
            It has AXe inside and updates itself. If you already use the <Code>axe</Code> command, both run the same
            services.
          </Card>
        </div>
      </Section>

      <Section
        id="another-mac"
        eyebrow="Mac to Mac"
        title="Another Mac's simulators, on this one"
        intro="Open a Mac at home, in the office or in the cloud, and use its simulators from the Mac in front of you, with your own mouse and keyboard. Its builds are there too, ready to send to your phone."
      >
        <div className="terminal-glow overflow-hidden rounded-[14px] border border-axe-dark-600/50 bg-black">
          <Image
            src="/mac/window.jpg"
            alt="AXe for Mac showing another Mac, Studio Mac. Its simulators and builds are listed in a sidebar, an iPhone simulator is live in the middle, and an inspector on the right has Info, Connection and Builds."
            width={1638}
            height={1025}
            className="h-auto w-full"
          />
        </div>
      </Section>

      <Section
        id="developer-vpn"
        eyebrow="Developer VPN · beta"
        title="Xcode reaches your device, wherever it is"
        intro="Turn on Wireless Bridge in AXe for Mac and Developer VPN in AXe Mirror, and Xcode on your Mac can build, run and debug on a phone that has left the house."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="From the Mac at home">
            Your Mac stays on your desk and your phone goes with you. Xcode, or the agent working on that Mac, can still
            put a new build on it and run it.
          </Card>
          <Card title="Made for cloud agents">
            A coding agent on a cloud Mac can build your app and run it on the phone in your hand. A cloud Mac has never
            met your device, so you pair from the phone, once, and the agent takes it from there. On a Mac with nobody at
            it, the <Code>axe</Code> command does what the app does.
          </Card>
        </div>
        <p className="mt-6 text-sm">
          <Link href="/cloud-agents" className="text-axe-cyan hover:text-axe-cyan-light">
            Working with a cloud agent, step by step →
          </Link>
          <span className="mx-3 text-axe-text-muted">·</span>
          <Link href="/mirror#developer-vpn" className="text-axe-cyan hover:text-axe-cyan-light">
            How Developer VPN works →
          </Link>
          <span className="mx-3 text-axe-text-muted">·</span>
          <Link href="/docs/developer-vpn" className="text-axe-cyan hover:text-axe-cyan-light">
            Set it up →
          </Link>
        </p>
      </Section>

      <Section id="get-started" eyebrow="Get started" title="Up in a minute">
        <div className="space-y-12">
          <Step n={1} title="Download it">
            <p>Open AXe.dmg and drag AXe to Applications.</p>
            <div className="mt-5">
              <DownloadButton />
            </div>
          </Step>
          <Step n={2} title="Open it">
            <p>Its icon appears in the menu bar. A short welcome says what each service does, and you choose what to turn on.</p>
          </Step>
          <Step n={3} title="Pair your iPhone or iPad">
            <p>Get AXe Mirror, free on the App Store, and pair it from the menu. That is the only time you pair.</p>
            <div className="mt-5">
              <a href={APP_STORE_URL} className="inline-block transition-opacity hover:opacity-85">
                <Image src="/mirror/app-store-badge.svg" alt="Download AXe Mirror on the App Store" width={180} height={60} className="h-[60px] w-auto" />
              </a>
            </div>
          </Step>
        </div>
        <p className="mt-10 text-sm text-axe-text-muted">
          The{" "}
          <Link href="/docs/axe-for-mac" className="text-axe-cyan hover:text-axe-cyan-light">
            AXe for Mac guide
          </Link>{" "}
          has everything else.
        </p>
      </Section>

      <Section id="faq" eyebrow="Questions" title="Frequently asked questions">
        <div className="divide-y divide-axe-dark-600/40 rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/40">
          {FAQ.map((item) => (
            <details key={item.q} className="group px-5 sm:px-7">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-white marker:hidden [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="shrink-0 text-2xl leading-none text-axe-cyan transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="pb-6 leading-relaxed text-axe-text-secondary [&_a]:text-axe-cyan [&_a:hover]:text-axe-cyan-light">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </Section>

      <section className="border-t border-axe-dark-600/30 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Get AXe for Mac</h2>
          <p className="mt-3 text-axe-text-secondary">{NEEDS}</p>
          <div className="mt-6">
            <DownloadButton />
          </div>
        </div>
      </section>

      <OtherTools />
    </ToolShell>
  )
}
