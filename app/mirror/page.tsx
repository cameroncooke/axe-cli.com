import { siteMetadata } from "../_components/site-metadata"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowDown, ChevronRight, Hand, LockKeyhole, MonitorPlay, PackageOpen, PanelsLeftRight, Plus, Radio, Smartphone } from "lucide-react"
import MirrorDemo from "./_components/MirrorDemo"
import s from "./_components/mirror.module.css"
import { ConnectionDiagram, HowItWorksDiagram, PairingDiagram, VisibilityDiagram } from "./_components/diagrams"
import { AppStoreBadge, Card, Code, Section } from "../_components/tool-page"
import { ISSUES_URL, MirrorShell } from "./_components/mirror-page"

const TITLE = "AXe Mirror | Control a simulator from iPhone or iPad"
const DESCRIPTION =
  "Watch and control your Mac’s iOS simulator from iPhone or iPad. Install your own builds or use Developer VPN to debug on your iPhone from Xcode."

export const metadata = siteMetadata("/mirror", TITLE, DESCRIPTION)

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-[2rem] border-4 border-axe-dark-600 bg-black shadow-2xl shadow-black/50">
      <Image src={src} alt={alt} width={598} height={1300} className="h-auto w-full" />
    </div>
  )
}

const FAQ = [
  { q: "Do I need an account?", a: "No. Pair directly with a Mac you trust. AXe Mirror is free." },
  { q: "Can I use Mirror away from home?", a: "Yes. Leave the Mac awake and online with AXe Server running. Connect from your iPhone or iPad over Wi-Fi or mobile data." },
  { q: "Do I need Developer VPN?", a: "Only if you want to use Xcode on a remote Mac with your physical device. Streaming and direct installs work without the VPN." },
  { q: "Can I mirror my Mac desktop or a physical iPhone?", a: "Mirror streams iOS simulators. You can also install a signed build on your device or connect it to Xcode." },
]

function Technical({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <details className={s.technical} id={id}>
      <summary><h2>{title}</h2><Plus /></summary>
      <div>{children}</div>
    </details>
  )
}

