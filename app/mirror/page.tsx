import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { ConnectionDiagram, HowItWorksDiagram, PairingDiagram, TunnelDiagram, VisibilityDiagram } from "./_components/diagrams"
import { ToolFilm } from "../_components/media"
import { Card, Code, Command, OtherTools, Section, Step } from "../_components/tool-page"
import { APP_STORE_URL, ISSUES_URL, MAC_APP_URL, MirrorShell } from "./_components/mirror-page"

const TITLE = "AXe Mirror - your iOS Simulator and your builds, on your iPhone or iPad"
const DESCRIPTION =
  "AXe Mirror is a free companion app for AXe. It shows an iOS Simulator running on your Mac on an iPhone or iPad and sends your touches back, so you can watch and steer your coding agent's work from anywhere. It installs your own builds on the device in your hand, and its Developer VPN keeps Xcode connected to that device when you leave home."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://axe-cli.com/mirror",
    images: [{ url: "https://axe-cli.com/mirror/axe-mirror-poster.jpg", width: 1920, height: 1080 }],
  },
}

function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <a href={APP_STORE_URL} className={`inline-block transition-opacity hover:opacity-85 ${className}`}>
      <Image
        src="/mirror/app-store-badge.svg"
        alt="Download AXe Mirror on the App Store"
        width={180}
        height={60}
        className="h-[60px] w-auto"
      />
    </a>
  )
}

function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-[2rem] border-4 border-axe-dark-600 bg-black shadow-2xl shadow-black/50">
      <Image src={src} alt={alt} width={598} height={1300} className="h-auto w-full" />
    </div>
  )
}

