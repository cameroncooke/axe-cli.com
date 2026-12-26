import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { APP_STORE_URL, Code, OtherTools, ToolShell } from "../_components/tool-page"
import { CountUp, HeroDevice, Reveal, Story, type ChapterData, type Scene } from "./story"

export const metadata: Metadata = {
  title: "AXe with cloud agents - your agent builds it, your phone proves it",
  description:
    "An agent on a cloud Mac adds a feature to your app. Watch it work in its simulator from your phone, try it yourself, then pair your real iPhone with that Mac from anywhere so the agent can test on it.",
  alternates: { canonical: "https://www.axe-cli.com/cloud-agents" },
  openGraph: {
    title: "AXe with cloud agents",
    description: "Your agent builds it on a cloud Mac. Your phone proves it: watch its simulator, try it, and let it test on your real device.",
    url: "https://www.axe-cli.com/cloud-agents",
  },
}

const ASK = "Add ticket scanning. A Scan ticket button on the trips list opens the camera, and when it sees the QR code on a ticket it books that trip and opens its page. Test it."

const STREAM = "Screen recording · cloud simulator in AXe Mirror"
const DUO = "Screen recording · iPhone Duo, 26 December"
const STAGED = "Recreated in a simulator"

const HERO: Scene = {
  clip: "agent",
  ratio: 0.58,
  source: STREAM,
  real: true,
  chat: [
    { who: "you", text: ASK },
    { who: "agent", text: "Adding a Scan ticket button and a camera scanner that books the matching trip." },
    { who: "did", text: "Rebuild and reopen Trips on simulator" },
    { who: "did", text: "Tap Scan ticket on the list" },
    { who: "did", text: "Open Lisbon to confirm list still works" },
  ],
}

/** The first half: everything that happens in the cloud Mac's simulator. */
const IN_THE_SIMULATOR: ChapterData[] = [
  {
    kicker: "Ask",
    title: "Say what you want.",
    body: "Your agent has a Mac of its own in the cloud, with Xcode and your repo on it. Ask for a feature the way you would ask a colleague.",
    scene: {
      clip: "before",
      ratio: 0.58,
      source: STREAM,
      real: true,
      chat: [
        { who: "you", text: ASK },
        { who: "agent", text: "Opening the trips list to see how the app is laid out before adding ticket scan." },
      ],
    },
  },
  {
    kicker: "Watch",
    title: "Watch it work.",
    body: "It writes the code, rebuilds, and taps through the new feature in its simulator. Every tap shows up live on your phone, in AXe Mirror.",
    stat: { value: "1 min", label: "from asking to a tested feature, in the run on this page" },
    scene: {
      clip: "agent",
      ratio: 0.58,
      source: STREAM,
      real: true,
      chat: [
        { who: "agent", text: "Adding a Scan ticket button and a camera scanner that books the matching trip." },
        { who: "did", text: "Rebuild and reopen Trips on simulator" },
        { who: "did", text: "Tap Scan ticket on the list" },
        { who: "did", text: "Open Lisbon to confirm list still works" },
        { who: "did", text: "Return to the trips list" },
      ],
    },
  },
  {
    kicker: "Try",
    title: "Then reach in.",
    body: "The simulator on your screen is live. Tap it, scroll it, type into it, and see whether the feature feels right before the agent goes any further.",
    scene: {
      clip: "try",
      ratio: 0.58,
      source: STREAM,
      real: true,
      chat: [
        { who: "did", text: "4 files changed, 167 additions" },
        { who: "agent", text: "Scan ticket is on the trips list and opens a sheet that says the camera is needed on an iPhone, then Cancel returns to the list." },
      ],
    },
  },
  {
    kicker: "The catch",
    title: "A simulator has no camera.",
    body: "Or NFC, or a real motion sensor, or your actual network. The agent knows where its simulator stops, tests everything up to that line, and tells you what’s left.",
    scene: {
      clip: "needs-phone",
      ratio: 0.58,
      source: STREAM,
      real: true,
      chat: [
        { who: "agent", text: "Scanning a ticket QR code to book Lisbon, Kyoto or Reykjavik and open that trip’s page needs the iPhone camera, and you can pair it from AXe Mirror." },
      ],
    },
  },
]

