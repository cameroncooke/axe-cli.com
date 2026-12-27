import Link from "next/link"
import { Bot, ChevronRight, Laptop, Server, Smartphone, SquareTerminal, Workflow } from "lucide-react"
import { siteMetadata } from "../_components/site-metadata"
import { OtherTools, Section, ToolShell } from "../_components/tool-page"
import { Command } from "../home-demos"
import s from "../_components/workflow.module.css"
import cli from "./cli.module.css"

export const metadata = siteMetadata(
  "/cli",
  "AXe CLI | Control iOS from the command line",
  "Give coding agents, scripts and CI/CD jobs control of iOS simulators and physical devices. Run AXe Server on a headless Mac.",
)

function PairingExample() {
  return (
    <figure className={cli.example}>
      <div className={cli.terminal}>
        <div className={cli.bar}><i /><i /><i />Share a simulator</div>
        <div className={cli.shell}>
          <div># Start AXe Server on the Mac</div>
          <code>axe remote service start server</code>
          <div># Get a code for AXe Mirror</div>
          <code>axe remote pair</code>
        </div>
      </div>
      <figcaption className={cli.connection}>
        <span><Laptop />Cloud Mac</span>
        <i aria-hidden="true" />
        <span><Smartphone />AXe Mirror</span>
      </figcaption>
    </figure>
  )
}

export default function CLIPage() {
  return (
    <ToolShell current="cli">
      <div className={`${s.page} ${cli.page}`}>
        <section className={s.hero}>
          <div>
            <p className={s.label}><SquareTerminal size={21} /> AXe CLI</p>
            <h1>Control iOS from<br /><span>the terminal.</span></h1>
            <p>Give your coding agent control of iOS simulators and real devices. Use the same commands in a script, on a CI runner or on a Mac in the cloud.</p>
            <div className={s.links}>
              <Link href="#install">Install AXe CLI <ChevronRight size={18} /></Link>
              <Link href="/docs/cli">CLI docs <ChevronRight size={18} /></Link>
            </div>
          </div>
          <PairingExample />
        </section>

        <Section id="workflows" eyebrow="Workflows" title="Where AXe runs.">
          <div className={s.targets}>
            <article>
              <Bot strokeWidth={1.4} />
              <h3>With your coding agent</h3>
              <p>Add the AXe skill to your agent. It can open a screen, try a change and see the result as it works on your app.</p>
              <code>axe init</code>
              <Link href="/automation#agent-mode">Explore agent mode <ChevronRight size={17} /></Link>
            </article>
            <article>
              <Workflow strokeWidth={1.4} />
              <h3>In your CI/CD pipeline</h3>
              <p>Run a script on a macOS runner. Check that a control appears, tap it and save a screenshot with the build.</p>
              <code>axe screenshot --udid &quot;$UDID&quot;</code>
              <Link href="/automation#scripts-and-ci">See a script <ChevronRight size={17} /></Link>
            </article>
            <article>
              <Server strokeWidth={1.4} />
              <h3>On a headless Mac</h3>
              <p>Start AXe Server from the shell. Pair another Mac, iPhone or iPad to control the simulator while your agent works.</p>
              <code>axe remote service start server</code>
              <Link href="/streaming">Explore streaming <ChevronRight size={17} /></Link>
            </article>
          </div>
        </Section>

        <Section id="install" eyebrow="Install AXe CLI" title="Start with Homebrew."
          intro={<>Run this command on your Mac or macOS runner. If you use <Link href="/mac" className="text-axe-cyan">AXe for Mac</Link>, you already have the CLI.</>}>
          <Command text="brew install cameroncooke/axe/axe" />
          <div className={s.links}>
            <Link href="/docs/quick-start">CLI quick start <ChevronRight size={18} /></Link>
            <Link href="/docs/command-reference">Command reference <ChevronRight size={18} /></Link>
          </div>
        </Section>
      </div>
      <OtherTools current="cli" />
    </ToolShell>
  )
}
