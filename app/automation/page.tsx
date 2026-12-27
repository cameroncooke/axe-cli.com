import { siteMetadata } from "../_components/site-metadata"
import Link from "next/link"
import { Camera, ChevronRight, Keyboard, MousePointerClick, PanelsLeftRight, ScanEye, Smartphone, SquareTerminal, TabletSmartphone } from "lucide-react"
import { Card, Code, Command, OtherTools, Section, ToolShell } from "../_components/tool-page"
import { Workflow } from "../_components/workflow"
import s from "../_components/workflow.module.css"

const TITLE = "Device control | AXe CLI"
const DESCRIPTION = "Give coding agents, scripts and CI/CD jobs control of iOS simulators, iPhones and iPads. Read the screen, send input and check what changed."

export const metadata = siteMetadata("/automation", TITLE, DESCRIPTION)

function Terminal({ title, children }: { title: string; children: string }) {
  return (
    <div className="terminal-glow overflow-hidden rounded-xl border border-axe-dark-600/50 bg-axe-dark-200/80">
      <div className="flex items-center gap-2 border-b border-axe-dark-600/50 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-xs text-axe-text-muted">{title}</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-axe-text-primary">{children}</pre>
    </div>
  )
}

const targets = [
  {
    id: "simulators", icon: TabletSmartphone, title: "iOS simulators", command: "axe list-simulators",
    body: "Run your app on different iPhone and iPad models. Change the text size, switch to dark mode or simulate a location.",
    href: "/docs/quick-start", link: "Simulator quick start",
  },
  {
    id: "duo", icon: PanelsLeftRight, title: "iPhone Duo simulator", command: 'axe hinge set tabletop --udid "$UDID"',
    body: "Set the hinge angle and check how your layout adapts. Read both screens and send input to the active one.",
    href: "/docs/iphone-duo", link: "iPhone Duo guide",
  },
  {
    id: "physical-devices", icon: Smartphone, title: "Real iPhones and iPads", command: "axe list-devices",
    body: "Pair your device in Xcode, enable Developer Mode and unlock it. Use its hardware UDID to control the app and record the screen.",
    href: "/docs/physical-devices", link: "Physical devices guide",
  },
]

const capabilities = [
  { icon: ScanEye, title: "Read the screen", desc: "Inspect the accessibility tree as JSON or look up the control at a point. In simulator web views, use --web with agent mode to find links, buttons and fields." },
  { icon: MousePointerClick, title: "Send gestures", desc: "Tap by ID, label, value or coordinates. Hold, swipe, pinch, drag, draw or scroll until a control appears." },
  { icon: Keyboard, title: "Enter text", desc: "Type text from a command, file or standard input. Send individual keys and keyboard shortcuts." },
  { icon: Camera, title: "Capture the result", desc: "Save PNG screenshots, record MP4 video or stream frames from a running app." },
]

const AGENT_SESSION = `# Read the controls in the running app
axe describe-ui --agent --view navigation --udid "$UDID"

# Use the snapshot ID and field reference from that reply
axe type 'Japan' --agent --focus --view navigation \\
  --snapshot-id "$SNAPSHOT_ID" --ref "$FIELD_REF" \\
  --udid "$UDID"`

const SCRIPT = `# Wait for a control and tap it
axe tap --label "Sign In" --wait-timeout 5 --udid "$UDID"

# Scroll to a section
axe gesture scroll-up --until-label "Privacy" --udid "$UDID"

# Save an image and return JSON to the runner
axe --output json screenshot --output screen.png --udid "$UDID"`

export default function AutomationPage() {
  return (
    <ToolShell current="automation">
      <div className={s.page}>
        <section className={s.hero} id="what-it-is-for">
          <div>
            <p className={s.label}><SquareTerminal size={20} /> Device control</p>
            <h1>Control iOS apps<br /><span>from the CLI.</span></h1>
            <p>Give your coding agent control of a simulator or a real device. As it builds your app, it can try a change, see the result and fix what went wrong.</p>
            <div className={s.links}>
              <Link href="/docs/quick-start">CLI quick start <ChevronRight size={18} /></Link>
              <Link href="#scripts-and-ci">Scripts and CI/CD <ChevronRight size={18} /></Link>
            </div>
            <Command>brew install cameroncooke/axe/axe</Command>
          </div>
          <Workflow kind="automation" />
        </section>

        <Section
          id="targets"
          eyebrow="Simulators and physical devices"
          title="Choose where your app runs."
          intro="Give AXe the UDID of the simulator or device you want to control. Use the same commands to read the screen, tap and type."
        >
          <div className={s.targets}>
            {targets.map(({ id, icon: Icon, title, command, body, href, link }) => (
              <article key={title} id={id}>
                <Icon strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{body}</p>
                <code>{command}</code>
                <Link href={href}>{link} <ChevronRight size={17} /></Link>
              </article>
            ))}
          </div>
        </Section>

        <Section
          id="agent-mode"
          eyebrow="Agent mode"
          title="Let your agent try the change."
          intro="Suppose your agent just added search. It can find the field, enter a country and check which results remain."
        >
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <Terminal title="Search example">{AGENT_SESSION}</Terminal>
            <div className={s.explainer}>
              <p>With <Code>--agent</Code>, AXe gives each control a short reference. Before sending input, AXe checks that the reference still points to the same control.</p>
              <p>If the screen has changed and AXe cannot confirm the target, it stops. After a successful action, your agent gets the updated screen in the same reply.</p>
              <Link href="/docs/agent-mode">Agent mode guide <ChevronRight size={18} /></Link>
            </div>
          </div>
          <div id="any-agent" className={s.skill}>
            <div>
              <h3>Give your agent the AXe skill.</h3>
              <p>Any agent that can run shell commands can use AXe. Run <Code>axe init</Code> to install the skill for supported agents, including Claude Code and Codex.</p>
              <Link href="/docs/agent-skills">Skill and plugin setup <ChevronRight size={18} /></Link>
            </div>
            <Command>axe init</Command>
          </div>
        </Section>

        <Section
          id="scripts-and-ci"
          eyebrow="Scripts and CI/CD"
          title="Run a workflow on every build."
          intro="Save a sequence of commands as a shell script. Run it on your Mac or a macOS runner and keep the screenshot as a build artifact."
        >
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <Terminal title="Shell script">{SCRIPT}</Terminal>
            <div className={s.explainer}>
              <p>Wait for a control by its accessibility ID, label or value. For a custom surface like a drawing canvas, use coordinates.</p>
              <Command>axe tap -x 200 -y 400 --udid "$UDID"</Command>
              <p id="performance">Run several actions in one session with <Code>axe batch</Code>. Use <Code>axe serve</Code> to keep the process open between commands.</p>
              <p id="trust">Use <Code>--output json</Code> to handle results and errors by code. AXe stops if it cannot confirm that a previous touch ended.</p>
            </div>
          </div>
        </Section>

        <Section id="capabilities" eyebrow="AXe CLI" title="What you can control.">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ icon: Icon, title, desc }) => (
              <Card key={title} title={title}>
                <Icon size={23} className="mb-3 mt-4 text-axe-cyan" />
                {desc}
              </Card>
            ))}
          </div>
          <Link className={s.more} href="/docs/command-reference">Browse all commands <ChevronRight size={18} /></Link>
        </Section>
      </div>
      <OtherTools current="automation" />
    </ToolShell>
  )
}