/** The second half: the same agent, on the phone in your hand. */
const ON_YOUR_PHONE: ChapterData[] = [
  {
    kicker: "Pair",
    title: "One code.",
    body: "The agent starts pairing and reads you a code. Type it into AXe Mirror. That’s the whole introduction between your phone and a Mac you’ve never seen.",
    scene: {
      clip: "pair",
      ratio: 0.7,
      source: DUO,
      real: true,
      chat: [
        { who: "did", text: "axe remote pair" },
        { who: "agent", text: "PAIRING CODE: QM5VJ-G5H5Q" },
      ],
    },
  },
  {
    kicker: "Connect",
    title: "One switch.",
    body: "Developer VPN puts your phone and that Mac on a private, encrypted line. Only traffic for that Mac uses it. Everything else on your phone carries on as before.",
    scene: {
      clip: "vpn",
      ratio: 0.7,
      source: DUO,
      real: true,
      chat: [
        { who: "did", text: "axe remote service start bridge" },
        { who: "did", text: "Wireless Bridge running on this Mac" },
      ],
    },
  },
  {
    kicker: "Trust",
    title: "Xcode pairs. No cable.",
    body: "iOS asks for six digits, as it would beside a Mac on your desk. AXe Mirror shows them. Type them in and the cloud Mac’s Xcode trusts your phone, from wherever you happen to be.",
    scene: { clip: "xcode-pair", ratio: 1.42, wide: true, source: "Screen recording · Settings beside AXe Mirror on an iPhone Duo", real: true },
  },
  {
    kicker: "Go",
    title: "Now go anywhere.",
    body: "Xcode on the cloud Mac can build to, run on and debug your phone. Walk out of the door and it stays connected over mobile data.",
    stat: { value: "85 s", label: "from VPN on to Xcode connected, on a first-ever pairing" },
    scene: {
      clip: "xcode-connected",
      ratio: 0.7,
      source: DUO,
      real: true,
      chat: [
        { who: "did", text: "Paired with Xcode" },
        { who: "did", text: "Xcode connected to your iPhone" },
      ],
    },
  },
  {
    kicker: "Test",
    title: "It tests on your phone.",
    body: "The agent installs the build and drives your real iPhone by touch, with the same commands it used on the simulator. The camera opens. That much it can check itself.",
    scene: {
      clip: "phone-agent",
      ratio: 0.49,
      source: STAGED,
      real: false,
      chat: [
        { who: "did", text: "Built and installed on your iPhone" },
        { who: "did", text: "Opened Trips" },
        { who: "did", text: "Tapped Scan ticket: the camera is live" },
        { who: "agent", text: "It’s on your iPhone and the camera opens. Point it at a ticket." },
      ],
    },
  },
  {
    kicker: "Your turn",
    title: "Point. Booked.",
    body: "The one thing no simulator could tell you, checked in your own hand a few minutes after you asked for it.",
    scene: {
      clip: "phone-you",
      ratio: 0.49,
      source: STAGED,
      real: false,
      chat: [
        { who: "agent", text: "It’s on your iPhone and the camera opens. Point it at a ticket." },
        { who: "you", text: "Scanned the Lisbon ticket. Booked first time." },
      ],
    },
  },
]