/** What `axe remote pair` prints, with a sample code. The code shown was cancelled when it was made. */
function PairingTerminal() {
  return (
    <div className="terminal-glow overflow-hidden rounded-xl border border-axe-dark-600/50 bg-axe-dark-200/80">
      <div className="flex items-center gap-2 border-b border-axe-dark-600/50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]/85" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]/85" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]/85" />
        <span className="ml-2 font-mono text-xs text-axe-text-muted">Terminal</span>
      </div>
      <div className="px-4 py-4 font-mono text-[13px] leading-relaxed text-axe-text-secondary">
        <p className="text-axe-text-primary">
          <span className="text-axe-cyan">❯ </span>axe remote pair
        </p>
        <p className="mt-2">Scan this with the viewer app, or type the code. It works once, for ten minutes.</p>
        <Image
          src="/mirror/pairing-qr.svg"
          alt="A sample pairing QR code. It is an example and cannot be used to pair."
          width={148}
          height={148}
          className="my-4 h-[148px] w-[148px] rounded-md"
        />
        <p className="text-axe-text-primary">Code: 2ANZ6-A88DN</p>
        <p className="mt-2">Waiting for the viewer. Press Ctrl+C to cancel.</p>
        <p className="text-emerald-400">Paired with iPhone Duo.</p>
      </div>
      <p className="border-t border-axe-dark-600/50 px-4 py-2 text-xs text-axe-text-muted">
        A sample. This code was cancelled when it was made, so it pairs nothing.
      </p>
    </div>
  )
}

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Is it free?",
    a: (
      <>
        Yes. The app is free on the App Store, with no purchases and no subscription, and AXe itself is free. Both are
        open source under the GPL version 3, and you can <Link href="/docs/mirror#get-the-app">build the app yourself</Link>{" "}
        if you prefer.
      </>
    ),
  },
  {
    q: "Do I need an account?",
    a: "No. There are no accounts, no sign-in, no analytics, no advertising and no tracking. Pairing is between your Mac and your device and involves nobody else.",
  },
  {
    q: "Does my simulator's screen pass through your servers?",
    a: (
      <>
        Usually not. The two devices connect directly whenever they can. When they cannot, the traffic passes through a
        relay, and it is still encrypted from end to end, so the relay cannot read the picture or your touches. The app
        shows <strong>Direct</strong> or <strong>Relay</strong> so you always know which it is.
      </>
    ),
  },
  {
    q: "Can somebody else connect to my Mac?",
    a: (
      <>
        Only a device you have paired can connect. Pairing needs a code from your Mac, which works once and for ten
        minutes. Any other device is refused before any picture or touch is exchanged. AXe for Mac lists what is paired
        in Settings, and <Code>axe remote devices</Code> and <Code>axe remote unpair</Code> do the same in a terminal.
      </>
    ),
  },
  {
    q: "What exactly does it send from my Mac?",
    a: (
      <>
        The screen of the simulator you open in the app, as video, and the builds you publish with{" "}
        <Code>axe remote build</Code>, and only while <Code>axe remote</Code> is running. It does not send your Mac&apos;s
        screen, your files or your source code, and the touches it receives go to that simulator and nowhere else.
      </>
    ),
  },
  {
    q: "Does it work when I am away from home?",
    a: (
      <>
        Yes, on Wi-Fi or mobile data. Your Mac has to be awake and online with AXe Server on, or <Code>axe remote</Code>{" "}
        running. Nothing on your router needs setting up: there are no ports to open, and mirroring and installing builds
        need no VPN.
      </>
    ),
  },
  {
    q: "Which coding agents does it work with?",
    a: "Any of them. AXe Mirror shows a simulator; it does not care what is driving it. Run Claude Code, Codex or any other agent on your Mac as you normally do, and mirror the simulator it is using. On an iPhone Duo or an iPad you can keep the agent's app on one side and AXe Mirror on the other.",
  },
  {
    q: "Can I try it before installing anything on a Mac?",
    a: (
      <>
        Yes. The app has a <strong>Try the demo</strong> button, which connects to a demo simulator run by the AXe project.
        One visitor can use it at a time.
      </>
    ),
  },
  {
    q: "What do I need?",
    a: (
      <>
        An Apple silicon Mac running macOS 14.5 or later, with <a href={MAC_APP_URL}>AXe for Mac</a> or{" "}
        <Link href="/docs/installation">the <Code>axe</Code> command</Link>, and Xcode&apos;s Simulator. And an iPhone or
        iPad running iOS or iPadOS 17.5 or later. Intel Macs are not supported.
      </>
    ),
  },
  {
    q: "Does it mirror a real iPhone, or my Mac's screen?",
    a: "No. It mirrors iOS Simulators running on your Mac. The Developer VPN goes the other way: it lets Xcode on your Mac reach your real iPhone, to install and debug on it.",
  },
  {
    q: "Do I need the command line?",
    a: (
      <>
        No. <Link href="/mac">AXe for Mac</Link> is a menu bar app with a switch for each service and a Pair a Device
        button. It has its own copy of <Code>axe</Code> inside. The <Code>axe remote</Code> commands do the same things,
        for a Mac with no screen, a script or an agent. See the{" "}
        <Link href="/docs/axe-for-mac">AXe for Mac guide</Link>.
      </>
    ),
  },
  {
    q: "What is the Developer VPN, and do I have to use it?",
    a: (
      <>
        It keeps Xcode connected to your iPhone after it has left your network, so your Mac can still build, run and
        debug on it. It is in beta, it is off until you turn it on for a Mac, and nothing else in the app needs it. If
        you never open it, nothing about your phone changes.
      </>
    ),
  },
  {
    q: "Does the Developer VPN send my browsing through my Mac?",
    a: (
      <>
        No. The tunnel has one route: your Mac&apos;s end of it. It is not your phone&apos;s default route and it does not
        touch your DNS, so Safari, Mail and every other app use the internet exactly as they did before. Nothing of
        yours passes through your Mac or through any server of AXe&apos;s.
      </>
    ),
  },
  {
    q: "Who can reach my phone through the Developer VPN?",
    a: (
      <>
        Only the Mac you paired, and only while you have the VPN on. Pairing swaps public keys: your phone connects to
        that Mac&apos;s key and no other, and the Mac accepts your phone&apos;s key and no other. Anyone else is refused
        before anything is exchanged. Through it, that Mac can do what it can do to your phone on your own Wi-Fi: with
        Xcode&apos;s trust, install apps, read device information and debug your builds. So connect only to a Mac that is
        yours. The <Link href="/docs/developer-vpn#is-it-safe">documentation</Link> sets it out in full.
      </>
    ),
  },
  {
    q: "Is it a VPN service? Is there a company in the middle?",
    a: (
      <>
        No. Nobody runs a VPN server for you. The tunnel is between two devices you own, encrypted from end to end.
        When they cannot connect directly, a relay forwards the encrypted packets, which it cannot read. There is no
        account and nothing to subscribe to.
      </>
    ),
  },
  {
    q: "Can it put my own app on my phone?",
    a: (
      <>
        Yes. <Code>axe remote build</Code> builds your app, signs it for Ad Hoc distribution and offers it in AXe Mirror,
        where you tap Install. The device has to be registered with your Apple developer team, as for any Ad Hoc build.
        See <Link href="/builds">Builds</Link>.
      </>
    ),
  },
  {
    q: "The picture is slow when both are on the same Wi-Fi. Why?",
    a: (
      <>
        macOS may be keeping <Code>axe</Code> off your local network, which sends the traffic through the relay. Allow your
        terminal app in System Settings &gt; Privacy &amp; Security &gt; Local Network. The{" "}
        <Link href="/docs/mirror#local-network-permission">documentation</Link> explains how to tell. A wired connection
        for the Mac helps too.
      </>
    ),
  },
  {
    q: "What does the relay keep?",
    a: (
      <>
        Short-lived operational logs and aggregate counts, such as the number of connections and the volume of traffic.
        It does not keep, and cannot read, video or touches. The <Link href="/mirror/privacy">privacy policy</Link> has the
        details.
      </>
    ),
  },
]

