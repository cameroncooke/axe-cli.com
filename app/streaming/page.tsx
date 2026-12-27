import { siteMetadata } from "../_components/site-metadata"
import Link from "next/link"
import { ChevronRight, Radio } from "lucide-react"
import { OtherTools, ToolShell } from "../_components/tool-page"
import Desktop from "../cloud-agents/Desktop"
import ViewerGuide from "./ViewerGuide"
import s from "./streaming.module.css"

const title = "Simulator streaming | AXe"
const description = "Control an iOS simulator running on a Mac at home or in the cloud. Connect from an iPhone or iPad with AXe Mirror, or use the simulator viewer in AXe for Mac."

export const metadata = siteMetadata("/streaming", title, description)

export default function StreamingPage() {
  return (
    <ToolShell current="streaming">
      <div className={s.page}>
        <section className={s.hero}>
          <p className={s.label}><Radio size={22} />Simulator streaming</p>
          <h1>Control a simulator <span>on another Mac.</span></h1>
          <p className={s.body}>Watch your agent work on a Mac at home or in the cloud. AXe streams the simulator to you and sends your taps, swipes and keystrokes back.</p>
          <div className={s.actions}>
            <Link href="#connect" className={s.start}>Pair a viewer</Link>
            <Link href="/cloud-agents">See a cloud agent at work <ChevronRight size={17} /></Link>
          </div>
          <Desktop />
        </section>

        <section className={s.connect} id="connect">
          <h2>Start on the Mac <span>that runs the simulator.</span></h2>
          <div className={s.options}>
            <div>
              <h3>From the menu bar</h3>
              <p>Open AXe for Mac. Turn on <strong>AXe Server</strong> and choose <strong>Pair a Device</strong> to show a pairing code.</p>
              <Link href="/mac">Explore AXe for Mac <ChevronRight size={17} /></Link>
            </div>
            <div>
              <h3>From the command line</h3>
              <p>On a headless Mac, you or your agent can start the same server and request a code with the AXe CLI.</p>
              <pre><code>{"axe remote service start server\naxe remote pair"}</code></pre>
              <Link href="/docs/remote-services">Run AXe Server <ChevronRight size={17} /></Link>
            </div>
          </div>
        </section>

        <ViewerGuide />
      </div>
      <OtherTools current="streaming" />
    </ToolShell>
  )
}