/** What the agent runs on the cloud Mac: a command, and what it is for. */
function Terminal({ lines }: { lines: [command: string, note: string][] }) {
  return (
    <div className="terminal-glow overflow-hidden rounded-xl border border-axe-dark-600/50 bg-axe-dark-200/80 text-left">
      <div className="flex items-center gap-2 border-b border-axe-dark-600/50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]/85" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]/85" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]/85" />
        <span className="ml-2 font-mono text-xs text-axe-text-muted">The agent, on the cloud Mac</span>
      </div>
      <div className="space-y-3 px-4 py-4 font-mono text-[13px] leading-relaxed">
        {lines.map(([command, note]) => (
          <div key={command}>
            <p className="overflow-x-auto whitespace-nowrap text-axe-text-primary">
              <span className="select-none text-axe-cyan">❯ </span>
              {command}
            </p>
            <p className="text-axe-text-muted"># {note}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/** Your phone, the encrypted line, and the Mac in the cloud, with traffic moving along it. */
function Route() {
  return (
    <svg viewBox="0 0 900 230" className="mx-auto mt-14 w-full max-w-4xl" role="img" aria-label="Your iPhone on any network, joined to a cloud Mac by an encrypted line">
      <defs>
        <linearGradient id="ca-line" x1="0" x2="1">
          <stop offset="0" stopColor="#00e5ff" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#00e5ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#00e5ff" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path id="ca-path" d="M150 110 C 300 30, 600 190, 750 110" fill="none" stroke="url(#ca-line)" strokeWidth="2" className="ca-dash" />
      {[0, 1.3, 2.6].map((begin) => (
        <circle key={begin} r="4" fill="#00e5ff">
          <animateMotion dur="3.9s" begin={`${begin}s`} repeatCount="indefinite">
            <mpath href="#ca-path" />
          </animateMotion>
        </circle>
      ))}
      {[0.6, 2].map((begin) => (
        <circle key={begin} r="3" fill="#ffffff" opacity="0.7">
          <animateMotion dur="3.9s" begin={`${begin}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1">
            <mpath href="#ca-path" />
          </animateMotion>
        </circle>
      ))}
      {/* The phone */}
      <rect x="92" y="48" width="64" height="124" rx="14" fill="#0a0e13" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="112" y="56" width="24" height="6" rx="3" fill="#ffffff" fillOpacity="0.3" />
      <rect x="102" y="76" width="44" height="22" rx="5" fill="#f59e3c" />
      <rect x="102" y="103" width="44" height="22" rx="5" fill="#c86bb0" />
      <rect x="102" y="130" width="44" height="22" rx="5" fill="#2f8fb5" />
      <text x="124" y="200" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="600">Your iPhone</text>
      <text x="124" y="220" textAnchor="middle" fill="#8b98a8" fontSize="12">Wi-Fi, 5G, anywhere</text>
      {/* The lock in the middle */}
      <circle cx="450" cy="110" r="30" fill="#0a0e13" stroke="#00e5ff" strokeOpacity="0.6" strokeWidth="2" className="ca-glow" />
      <rect x="438" y="106" width="24" height="18" rx="4" fill="#00e5ff" />
      <path d="M443 106 v-6 a7 7 0 0 1 14 0 v6" fill="none" stroke="#00e5ff" strokeWidth="3" />
      <text x="450" y="170" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="600">Encrypted end to end</text>
      <text x="450" y="190" textAnchor="middle" fill="#8b98a8" fontSize="12">direct, or through a relay that cannot read it</text>
      {/* The Mac in its cloud */}
      <path d="M716 150 a34 34 0 0 1 6 -67 a44 44 0 0 1 84 8 a30 30 0 0 1 -4 59 z" fill="#0a0e13" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2" />
      <rect x="738" y="98" width="52" height="34" rx="4" fill="none" stroke="#00e5ff" strokeWidth="2" />
      <path d="M730 138 h68" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
      <text x="764" y="200" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="600">Cloud Mac</text>
      <text x="764" y="220" textAnchor="middle" fill="#8b98a8" fontSize="12">Xcode and your agent</text>
    </svg>
  )
}

function Big({ children }: { children: ReactNode }) {
  return <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">{children}</h2>
}

const KNOW: { title: string; body: ReactNode }[] = [
  {
    title: "Signing is still yours to set up",
    body: (
      <>
        To build for a real device the cloud Mac needs your signing, as any build machine does: a certificate and profile, or automatic signing with an App Store Connect key. In our run the app was signed on another Mac and installed from the
        cloud one.
      </>
    ),
  },
  {
    title: "Some cloud Macs sleep between turns",
    body: (
      <>
        If the machine is paused when the agent goes idle, AXe&apos;s services stop with it. Both restart themselves if they crash, but not after the Mac restarts: have the agent run the two <Code>start</Code> commands again.
      </>
    ),
  },
  {
    title: "Wi-Fi when Xcode first connects",
    body: <>iOS lets Xcode start a connection only while the device is on a Wi-Fi network. Any will do, a hotspot included. Once connected it holds on mobile data.</>,
  },
  {
    title: "Keep the device unlocked",
    body: <>AXe drives a real device as it does a simulator, but it never unlocks one. Developer Mode has to be on.</>,
  },
  {
    title: "One device at a time, and a beta",
    body: <>Developer VPN serves one device per Mac for now. Watching and using simulators has no such limit and never needs the VPN.</>,
  },
  {
    title: "What you need",
    body: <>An Apple silicon cloud Mac with Xcode 27 or later and AXe 2.4, and AXe Mirror 1.3 on an iPhone or iPad. All of it is free.</>,
  },
]


const FAQ = [
  {
    q: "Which agents does this work with?",
    a: "Any agent that can run shell commands on a Mac. AXe is a command-line tool, and axe init installs a skill that teaches an agent its commands.",
  },
  {
    q: "Does my screen or my app go through AXe's servers?",
    a: "The connection is encrypted between your device and the Mac. It is direct when the two networks allow it. When they do not, AXe's relay forwards the encrypted packets and cannot read them.",
  },
  {
    q: "Do I need AXe for Mac?",
    a: "No. AXe for Mac is for a Mac with a screen, such as the one on your desk. A cloud Mac uses the same services from the command line.",
  },
  {
    q: "Is pairing my phone with a cloud Mac safe?",
    a: "The pairing with Xcode is Apple's own, the same one a cable does. AXe carries it through the VPN and adds nothing: it keeps no pairing record and never sees a key. The VPN carries traffic to that one Mac and nothing else on your phone goes through it.",
  },
]


export default function CloudAgentsPage() {
  return (
    <ToolShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
      }) }} />
      <style>{`
        @keyframes ca-in { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
        .ca-in { animation: ca-in .55s cubic-bezier(.2,.7,.2,1) both }
        @keyframes ca-dash { to { stroke-dashoffset: -24 } }
        .ca-dash { stroke-dasharray: 3 9; stroke-linecap: round; animation: ca-dash 1.4s linear infinite }
        @keyframes ca-glow { 0%, 100% { filter: drop-shadow(0 0 4px rgba(0,229,255,.35)) } 50% { filter: drop-shadow(0 0 16px rgba(0,229,255,.8)) } }
        .ca-glow { animation: ca-glow 2.6s ease-in-out infinite }
        @media (prefers-reduced-motion: reduce) { .ca-in, .ca-dash, .ca-glow { animation: none } .ca-reveal { opacity: 1 !important; transform: none !important } }
      `}</style>
      <noscript>
        <style>{`.ca-reveal { opacity: 1 !important; transform: none !important }`}</style>
      </noscript>

      {/* The opening: the claim, and the thing itself. */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-axe-cyan/10 blur-[150px]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 lg:px-8 lg:pt-24">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">AXe with cloud agents</p>
          <h1 className="text-5xl font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Your agent builds it.
            <br />
            <span className="text-axe-cyan">Your phone proves it.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-axe-text-secondary sm:text-xl">
            An agent on a cloud Mac adds a feature to your app. You watch it work, try it yourself, and when it needs a real iPhone, yours is one code away.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a href={APP_STORE_URL} className="rounded-full bg-axe-cyan px-6 py-3 text-sm font-semibold text-axe-dark-100 transition hover:brightness-110">
              Get AXe Mirror
            </a>
            <a href="#set-up" className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/40">
              Set it up
            </a>
          </div>
          <div className="mx-auto mt-16 max-w-4xl">
            <HeroDevice scene={HERO} />
          </div>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-axe-text-muted">Grok Build on a cloud Mac, adding ticket scanning to a travel app. Real time.</p>
        </div>
      </section>

      {/* Half one: in the simulator. */}
      <section className="border-t border-axe-dark-600/30 pt-20 lg:pt-28">
        <Reveal className="px-4 text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">Part one</p>
          <Big>It works on a Mac you never see.</Big>
        </Reveal>
        <Story chapters={IN_THE_SIMULATOR} />
      </section>

      {/* The turn. */}
      <section className="relative overflow-hidden border-t border-axe-dark-600/30 py-24 lg:py-36">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-axe-cyan/[0.07] blur-[140px]" />
        <Reveal className="relative px-4 text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">Part two</p>
          <Big>
            The Mac is in a data centre.
            <br />
            Your phone is in your pocket.
          </Big>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-axe-text-secondary">One code joins them, on any network, with no cable and no shared Wi-Fi.</p>
          <Route />
        </Reveal>
      </section>

      {/* Half two: on your phone. */}
      <section className="border-t border-axe-dark-600/30">
        <Story chapters={ON_YOUR_PHONE} from={IN_THE_SIMULATOR.length + 1} />
      </section>

      {/* What we measured, and what on this page is not a recording. */}
      <section id="we-ran-it" className="scroll-mt-24 border-t border-axe-dark-600/30 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">We ran it</p>
            <Big>On a real cloud Mac, with a real phone.</Big>
          </Reveal>
          <div className="mt-14 grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                [<CountUp key="a" to={1} suffix=" min" />, "for Grok Build to add ticket scanning and test it in its simulator"],
                [<CountUp key="b" to={85} suffix=" s" />, "from Developer VPN on to Xcode connected, the first time the two had met"],
                [<CountUp key="c" to={0} />, "cables, shared networks or accounts between the phone and the Mac"],
                [<><span className="text-axe-text-muted">~</span><CountUp to={5} suffix=" s" /></>, "a tap on the real phone from the cloud. It’s not quick yet"],
              ] as [ReactNode, string][]
            ).map(([figure, label], index) => (
              <Reveal key={label} delay={index * 90}>
                <p className="text-5xl font-bold tracking-tight text-white lg:text-6xl">{figure}</p>
                <p className="mx-auto mt-3 max-w-[15rem] text-sm leading-relaxed text-axe-text-secondary">{label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-16 grid max-w-5xl items-center gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <Image src="/cloud-agents/story/grok-session.jpg" alt="The Grok Build agent page: the request to add ticket scanning, and the agent's answer that scanning itself needs the iPhone camera" width={830} height={330} className="w-full rounded-2xl border border-white/10" />
            <p className="text-sm leading-relaxed text-axe-text-muted">
              <span className="text-axe-text-secondary">What is and is not a recording.</span> The simulator clips are AXe Mirror showing a Grok Build cloud Mac through AXe&apos;s relay, and the pairing, VPN and Xcode clips are an iPhone Duo meeting a cloud Mac for the first time. The agent&apos;s pane beside them is drawn for
              this page, with the agent&apos;s own words where it spoke. The last two steps are recreated in a simulator with a stand-in for the camera: on the real phone we had the agent drive other apps, and a cloud Mac still needs your signing before it can build yours for a device.
            </p>
          </Reveal>
        </div>
      </section>

      {/* How to set it up. */}
      <section id="set-up" className="scroll-mt-24 border-t border-axe-dark-600/30 py-20 lg:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">Set it up</p>
            <h2 className="text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">Four commands, and the agent runs them.</h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-axe-text-secondary">
              Tell your agent to install AXe and start pairing. You install <a href={APP_STORE_URL} className="text-axe-cyan hover:underline">AXe Mirror</a> on your iPhone or iPad and type the code it gives you. The steps in full are in the{" "}
              <Link href="/docs/developer-vpn" className="text-axe-cyan hover:underline">Developer VPN guide</Link>.
            </p>
            <p className="mt-6 max-w-md rounded-2xl rounded-bl-md border border-axe-cyan/30 bg-axe-cyan/[0.06] px-5 py-4 leading-relaxed text-axe-text-primary">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-axe-cyan">You, to the agent</span>
              Install AXe, share your simulators with my phone and give me a pairing code. Keep Xcode connected to my iPhone too.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <Terminal
              lines={[
                ["brew install cameroncooke/axe/axe", "AXe itself. axe init then teaches the agent its commands."],
                ["axe remote service start server", "Shares this Mac's simulators with the devices you pair."],
                ["axe remote pair --json", "Prints a one-time code, good for ten minutes."],
                ["axe remote service start bridge", "Keeps Xcode connected to the paired device, on any network."],
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* The small print, kept small. */}
      <section id="good-to-know" className="scroll-mt-24 border-t border-axe-dark-600/30 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Good to know</h2>
          </Reveal>
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {KNOW.map((item, index) => (
              <Reveal key={item.title} delay={(index % 3) * 80}>
                <dt className="font-semibold text-white">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-axe-text-secondary">{item.body}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-axe-dark-600/30 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Questions</h2>
          <div className="mt-8 divide-y divide-axe-dark-600/40 border-y border-axe-dark-600/40">
            {FAQ.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-white">
                  {item.q}
                  <span className="text-axe-cyan transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-axe-text-secondary">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OtherTools />
    </ToolShell>
  )
}