export default function MirrorLandingPage() {
  return (
    <MirrorShell>
      <div className={s.page}>
        <section className={s.hero}>
          <div className={s.copy}>
            <p className={s.label}><Smartphone size={20} /> AXe Mirror</p>
            <h1>Your simulator,<br /><span>in your hand.</span></h1>
            <p className={s.body}>
              Use your iPhone or iPad to control a simulator on your Mac, install signed builds or connect your device to remote Xcode.
            </p>
            <div className={s.actions}>
              <AppStoreBadge height={60} />
              <Link href="#get-started">Set up Mirror <ArrowDown size={17} /></Link>
            </div>
            <p className={s.note}>Free for iPhone and iPad. Choose <strong>Try the demo</strong> in the app to start without a Mac.</p>
          </div>
          <MirrorDemo />
        </section>

        <section id="what-it-is-for" className={s.session}>
          <div className={s.center}>
            <p className={s.label}><Radio size={20} /> Simulator streaming</p>
            <h2>Watch your agent.<br /><span>Take a turn.</span></h2>
            <p className={s.body}>Keep your agent’s chat beside AXe Mirror on iPad or iPhone Duo. Try the latest change in the same simulator your agent is using.</p>
            <Link href="/streaming" className={s.link}>Explore simulator streaming <ChevronRight size={18} /></Link>
          </div>
          <div id="features" className={s.features}>
            <div>
              <MonitorPlay />
              <h3>Choose a simulator</h3>
              <p>Open a running simulator or start a new one on the Mac. Copy its ID to share it with your agent.</p>
            </div>
            <div>
              <Hand />
              <h3>Use familiar gestures</h3>
              <p>Tap, swipe or pinch to control the app. Press Home or switch apps from the viewer.</p>
            </div>
            <div>
              <PanelsLeftRight />
              <h3>Fold the Duo</h3>
              <p>Move the simulated hinge with your fingers. Mirror follows the active screen as the Duo opens and closes.</p>
            </div>
          </div>
        </section>

        <section className={s.device}>
          <h2>Run it on <span>your device.</span></h2>
          <div>
            <article id="builds">
              <PackageOpen />
              <h3>Install builds</h3>
              <p>Open Apps on your paired Mac in Mirror. Choose a signed build and tap Install to try it on your iPhone or iPad.</p>
              <Link href="/builds" className={s.link}>Install a build <ChevronRight size={18} /></Link>
            </article>
            <article id="developer-vpn">
              <LockKeyhole />
              <h3>Developer VPN · Beta</h3>
              <p>Connect your iPhone or iPad to Xcode over the internet. Xcode builds your app on the remote Mac, then installs, runs and debugs it directly on your device.</p>
              <Link href="/developer-vpn" className={s.link}>Explore Developer VPN <ChevronRight size={18} /></Link>
            </article>
          </div>
        </section>

        <Section
          id="get-started"
          eyebrow="Get started"
          title="Pair with your Mac."
          intro={<>Use <Link href="/mac" className="text-axe-cyan">AXe for Mac</Link> on your desktop or the <Link href="/cli" className="text-axe-cyan">AXe CLI</Link> on a headless Mac.</>}
        >
          <div className="grid items-center gap-10 md:grid-cols-[1fr_35%]">
            <div className="md:order-last"><Shot src="/mirror/app-pair.jpg" alt="Pair your iPhone with a Mac using a QR code or pairing code." /></div>
            <div className="leading-relaxed text-axe-text-secondary [&_p]:mt-3">
              <h3 className="text-xl font-semibold text-white">1. Start AXe Server</h3>
              <p>In the menu bar, turn on <strong>AXe Server</strong> and choose <strong>Pair a Device</strong>. If you use the CLI, follow the <Link href="/docs/quick-start#connect-from-another-device" className="text-axe-cyan">pairing guide</Link>.</p>
              <h3 className="mt-9 text-xl font-semibold text-white">2. Connect in AXe Mirror</h3>
              <p>Tap <strong>Pair with your Mac</strong>. Scan the QR code or enter the pairing code. Choose your Mac, then open <strong>Simulators</strong> to start streaming.</p>
              <div className="mt-6"><AppStoreBadge /></div>
            </div>
          </div>
        </Section>

        <Technical id="how-it-works" title="How does Mirror work?">
          <p>Your project stays on your Mac. The simulator sends a video stream to your device and receives your touches in return.</p>
          <div className="rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/40 p-4 sm:p-8">
            <HowItWorksDiagram />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Card title="On your Mac">
              <Link href="/mac" className="text-axe-cyan hover:text-axe-cyan-light">
                AXe for Mac
              </Link>{" "}
              sits in the menu bar with a switch for each service, and says who is connected and what they are doing. On a
              Mac with no screen, or in a script, <Code>axe remote</Code> does the same.
            </Card>
            <Card title="Paired once">
              Your Mac shows a code, the app reads it, and the two swap public keys. From then on they recognise each
              other, and nothing else can connect.
            </Card>
            <Card title="On your iPhone or iPad">
              AXe Mirror shows each Mac you have paired. Open one for its simulators and builds. The simulator&apos;s picture
              arrives as video, and your touches go back to it.
            </Card>
          </div>
        </Technical>

        <Technical id="how-it-connects" title="How do the devices connect?">
          <p>The two devices connect directly whenever the networks between them allow it.</p>
          <div className="rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/40 p-4 sm:p-8">
            <ConnectionDiagram />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <Card title="Direct first">
              On the same network, or across the internet when both networks allow it, video and touches travel straight
              between the two devices. Nothing to configure on your router.
            </Card>
            <Card title="A relay when needed">
              Some networks block direct connections. Then the same encrypted traffic passes through a relay run by the AXe
              project in Germany, or a public iroh relay if that one is unavailable.
            </Card>
            <Card title="You can always tell">
              The app shows <strong className="font-medium text-axe-text-primary">Direct</strong> or{" "}
              <strong className="font-medium text-axe-text-primary">Relay</strong> beside the picture, and{" "}
              <Code>axe remote</Code> prints the route it is using.
            </Card>
          </div>
        </Technical>

        <Technical id="privacy" title="What stays private?">
          <p>Only paired devices can connect. Video and touches are encrypted from end to end.</p>
          <div className="rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/40 p-4 sm:p-8">
            <VisibilityDiagram />
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Card title="End-to-end encryption">
              The connection is QUIC, through the open-source iroh library, and is encrypted between your Mac and your
              device. A relay forwards encrypted packets. It sees the two IP addresses and public IDs, and cannot read the
              picture or the touches.
            </Card>
            <Card title="Pairing, not passwords">
              Each side has its own key: your Mac&apos;s is a file only your user can read, and the app&apos;s is in your
              device&apos;s Keychain. Pairing tells each side the other&apos;s public key, and a device that is not paired is
              refused before anything is exchanged.
            </Card>
            <Card title="No accounts, no tracking">
              There is no sign-in, no analytics, no advertising and no tracking. AXe Mirror keeps the list of paired Macs
              and its keys on your device.
            </Card>
            <Card title="Only what you choose to share">
              <Code>axe remote</Code> sends the screen of the simulator you open and the builds you publish, while you run
              it. It never sends your Mac&apos;s screen, your files or your code. The camera is used only to scan the pairing code, and its images stay on the device.
            </Card>
            <Card title="Found nearby, not paired nearby">
              A Mac that is sharing announces its name on your own network, so the app can list it. That is all it
              announces, and being found pairs nothing: the code still does. You can turn it off on the Mac.
            </Card>
            <Card title="A VPN that is only yours">
              Developer VPN is separate from mirroring, with its own keys, and off until you turn it on. It carries
              traffic between your phone and your Mac and nothing else.{" "}
              <Link href="#developer-vpn" className="text-axe-cyan hover:text-axe-cyan-light">
                What it does, exactly
              </Link>
              .
            </Card>
          </div>
          <div className="mt-8 rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/40 p-4 sm:p-8">
            <PairingDiagram />
          </div>
          <p className="mt-6 text-axe-text-secondary">
            The full detail is in the{" "}
            <Link href="/mirror/privacy" className="text-axe-cyan hover:text-axe-cyan-light">
              privacy policy
            </Link>{" "}
            and the{" "}
            <Link href="/docs/mirror#security" className="text-axe-cyan hover:text-axe-cyan-light">
              security section of the documentation
            </Link>
            . Everything is open source, so you can read how it works.
          </p>
        </Technical>

        <Technical id="requirements" title="What do I need?">
          <p>AXe Mirror requires iOS or iPadOS 17.5 or later. The host needs an Apple silicon Mac with macOS 14.5 or later. <Link href="/docs/installation#requirements" className="text-axe-cyan">Check all requirements</Link>.</p>
        </Technical>

        <Section id="faq" eyebrow="Questions" title="Frequently asked questions">
          <div className="divide-y divide-axe-dark-600/60">
            {FAQ.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-white marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="shrink-0 text-2xl leading-none text-axe-cyan transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="pb-6 leading-relaxed text-axe-text-secondary [&_a]:text-axe-cyan [&_a:hover]:text-axe-cyan-light [&_strong]:font-medium [&_strong]:text-axe-text-primary">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-8 text-axe-text-secondary">
            Something else? See{" "}
            <Link href="/mirror/support" className="text-axe-cyan hover:text-axe-cyan-light">
              Support
            </Link>
            , read the{" "}
            <Link href="/docs/mirror" className="text-axe-cyan hover:text-axe-cyan-light">
              documentation
            </Link>
            , or open an issue on the{" "}
            <a href={ISSUES_URL} className="text-axe-cyan hover:text-axe-cyan-light">
              AXe GitHub repository
            </a>
            .
          </p>
        </Section>

      </div>
    </MirrorShell>
  )
}