export default function MirrorLandingPage() {
  return (
    <MirrorShell>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-axe-cyan/10 blur-[130px]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-14 lg:pt-20 text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">Free for iPhone and iPad</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Your simulator,
            <br className="hidden sm:block" /> in your hand.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-axe-text-secondary">
            AXe Mirror shows an iOS Simulator running on your Mac on your iPhone or iPad, live, and sends your touches back.
            Leave your Mac and your coding agent working, and watch, touch and steer from anywhere. When the work is ready,
            it installs the real app on the device in your hand.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
            <AppStoreBadge />
            <a href="#get-started" className="text-sm font-medium text-axe-cyan transition-colors hover:text-axe-cyan-light">
              How to set it up ↓
            </a>
          </div>
          <p className="mt-4 text-sm text-axe-text-muted">
            No Mac to hand? The app&apos;s <strong className="font-medium text-axe-text-secondary">Try the demo</strong> button
            needs none.
          </p>

          <div className="terminal-glow mt-12 overflow-hidden rounded-2xl border border-axe-dark-600/50 bg-black">
            <ToolFilm
              name="mirror"
              label="A twenty-five-second film. An iPhone Duo opens a coding agent's app, brings AXe Mirror in beside it and connects to a Mac. The Mac's simulator appears live, and its owner taps through the app in it while the Mac's own simulator follows."
            />
          </div>
          <p className="mt-3 text-sm text-axe-text-muted">
            A real session, recorded on a Mac and an iPhone Duo and shown faster than real time.
          </p>
        </div>
      </section>

      <Section
        id="what-it-is-for"
        eyebrow="What it is for"
        title="Stay with your agent's work when you leave your desk"
        intro="A coding agent can build your app, run it in the Simulator and use it by itself. What it cannot do is show you. AXe Mirror puts that simulator in your hand."
      >
        <div className="grid gap-5 md:grid-cols-3">
          <Card title="Watch it work">
            The simulator&apos;s screen arrives as video at up to 60 frames a second, so you see each tap and each screen as
            your agent gets there.
          </Card>
          <Card title="Touch it yourself">
            Tap, swipe and pinch with one or two fingers, and press Home, the app switcher or Lock. It is the same
            simulator your agent is using, not a copy, so your touches land on your Mac.
          </Card>
          <Card title="Keep directing">
            Say what should change, watch the agent rebuild, and try the result a moment later. It works with any agent
            that runs on your Mac.
          </Card>
        </div>
      </Section>

      <Section
        id="features"
        eyebrow="What it does"
        title="Everything you need to carry on away from your desk"
        intro="One free app, paired once with your Mac."
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Card title="Any simulator on your Mac">
            Choose one from the list, boot one that is shut down, or create a new one from your phone. The app shows its
            ID to copy, so you can tell your agent which one to use.
          </Card>
          <Card title="Beside your agent">
            On an iPhone Duo or an iPad, keep your agent&apos;s app on one half of the screen and AXe Mirror on the other.
            Ask for a change and watch it happen.
          </Card>
          <Card title="Your builds, installed">
            When the simulator looks right, hold the real thing. Your Mac builds the app and signs it for your devices,
            and you tap Install. <Link href="/builds" className="text-axe-cyan hover:text-axe-cyan-light">More on Builds</Link>.
          </Card>
          <Card title="A Duo that folds">
            An iPhone Duo simulator is shown on whichever screen is lit, and you fold it with your fingers. The
            simulator&apos;s hinge follows.
          </Card>
          <Card title="Pairs in a moment">
            The app lists the Macs near you. Choose yours, type the code it shows, and you are paired. Or scan the code.
            You do it once.
          </Card>
          <Card title="Developer VPN, in beta">
            Keeps Xcode connected to your iPhone when you leave home, so your Mac can still install and debug on the
            phone in your pocket. Off until you turn it on.{" "}
            <a href="#developer-vpn" className="text-axe-cyan hover:text-axe-cyan-light">
              How it works
            </a>
            .
          </Card>
        </div>
      </Section>

      <Section
        id="how-it-works"
        eyebrow="How it works"
        title="Your Mac does the work. Your phone is the window."
        intro="Nothing moves to the cloud. Your project, your simulators and your agent stay on your Mac, and the app reaches them over a connection that only your own devices can use."
      >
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
      </Section>

      <Section
        id="get-started"
        eyebrow="Get started"
        title="Set up in three steps"
        intro={
          <>
            You need an Apple silicon Mac with{" "}
            <a href={MAC_APP_URL} className="text-axe-cyan hover:text-axe-cyan-light">
              AXe for Mac
            </a>{" "}
            or the <Link href="/docs/installation" className="text-axe-cyan hover:text-axe-cyan-light">axe command</Link>,
            and an iPhone or iPad. The commands are shown here; the app has a button for each.
          </>
        }
      >
        <div className="space-y-16">
          <Step n={1} title="Get the app" picture={<Shot src="/mirror/app-welcome.jpg" alt="AXe Mirror's first screen: three steps, a Pair with your Mac button and a Try the demo button." />}>
            <p>AXe Mirror is free on the App Store for iPhone and iPad.</p>
            <div className="mt-5">
              <AppStoreBadge />
            </div>
            <p className="text-sm text-axe-text-muted">
              Prefer to build it? The source is in the AXe repository, and the{" "}
              <Link href="/docs/mirror#get-the-app" className="text-axe-cyan hover:text-axe-cyan-light">
                documentation
              </Link>{" "}
              has the steps.
            </p>
          </Step>

          <Step n={2} title="Pair it with your Mac, once" picture={<PairingTerminal />}>
            <p>
              In AXe for Mac, choose <strong className="font-medium text-axe-text-primary">Pair a Device</strong>. Or run the
              pairing command. Either shows a QR code and a ten-character code.
            </p>
            <Command>axe remote pair</Command>
            <p>
              In the app, tap <strong className="font-medium text-axe-text-primary">Pair with your Mac</strong> and scan the QR
              code, or type the code. On the same Wi-Fi, the app also lists the Macs near you: choose yours and type the
              code it shows. A code works once, and for ten minutes. After that your device stays paired until you remove
              it.
            </p>
          </Step>

          <Step n={3} title="Mirror a simulator" picture={<Shot src="/mirror/app-stream.jpg" alt="AXe Mirror showing a simulator live, with Home, app switcher and Lock buttons." />}>
            <p>
              Turn on <strong className="font-medium text-axe-text-primary">AXe Server</strong> in AXe for Mac, or start the
              host in a terminal. Then tap your Mac&apos;s name in the app and choose a simulator.
            </p>
            <Command>axe remote</Command>
            <p>
              To show one simulator only, such as the one your agent uses, run{" "}
              <Code>{'axe remote mirror --udid "$UDID"'}</Code> instead. <Code>Ctrl+C</Code> stops hosting, and{" "}
              <Code>axe remote service start server</Code> leaves it running in the background.
            </p>
          </Step>
        </div>
      </Section>

      <Section
        id="builds"
        eyebrow="Then hold it"
        title="When it looks right, install the real app"
        intro="A simulator shows you that the app works. Holding it tells you how it feels. AXe Mirror also installs your own builds, straight from your Mac."
      >
        <Link
          href="/builds"
          className="card-glow group block rounded-xl border border-axe-dark-600/50 bg-axe-dark-200/50 p-6 transition-colors hover:border-axe-cyan/40"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-axe-cyan">Builds</p>
          <p className="mt-2 text-xl font-semibold text-white">The real app, on your phone.</p>
          <p className="mt-2 leading-relaxed text-axe-text-secondary">
            One command builds your app and signs it for your devices. It appears in AXe Mirror, and you tap Install.
          </p>
          <p className="mt-3 text-sm text-axe-cyan group-hover:text-axe-cyan-light">How Builds works →</p>
        </Link>
      </Section>

      <Section
        id="developer-vpn"
        eyebrow="Developer VPN · beta"
        title="Leave the house. Xcode comes with you."
        intro="Xcode can build, run and debug on your iPhone without a cable, but only while the phone is on your Mac's network. Developer VPN keeps that connection when you walk out of the door, so the Mac at home can still put a new build on the phone in your pocket."
      >
        <div className="rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/40 p-4 sm:p-8">
          <TunnelDiagram />
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <Card title="1. Turn on the bridge">
            On your Mac, turn on Wireless Bridge in AXe for Mac. On a Mac with nobody at it, one command does the
            same.
          </Card>
          <Card title="2. Connect the VPN">
            In AXe Mirror, connect to your Mac, then tap Developer VPN and Connect VPN. iOS asks you first, the first time.
          </Card>
          <Card title="3. Go">
            When the app says Xcode is connected, leave. On another Wi-Fi or on mobile data, the phone stays in
            Xcode&apos;s list of devices. A Mac that has never met your phone is paired from the phone, once.
          </Card>
        </div>
        <p className="mt-6 text-sm">
          <Link href="/cloud-agents" className="text-axe-cyan hover:text-axe-cyan-light">
            Using it with an agent on a cloud Mac, step by step →
          </Link>
        </p>

        <h3 className="mt-14 text-2xl font-bold tracking-tight text-white">Is it safe to turn on?</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-axe-text-secondary">
          A VPN is a serious thing to switch on, and you should know exactly what this one does. It is not a VPN
          service. It is a private line between two devices you own.
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Card title="It carries one thing">
            The tunnel has a single route: your Mac&apos;s end of it. It is not your phone&apos;s default route and it does not
            touch your DNS. Your browsing, your mail and every other app go out exactly as before, and never through
            your Mac.
          </Card>
          <Card title="Only your Mac is at the other end">
            Pairing swaps public keys. Your phone connects to that Mac&apos;s key and no other, and the Mac accepts your
            phone&apos;s key and no other. There is no password to guess and no account to break into.
          </Card>
          <Card title="Nobody in the middle">
            It is encrypted from end to end, with keys of its own. No company runs a server for it. A relay, when one is
            needed, forwards packets it cannot read.
          </Card>
          <Card title="Off until you say so">
            Pairing does not start it and mirroring does not start it. iOS asks before the configuration is added. You
            can disconnect in the app or in Settings at any time, and Forget This Mac removes it.
          </Card>
          <Card title="Xcode still has to be trusted">
            The tunnel gives Xcode a path to your phone, not permission. Your phone must trust that Mac, as it does
            when you plug it in. With a Mac it has never met, that is Apple&apos;s own pairing, done from your phone
            with its passcode and a code.
          </Card>
          <Card title="What your Mac can then do">
            What it can do on your own Wi-Fi: with that trust, install apps, read device information and debug your
            builds. So connect only to a Mac that is yours.
          </Card>
        </div>
        <p className="mt-6 text-axe-text-secondary">
          It is a beta. It serves one iPhone at a time, and on mobile data alone a connection that drops needs a
          Wi-Fi network, any one, to start again. iOS runs one VPN at a time, so connecting it can
          disconnect another. The{" "}
          <Link href="/docs/developer-vpn" className="text-axe-cyan hover:text-axe-cyan-light">
            Developer VPN guide
          </Link>{" "}
          has the steps and the limits.
        </p>
      </Section>

      <Section
        id="how-it-connects"
        eyebrow="How it connects"
        title="Straight from your Mac to your device"
        intro="There is no cloud service in the middle holding your screen. The two devices find each other and talk directly whenever the networks between them allow it."
      >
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
      </Section>

      <Section
        id="privacy"
        eyebrow="Privacy and security"
        title="Encrypted from end to end, and only for devices you paired"
        intro="AXe Mirror was built so that the people running it never see what you are working on."
      >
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
            There is no sign-in, no analytics, no advertising and no tracking. The app stores the list of Macs you paired
            and its own key, on your device, and nothing else.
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
            <a href="#developer-vpn" className="text-axe-cyan hover:text-axe-cyan-light">
              What it does, exactly
            </a>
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
      </Section>

      <Section id="requirements" eyebrow="What you need" title="Requirements">
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="On your Mac">
            Apple silicon and macOS 14.5 or later, with Xcode&apos;s Simulator and either{" "}
            <a href={MAC_APP_URL} className="text-axe-cyan hover:text-axe-cyan-light">
              AXe for Mac
            </a>
            , a menu bar app, or the{" "}
            <Link href="/docs/installation" className="text-axe-cyan hover:text-axe-cyan-light">
              axe command
            </Link>
            , 2.2 or later. Both are free, and they work together.
            <Command>brew install cameroncooke/axe/axe</Command>
          </Card>
          <Card title="On your iPhone or iPad">
            iOS or iPadOS 17.5 or later, with the AXe Mirror app. On an iPhone Duo or an iPad it runs beside your
            agent&apos;s app in split screen. Developer VPN needs version 1.3 of the app.
            <div className="mt-4">
              <AppStoreBadge />
            </div>
          </Card>
        </div>
      </Section>

      <Section id="faq" eyebrow="Questions" title="Frequently asked questions">
        <div className="divide-y divide-axe-dark-600/40 rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/40">
          {FAQ.map((item) => (
            <details key={item.q} className="group px-5 sm:px-7">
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

      <section className="border-t border-axe-dark-600/30 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Get AXe Mirror</h2>
          <p className="mt-3 text-axe-text-secondary">Free for iPhone and iPad. No account.</p>
          <div className="mt-6">
            <AppStoreBadge />
          </div>
        </div>
      </section>
      <OtherTools current="mirror" />
    </MirrorShell>
  )
}
