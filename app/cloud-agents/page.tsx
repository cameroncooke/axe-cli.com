import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { APP_STORE_URL, Card, Code, OtherTools, Section, ToolHero, ToolShell } from "../_components/tool-page"

export const metadata: Metadata = {
  title: "AXe with cloud agents - an agent on a cloud Mac, your phone in the loop",
  description:
    "A worked example: an agent builds a feature on a cloud Mac while you watch its simulator on your phone, try it yourself, then pair your real iPhone with that Mac so the agent can test on it and hand it back to you.",
  alternates: { canonical: "https://www.axe-cli.com/cloud-agents" },
  openGraph: {
    title: "AXe with cloud agents",
    description: "An agent on a cloud Mac, with your phone in the loop: watch its simulator, try it, and let it test on your real device.",
    url: "https://www.axe-cli.com/cloud-agents",
  },
}

/** Something you type to the agent. */
function Say({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 max-w-2xl rounded-2xl rounded-bl-md border border-axe-cyan/30 bg-axe-cyan/[0.06] px-5 py-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-axe-cyan">You, to the agent</p>
      <p className="mt-2 leading-relaxed text-axe-text-primary">{children}</p>
    </div>
  )
}

/** What the agent runs on the cloud Mac: a command, and what it is for. */
function Terminal({ lines }: { lines: [command: string, note?: string][] }) {
  return (
    <div className="terminal-glow mt-5 overflow-hidden rounded-xl border border-axe-dark-600/50 bg-axe-dark-200/80">
      <div className="flex items-center gap-2 border-b border-axe-dark-600/50 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]/85" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]/85" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]/85" />
        <span className="ml-2 font-mono text-xs text-axe-text-muted">The agent, on the cloud Mac</span>
      </div>
      <div className="space-y-3 px-4 py-4 font-mono text-[13px] leading-relaxed">
        {lines.map(([command, note]) => (
          <div key={command}>
            <p className="overflow-x-auto whitespace-pre text-axe-text-primary">
              <span className="select-none text-axe-cyan">❯ </span>
              {command}
            </p>
            {note ? <p className="pl-4 text-axe-text-muted">{note}</p> : null}
          </div>
        ))}
      </div>
    </div>
  )
}

/** One step of the worked example: who does what, and a picture where there is one. */
function Chapter({ n, who, title, children, figure }: { n: number; who: string; title: string; children: ReactNode; figure?: ReactNode }) {
  return (
    <div className="border-t border-axe-dark-600/30 pt-12 first:border-t-0 first:pt-0">
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-axe-cyan/60 bg-axe-dark-200 text-lg font-semibold text-axe-cyan">
          {n}
        </span>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-axe-text-muted">{who}</p>
          <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{title}</h3>
        </div>
      </div>
      <div className="mt-5 max-w-3xl leading-relaxed text-axe-text-secondary [&_p]:mt-3">{children}</div>
      {figure ? <div className="mt-8">{figure}</div> : null}
    </div>
  )
}

function Figure({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption: string }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-axe-dark-600/50 bg-[#05060c]">
        <Image src={src} alt={alt} width={width} height={height} className="mx-auto h-auto w-full max-w-[820px]" />
      </div>
      <figcaption className="mt-3 text-sm text-axe-text-muted">{caption}</figcaption>
    </figure>
  )
}

const PAIRING_SCREENS = [
  { src: "/cloud-agents/xcode-1-ask.png", alt: "AXe Mirror's Developer VPN screen: VPN connected, then Pair this device with Xcode, with where to go in Settings.", caption: "AXe Mirror says where to tap in Settings." },
  { src: "/cloud-agents/xcode-2-code.png", alt: "The same screen showing a six-digit code to type in Settings.", caption: "The Mac's code arrives on the phone." },
  { src: "/cloud-agents/xcode-3-connected.png", alt: "The same screen: Paired with Xcode is ticked and Xcode connects is under way.", caption: "Paired. Xcode connects by itself." },
]

