import { siteMetadata } from "../_components/site-metadata"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ChevronRight, CircleCheck, Cloud, LockKeyhole, Plus } from "lucide-react"
import { AppStoreBadge, ToolShell } from "../_components/tool-page"
import { Journey, MirrorDemo } from "./story"
import RemoteInstall from "../_components/remote-install"
import Desktop from "./Desktop"
import Orbit from "./Orbit"
import s from "./cloud.module.css"

const title = "AXe for cloud agents | From the cloud to your iPhone"
const description = "Take control of a cloud agent’s iOS simulator with AXe Mirror. Then use Developer VPN to let Xcode on that Mac run and debug the app on your iPhone."
export const metadata = siteMetadata("/cloud-agents", title, description)

const questions = [
  ["Which agents can use AXe?", "Any agent that can run shell commands on an Apple silicon Mac with Xcode. We used Grok Build. The cloud Mac runs AXe from the command line and needs to stay awake during the session."],
  ["What do I need for a physical device?", "Use AXe 2.4 or later, Xcode 27 or later and AXe Mirror 1.3 or later. Enable Developer Mode and keep the device unlocked. A cloud Mac has none of your certificates, so your agent asks for your signing key and you allow it in AXe Mirror. Developer VPN is in beta and supports one device per Mac at a time."],
  ["Can I use mobile data?", "You can use Mirror over mobile data. To start or restore an Xcode connection, first join Wi-Fi or another phone’s hotspot. Once Xcode connects, you can switch to mobile data."],
  ["What can the Mac access?", "Only pair with a Mac you trust. While Developer VPN is on, the Mac can reach your device’s developer services. The tunnel carries only traffic between the device and that Mac. The connection is encrypted end to end, even when it uses a relay."],
]

function LightTrails() {
  return (
    <svg className={s.trails} viewBox="0 0 1600 900" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="light" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#025a97" stopOpacity="0" />
          <stop offset=".3" stopColor="#057ff6" />
          <stop offset=".54" stopColor="#44faff" />
          <stop offset=".68" stopColor="#0094ff" />
          <stop offset=".88" stopColor="#7163ff" />
          <stop offset="1" stopColor="#d699ff" />
        </linearGradient>
      </defs>
      {Array.from({ length: 3 }, (_, layer) => (
        <g key={layer} stroke="url(#light)">
          {Array.from({ length: 40 }, (_, i) => {
            const y = i * 5 + layer * 108
            const d = `M -100 ${640+y} C 430 ${1110-y}, 750 ${490+y*.8}, 1070 ${502+y*.18} S 1420 ${310+y}, 1730 ${-210+y*1.27}`
            return <path key={i} d={d} pathLength={i === 0 ? 1 : undefined} opacity={i === 0 ? 1 : .08 + (i % 5) * .044} strokeWidth={i % 9 === 0 ? 1.8 : .72} />
          })}
        </g>
      ))}
    </svg>
  )
}

function Opening() {
  return (
    <section className={s.track} data-opening="">
      <div className={s.stage}>
        <div className={s.intro}>
          <div className={s.ambient}><LightTrails /></div>
          <div className={s.headline}>
            <p className={s.label}><Cloud size={21} /> AXe for cloud agents</p>
            <h1>From the cloud<br /><span>to your iPhone.</span></h1>
            <p className={s.body}>Use AXe Mirror to control your agent’s iOS simulator. Then let the agent run and debug the app on your iPhone.</p>
            <div className={s.links}><AppStoreBadge height={48} /><Link href="#simulator">See how it works <ArrowDown size={17} /></Link></div>
          </div>
          <div className={s.product}>
            <div className={s.model}>
              <Image src="/cloud-agents/story/duo/closed.webp" alt="AXe Mirror on the cover of an iPhone Duo" priority width={1656} height={1512} />
              <canvas hidden aria-hidden="true" className={s.frames} />
            </div>
            <div className={s.connected}>
              <div><Cloud strokeWidth={2.4} /></div>
              <p>Grok cloud Mac<span><CircleCheck size={14} /> Simulator running</span></p>
            </div>
          </div>
        </div>
        <MirrorDemo />
      </div>
      <div className={s.anchor} id="simulator" />
    </section>
  )
}