/** Who is where: the Mac nobody is sitting at, you, and the three things that pass between them. */
function Cast() {
  const lanes = [
    { label: "The simulator's screen", direction: "→", tone: "text-axe-cyan" },
    { label: "Your taps and typing", direction: "←", tone: "text-axe-cyan" },
    { label: "Xcode, to your real device", direction: "→", tone: "text-emerald-400" },
  ]
  const box = "rounded-2xl border border-axe-dark-600/50 bg-axe-dark-200/60 p-6"
  const chip = "rounded-full border border-axe-dark-600/60 bg-axe-dark-300 px-3 py-1 text-sm text-axe-text-primary"
  return (
    <div
      role="img"
      aria-label="A cloud Mac running your agent, Xcode, simulators and axe, connected to you with AXe Mirror on your iPhone or iPad. The simulator's screen goes to you, your taps go back, and Xcode reaches your real device."
      className="grid items-stretch gap-4 md:grid-cols-[1fr_minmax(220px,0.8fr)_1fr]"
    >
      <div className={box}>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-axe-cyan">A cloud Mac</p>
        <p className="mt-2 text-lg font-semibold text-white">Nobody at its screen</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Your agent", "Xcode", "Simulators", "axe"].map((name) => (
            <span key={name} className={chip}>
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center gap-3 px-1 py-2">
        {lanes.map((lane) => (
          <div key={lane.label} className="flex items-center gap-3">
            <span className="hidden h-px flex-1 bg-axe-dark-600/70 md:block" />
            <span className={`whitespace-nowrap text-sm ${lane.tone}`}>
              {lane.direction === "←" ? "← " : ""}
              {lane.label}
              {lane.direction === "→" ? " →" : ""}
            </span>
            <span className="h-px flex-1 bg-axe-dark-600/70" />
          </div>
        ))}
        <p className="text-center text-xs text-axe-text-muted">Encrypted from end to end</p>
      </div>
      <div className={box}>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-axe-cyan">You</p>
        <p className="mt-2 text-lg font-semibold text-white">Anywhere</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {["AXe Mirror", "Your iPhone or iPad"].map((name) => (
            <span key={name} className={chip}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

const RUN_24 = [
  { at: "14:38", what: "The agent starts AXe's server and asks for a pairing code." },
  { at: "14:40", what: "AXe Mirror on the phone is paired with the cloud Mac." },
  { at: "14:40", what: "The agent starts the Wireless Bridge. Developer VPN goes on, on the phone." },
  { at: "14:41", what: "The phone asks to pair with Xcode. The code is typed six seconds after the Mac makes it." },
  { at: "14:42", what: "Xcode on the cloud Mac lists the phone as connected." },
  { at: "14:44", what: "The agent installs a signed app on the phone (6 seconds) and launches it (5 seconds)." },
]

const RUN_26 = [
  { at: "21:31", what: "The agent installs AXe with Homebrew, starts the server and asks for a pairing code." },
  { at: "21:34", what: "AXe Mirror on the phone is paired with the cloud Mac, and the agent starts the Wireless Bridge." },
  { at: "21:35", what: "Developer VPN goes on, on the phone." },
  { at: "21:36", what: "The phone is paired with Xcode by code, and Xcode connects 34 seconds later." },
  { at: "21:41", what: "The agent opens Calculator on the phone and reads its keys with axe describe-ui." },
  { at: "21:45", what: "It presses 7, multiply, 6 and equals with axe tap, reads 42 back off the screen and takes a screenshot." },
  { at: "21:46", what: "It installs a signed app (9 seconds), launches it (5 seconds) and opens a screen in it by tapping a label." },
]

function Timeline({ steps }: { steps: { at: string; what: string }[] }) {
  return (
    <ol className="mt-6 max-w-3xl">
      {steps.map((step, index) => (
        <li key={index} className="relative flex gap-5 pb-6 last:pb-0">
          {index < steps.length - 1 ? <span className="absolute left-[5.05rem] top-5 h-full w-px bg-axe-cyan/25" /> : null}
          <span className="w-14 shrink-0 pt-0.5 text-right font-mono text-sm text-axe-cyan">{step.at}</span>
          <span className="relative mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-axe-cyan" />
          <span className="leading-relaxed text-axe-text-secondary">{step.what}</span>
        </li>
      ))}
    </ol>
  )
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

      <ToolHero
        eyebrow="Guide · Cloud agents"
        title={
          <>
            An agent on a cloud Mac.
            <br />
            <span className="text-axe-cyan">Your phone in the loop.</span>
          </>
        }
      >
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-axe-text-secondary">
          A cloud Mac gives an agent Xcode and simulators, and gives you nothing to look at. AXe puts its simulator on your phone, lets you try what it built, and pairs your real iPhone with that Mac so the agent can test there too. This is one feature,
          from first prompt to hand-off.
        </p>
        <div className="mt-10 text-left">
          <Cast />
        </div>
      </ToolHero>

      <Section
        id="the-loop"
        eyebrow="The loop"
        title="Four things a cloud Mac could not do for you"
        intro="An agent in the cloud works out of sight, on simulators only, on a Mac that has never met your device. Each of these closes one of those gaps."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card title="Watch it work">The simulator the agent is using, live on your iPhone or iPad, as it builds and checks its own work.</Card>
          <Card title="Try it yourself">The picture takes touch. Tap through the feature in the same simulator, and tell the agent what is wrong.</Card>
          <Card title="Let it test on your device">
            Some things only happen on real hardware. Pair your iPhone with the cloud Mac from the phone, with no cable, and the agent builds, launches and drives the app on it.
          </Card>
          <Card title="Take the hand-off">The app is on your phone when the agent is done. Pick it up and test it by hand.</Card>
        </div>
      </Section>

      <Section
        id="worked-example"
        eyebrow="A worked example"
        title="Adding a favourites filter to a travel app"
        intro="Trips is a small app with a list of journeys. The job: a heart on each trip, and a filter that shows only the hearted ones. The agent is on a cloud Mac. You are on the sofa, or a train."
      >
        <div className="space-y-12">
          <Chapter
            n={1}
            who="Once for each cloud Mac"
            title="Give the agent a Mac it can show you"
            figure={
              <figure>
                <div className="mx-auto max-w-[250px] overflow-hidden rounded-[1.6rem] border-4 border-axe-dark-600 bg-black shadow-2xl shadow-black/50">
                  <Image
                    src="/mirror/app-pair.jpg"
                    alt="AXe Mirror's Pair with your Mac sheet, on Type the code, with a ten-character code entered and a Pair button."
                    width={598}
                    height={1300}
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm text-axe-text-muted">The agent&apos;s code, typed into AXe Mirror. It works once.</figcaption>
              </figure>
            }
          >
            <p>Start by asking the agent to set AXe up. It needs nothing from you but a code typed into your phone.</p>
            <Say>
              Install AXe with Homebrew and start its server in the background. Then run axe remote pair --json, leave it running, and tell me the code it prints.
            </Say>
            <Terminal
              lines={[
                ["brew install cameroncooke/axe/axe"],
                ["axe init", "Installs the skill that teaches the agent AXe's commands."],
                ["axe remote service start server", "Shares this Mac's simulators with the devices you pair, in the background."],
                ["axe remote pair --json", "Prints a one-time code, good for ten minutes."],
              ]}
            />
            <p>
              In <a href={APP_STORE_URL} className="text-axe-cyan hover:text-axe-cyan-light">AXe Mirror</a>, tap <strong className="text-axe-text-primary">Pair a Mac</strong>, choose <strong className="text-axe-text-primary">Type the code</strong> and enter
              it. The two swap keys and that is the whole set-up: no account, no port opened on the Mac, and only a device you have paired can connect.
            </p>
          </Chapter>

          <Chapter
            n={2}
            who="The agent builds, you watch"
            title="See the simulator it is working in"
            figure={
              <Figure
                src="/cloud-agents/watch.jpg"
                alt="An iPhone Duo opened flat. On the left the agent's messages: tapping the favourites heart, then a summary of the heart button it added. On the right AXe Mirror shows the simulator with the Trips list and Kyoto hearted."
                width={1075}
                height={770}
                caption="An iPhone Duo with the agent's chat on one side and AXe Mirror on the other. On an iPhone, switch between the two; on an iPad, put them side by side."
              />
            }
          >
            <Say>Add a heart to each trip, and a filter at the top of the list that shows only the ones I have hearted.</Say>
            <p>
              The agent writes the code, builds it and runs it in a simulator. Then it checks its own work with AXe, reading the screen and tapping through the feature as a person would:
            </p>
            <Terminal
              lines={[
                ['axe describe-ui --agent --udid "$SIMULATOR"', "What is on screen, as rows the agent can act on."],
                ['axe tap --label "Favourites" --udid "$SIMULATOR"', "Turns the filter on, and reads the list again."],
              ]}
            />
            <p>
              Open the Mac in AXe Mirror and choose that simulator. You are looking at the one the agent is using, while it uses it. From a hosted cloud Mac we measured 49 to 61 frames a second, on a direct connection and through the relay.
            </p>
          </Chapter>

          <Chapter n={3} who="Your turn, in the same simulator" title="Try it before it goes any further">
            <p>
              The picture is not a recording. Tap, swipe and type on it and the simulator on the cloud Mac does what you did, with Home, the app switcher and Lock under your thumb. Heart a trip, turn the filter on, find the thing the agent did not
              think of, and say so.
            </p>
            <Say>The heart is too small to hit with a thumb. Make the whole corner of the card tappable.</Say>
            <p>You watch the fix arrive on the same screen. Nothing was installed on your phone and no build was sent anywhere.</p>
          </Chapter>

          <Chapter
            n={4}
            who="Once for each cloud Mac"
            title="Pair your real iPhone with the cloud Mac"
            figure={
              <div>
                <div className="grid gap-5 sm:grid-cols-3">
                  {PAIRING_SCREENS.map((screen) => (
                    <figure key={screen.src}>
                      <div className="mx-auto max-w-[250px] overflow-hidden rounded-[1.6rem] border-4 border-axe-dark-600 bg-black shadow-2xl shadow-black/50">
                        <Image src={screen.src} alt={screen.alt} width={418} height={911} className="h-auto w-full" />
                      </div>
                      <figcaption className="mt-3 text-center text-sm text-axe-text-muted">{screen.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mt-4 text-center text-xs text-axe-text-muted">AXe Mirror&apos;s Developer VPN screen, paired here with a MacBook Pro. A cloud Mac shows its own name.</p>
              </div>
            }
          >
            <p>
              A simulator has no camera, no push notifications and none of a real phone&apos;s speed or heat. For those the agent needs your device, and here a cloud Mac is normally stuck: Xcode will not touch a device it has not been paired with, and
              pairing wants a cable or a shared Wi-Fi network. The Mac is in a data centre.
            </p>
            <p>AXe carries Apple&apos;s own pairing over an encrypted tunnel instead, so you do it from the phone.</p>
            <Say>Start the Wireless Bridge so Xcode can reach my iPhone, and watch for the pairing code.</Say>
            <Terminal
              lines={[
                ["axe remote service start bridge", "Keeps Xcode connected to the paired device, on any network."],
                ["axe remote status --watch", "Each step as it happens, and the code when there is one."],
              ]}
            />
            <ol className="mt-5 list-decimal space-y-2 pl-5">
              <li>
                In AXe Mirror, open the Mac, then <strong className="text-axe-text-primary">Developer VPN</strong>, then <strong className="text-axe-text-primary">Connect VPN</strong>. iOS asks once whether to add it.
              </li>
              <li>
                On the device, open <strong className="text-axe-text-primary">Settings › Privacy &amp; Security › Developer Mode</strong>, tap the Mac under Other Devices and enter your passcode.
              </li>
              <li>The Mac makes a six-digit code. It would be on the Mac&apos;s screen, which nobody can see, so AXe shows it in AXe Mirror and in a notification. Type it in Settings.</li>
            </ol>
            <p>
              Xcode on the cloud Mac now lists your iPhone, and keeps it as you move between Wi-Fi and mobile data. You pair once. After that, connecting the VPN is all it takes.
            </p>
          </Chapter>

          <Chapter n={5} who="The agent tests, on your device" title="The same checks, on real hardware">
            <Say>Build it for my iPhone, install it and run through the favourites flow there.</Say>
            <p>The agent builds for the device, installs and launches the app with Xcode&apos;s tools, then drives it with the commands it used on the simulator. Only the UDID changes.</p>
            <Terminal
              lines={[
                ['xcrun devicectl device install app --device "$DEVICE" Trips.app'],
                ['xcrun devicectl device process launch --device "$DEVICE" com.example.trips'],
                ['axe describe-ui --udid "$DEVICE"', "Reads the real screen."],
                ['axe tap --label "Favourites" --udid "$DEVICE"', "A real touch, on the phone in your hand."],
                ['axe screenshot --udid "$DEVICE" --output favourites.png', "Proof for its report."],
              ]}
            />
            <p>Keep the phone unlocked and you will see it being used. The debugger and the device&apos;s console work too, because to Xcode this is an ordinary connected device.</p>
          </Chapter>

          <Chapter
            n={6}
            who="The hand-off"
            title="Pick up your phone"
            figure={
              <Figure
                src="/cloud-agents/build.jpg"
                alt="The same iPhone Duo. The message to the agent reads: Looks good. Make me a build for my phone. Under the simulator in AXe Mirror a bar says Build ready, Trips 1.0 (1), with an Install button."
                width={1075}
                height={770}
                caption="Asking for a build to keep. It arrives in AXe Mirror with an Install button."
              />
            }
          >
            <p>
              When the agent is done the app is already on your device, in the state it left it. Test what an agent cannot judge: how it feels in the hand, whether the animation is right, what happens on a bad signal. A good hand-off says what was
              checked on the device and what was not.
            </p>
            <p>
              For a build to keep, or to send to someone else&apos;s paired device, ask for one. <Code>axe remote build</Code> archives the app, signs it for your registered devices and offers it in AXe Mirror, where it installs with a tap.{" "}
              <Link href="/builds" className="text-axe-cyan hover:text-axe-cyan-light">
                More about Builds
              </Link>
              .
            </p>
            <Say>Looks good. Make me a build for my phone.</Say>
          </Chapter>
        </div>
      </Section>

      <Section
        id="we-ran-it"
        eyebrow="We ran it"
        title="Six minutes from a bare cloud Mac to an app on the phone"
        intro="We did this on Grok Build's macOS cloud agents in December 2026, in two runs. Nobody touched either Mac: an agent ran the commands, and a person typed codes on the phone."
      >
        <h3 className="text-lg font-semibold text-white">20 December: the simulator half</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-axe-text-secondary">
          The agent installed AXe with Homebrew on a new virtual Mac (six cores, 12 GB, Xcode 27.2) and booted a simulator in eight seconds. AXe Mirror paired with it by typed code, showed the simulator, and taps and scrolls landed. The picture ran
          at 49 to 60 frames a second on a direct connection and 52 to 61 through the relay.
        </p>
        <h3 className="mt-10 text-lg font-semibold text-white">24 December: the device half</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-axe-text-secondary">A new cloud Mac that had never seen the phone, an iPhone Duo.</p>
        <Timeline steps={RUN_24} />

        <h3 className="mt-10 text-lg font-semibold text-white">26 December: the agent drives the phone</h3>
        <p className="mt-3 max-w-3xl leading-relaxed text-axe-text-secondary">
          Another new cloud Mac, the same iPhone Duo, and this time the agent used the phone itself: it read the screen, pressed keys and took a screenshot, all with <Code>axe</Code>.
        </p>
        <div className="mt-2 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_250px]">
          <Timeline steps={RUN_26} />
          <figure className="mt-6">
            <div className="mx-auto max-w-[250px] overflow-hidden rounded-[1.6rem] border-4 border-axe-dark-600 bg-black shadow-2xl shadow-black/50">
              <Image src="/cloud-agents/device-calculator.png" alt="Calculator on the iPhone showing 7 times 6 and the answer 42, with the screen recording light on." width={687} height={1000} className="h-auto w-full" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-axe-text-muted">The agent&apos;s own screenshot, taken from the cloud Mac.</figcaption>
          </figure>
        </div>
        <p className="mt-8 max-w-3xl leading-relaxed text-axe-text-secondary">
          It is not quick. With one app on screen a tap by name took about five seconds, against under three on Wi-Fi at home, because every question to the phone crosses the internet. With a second app beside it in split view, reads took twelve seconds or more and most of them gave up, so keep the app under test on its own while the agent works.
        </p>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-axe-text-muted">
          Times are UTC, from the Mac&apos;s own status. The apps installed in both device runs were built and signed on another Mac, because the cloud ones had no signing set up; they were installed and launched from the cloud Mac. AXe was a pre-release build of 2.4 each time.
        </p>
      </Section>

      <Section id="good-to-know" eyebrow="Before you start" title="Good to know">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {KNOW.map((item) => (
            <Card key={item.title} title={item.title}>
              {item.body}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="faq" eyebrow="Questions" title="Frequently asked questions">
        <div className="max-w-3xl space-y-8">
          {FAQ.map((item) => (
            <div key={item.q}>
              <h3 className="text-lg font-semibold text-white">{item.q}</h3>
              <p className="mt-2 leading-relaxed text-axe-text-secondary">{item.a}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="border-t border-axe-dark-600/30 py-16 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Try it with your agent</h2>
          <p className="mt-4 text-lg text-axe-text-secondary">Get AXe Mirror on your iPhone or iPad, then give your agent the first prompt above.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a href={APP_STORE_URL} aria-label="Download AXe Mirror on the App Store">
              <Image src="/mirror/app-store-badge.svg" alt="Download on the App Store" width={150} height={50} className="h-[50px] w-auto" />
            </a>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              <Link href="/docs/developer-vpn" className="text-axe-cyan hover:text-axe-cyan-light">
                Developer VPN guide
              </Link>
              <Link href="/docs/remote-services" className="text-axe-cyan hover:text-axe-cyan-light">
                Running the services
              </Link>
              <Link href="/docs/physical-devices" className="text-axe-cyan hover:text-axe-cyan-light">
                Real devices
              </Link>
              <Link href="/docs/agent-skills" className="text-axe-cyan hover:text-axe-cyan-light">
                The agent skill
              </Link>
            </div>
          </div>
        </div>
      </section>

      <OtherTools />
    </ToolShell>
  )
}