function Setup() {
  return (
    <section className={s.setup} id="set-up">
      <h2>Try it with your agent.</h2>
      <p className={s.body}>Ask your agent to install the AXe CLI on the cloud Mac. Install AXe Mirror on your iPhone or iPad to pair with that Mac.</p>
      <div className={s.links}>
        <AppStoreBadge height={48} />
        <Link href="/docs/developer-vpn#a-cloud-mac">Setup guide <ChevronRight size={17} /></Link>
      </div>
      <div className={s.faq} id="faq">
        <details>
          <summary>What should I ask my agent to do?<Plus /></summary>
          <p>“Install AXe on this Mac. Share the simulator and send me a pairing code. Once I pair, start the Wireless Bridge so I can connect my iPhone to Xcode.”</p>
          <pre><code>{`brew install cameroncooke/axe/axe
axe remote service start server
axe remote pair --json
# After pairing in AXe Mirror
axe remote service start bridge`}</code></pre>
          <p>If the Mac restarts, run both service start commands again.</p>
        </details>
        {questions.map(([q, a], i) => (
          <details key={q} id={i === 1 ? "good-to-know" : undefined}>
            <summary>{q}<Plus /></summary>
            <p>{a}</p>
          </details>
        ))}
        <details id="we-ran-it">
          <summary>How did the Grok Build session go?<Plus /></summary>
          <p>Grok Build added the button and tested it in about a minute. On a separate run, Xcode connected to an iPhone Duo 85 seconds after we started Developer VPN. A remote tap took about five seconds. On a later run the cloud Mac asked for our signing key, we tapped Allow in AXe Mirror, and it built, signed and installed an app on the iPhone Duo itself.</p>
          <Image src="/cloud-agents/story/grok-session.jpg" width={830} height={330} alt="Grok Build reports that the button works and the next test needs the iPhone camera." />
        </details>
      </div>
    </section>
  )
}

export default function CloudAgentsPage() {
  return (
    <ToolShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: questions.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
      }) }} />
      <Journey>
        <Opening />
        <section className={s.vpn} data-scene="" id="vpn">
          <div className={s.words}>
            <p className={s.label}>Developer VPN</p>
            <h2>Miles apart. <br /><span>Local to Xcode.</span></h2>
            <p className={s.body}>The scanner needs a real camera. Developer VPN connects Xcode on the cloud Mac to your iPhone over the internet. Once you approve pairing, your iPhone appears in Xcode as a run destination.</p>
          </div>
          <div className={s.route} data-scene="">
            <Orbit />
            <div className={s.pairStatus}>
              <span><LockKeyhole size={17} />Pairing with Xcode</span>
              <span><CircleCheck size={17} />Xcode connected</span>
            </div>
          </div>
        </section>
        <section className={s.device} data-scene="" id="iphone">
          <RemoteInstall caseStudy>
            <div className={s.words}>
              <p className={s.label}><Cloud size={20} /> Grok Build on the cloud Mac</p>
              <h2>Installed by Xcode.<br /> <span>Tested by you.</span></h2>
              <p className={s.body}>The agent selects your iPhone in Xcode. Xcode installs and runs Trips directly on your iPhone. The agent taps Scan ticket through AXe. You point the camera.</p>
            </div>
          </RemoteInstall>
        </section>
        <section className={s.home} data-scene="">
          <div className={s.words}>
            <h2>Keep working <span>on another device.</span></h2>
            <p className={s.body}>Leave Trips running on the cloud Mac or your Mac mini at home. Open the simulator viewer in AXe for Mac on your laptop, or use AXe Mirror on your iPad.</p>
            <div className={s.links}>
              <Link href="/streaming">Explore simulator streaming <ChevronRight size={17} /></Link>
            </div>
          </div>
          <Desktop />
        </section>
        <Setup />
      </Journey>
    </ToolShell>
  )
}
