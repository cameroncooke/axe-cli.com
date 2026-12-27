import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ChevronRight, CirclePlay, Cloud, Download, Github, MonitorSmartphone, Package, Smartphone } from "lucide-react"
import { AppStoreBadge, MAC_APP_URL, ToolShell } from "./_components/tool-page"
import Desktop from "./cloud-agents/Desktop"
import MenuBarShot from "./mac/MenuBarShot"
import RemoteInstall from "./_components/remote-install"
import { AgentDemo, Command, Examples, Tour } from "./home-demos"
import s from "./home.module.css"

const brew = "brew install cameroncooke/axe/axe"
const setup = [
  ["Check a simulator or device", "axe doctor --udid <UDID>"],
  ["Add the AXe skill to your coding agent", "axe init"],
  ["Pair an iPhone or iPad with AXe Mirror", "axe remote pair"],
]

function Waves() {
  return (
    <svg aria-hidden="true" className={s.waves} viewBox="0 0 1550 900" fill="none" preserveAspectRatio="none">
      <defs>
        <linearGradient id="wave-spectrum">
          <stop stopColor="#3275fd" stopOpacity="0" />
          <stop offset=".32" stopColor="#1281f1" />
          <stop offset=".55" stopColor="#76faff" />
          <stop offset=".72" stopColor="#2482ff" />
          <stop offset=".9" stopColor="#8650ef" />
          <stop offset="1" stopColor="#ff8acb" />
        </linearGradient>
      </defs>
      {Array.from({ length: 2 }, (_, band) => (
        <g key={band} stroke="url(#wave-spectrum)">
          {Array.from({ length: 38 }, (_, i) => (
            <path key={i} opacity={i === 0 ? .86 : .1 + i / 380} strokeWidth={i === 0 ? 2 : 1}
              d={`M-40 ${660+i*4} C570 ${1010-i*6} 624 ${285+i*9+band*80} 990 ${485-i*2+band*110} S1430 ${350+i*10} 1640 ${-145+i*7+band*130}`} />
          ))}
        </g>
      ))}
    </svg>
  )
}

export default function Home() {
  return (
    <ToolShell>
      <div className={s.page}>
        <section className={s.hero}>
          <Waves />
          <div className={s.heroGrid}>
            <div className={s.intro}>
              <h1>Let your agent<br /><span>use your app.</span></h1>
              <p className={s.lede}>AXe lets your coding agent control iOS simulators and real devices as it builds your app. Run the same commands in scripts and CI/CD, or connect to a simulator remotely.</p>
              <Command text={brew} />
              <div className={s.links}>
                <Link href="#tour"><CirclePlay size={21} /> Watch the tour</Link>
                <Link href="/automation">Explore device control <ChevronRight /></Link>
              </div>
            </div>
            <AgentDemo />
          </div>
          <Link className={s.next} href="#toolbox" aria-label="Explore the AXe CLI"><ChevronRight /></Link>
        </section>

        <section className={s.cli} id="toolbox">
          <p className={s.label}>Device control</p>
          <h2>One CLI. <span>Three ways to run it.</span></h2>
          <Examples />
          <div className={s.targets}>
            <div id="simulators">
              <MonitorSmartphone />
              <h3>iOS simulators</h3>
              <p>Let your agent open your app, tap through a new flow and check what changed on screen.</p>
              <Link href="/automation#agent-mode">Explore agent mode <ChevronRight /></Link>
            </div>
            <div id="physical-devices">
              <Smartphone />
              <h3>Real iPhones and iPads</h3>
              <p>Use the same CLI to control your app on a paired device. Try gestures and record what happens on real hardware.</p>
              <Link href="/automation#physical-devices">Control a physical device <ChevronRight /></Link>
            </div>
          </div>
        </section>

        <section className={s.remote} id="away">
          <div className={s.center}>
            <p className={s.label}>Simulator streaming</p>
            <h2>Control a simulator<br /><span>from anywhere.</span></h2>
            <p className={s.lede}>Run the simulator on your home Mac or a cloud Mac. Connect with the built-in simulator viewer in AXe for Mac, or use AXe Mirror on your iPhone or iPad.</p>
            <div className={s.links}>
              <Link href="/streaming">Explore simulator streaming <ChevronRight /></Link>
            </div>
          </div>
          <div className={s.devices}><Desktop /></div>
          <div className={s.host} id="server">
            <MenuBarShot compact />
            <div>
              <p className={s.label}>AXe for Mac</p>
              <h3>Start AXe Server from the menu bar.</h3>
              <p>Pair devices and share simulators and builds from your desktop. On a headless Mac, start the same server from the CLI.</p>
              <div className={s.links}>
                <Link href="/mac">Explore AXe for Mac <ChevronRight /></Link>
                <Link href="/docs/remote-services">Server setup <ChevronRight /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className={s.vpn} id="developer-vpn">
          <RemoteInstall>
            <p className={s.label}><Cloud size={22} /> Developer VPN · Beta</p>
            <h2>Xcode over<br /><span>the internet.</span></h2>
            <p className={s.lede}>Developer VPN connects your iPhone or iPad to Xcode on your Mac at home or your agent’s Mac in the cloud.</p>
            <p className={s.network}>You approve pairing on your device. Your agent uses Xcode to build the app on the Mac, then install, run and debug it directly on your device.</p>
            <div className={s.links}>
              <Link className={s.primary} href="/developer-vpn">Explore Developer VPN <ChevronRight /></Link>
              <Link href="/cloud-agents">See the case study <ChevronRight /></Link>
            </div>
          </RemoteInstall>
        </section>

        <section className={s.builds} id="builds">
          <Package className={s.package} strokeWidth={1.4} aria-hidden="true" />
          <div>
            <p className={s.label}>Install builds</p>
            <h2>From your Mac to your device.</h2>
            <p>Use Xcode to sign an ad hoc build of your iOS app. Publish it with AXe, then choose it from the builds list in AXe Mirror and tap Install. No TestFlight upload required.</p>
          </div>
          <Link href="/builds">Install a build <ChevronRight /></Link>
        </section>

        <section className={s.tour} id="tour">
          <div className={s.center}>
            <p className={s.label}>The AXe tour · 35 seconds</p>
            <h2>From the first prompt<br /><span>to your phone.</span></h2>
          </div>
          <Tour />
        </section>

        <section className={s.setup} id="get-started">
          <h2>Get started <span>with AXe.</span></h2>
          <p className={s.lede}>Choose the CLI or the desktop app for your Mac. Add Mirror if you want to connect from an iPhone or iPad.</p>
          <div className={s.products}>
            <article>
              <Image src="/icon.png" alt="" width={68} height={68} />
              <h3>AXe CLI</h3>
              <p>For coding agents, scripts and CI/CD. Install with Homebrew on your development Mac or a headless macOS runner.</p>
              <div className={s.installAction}><Command text={brew} /></div>
              <Link href="/cli">Explore AXe CLI <ChevronRight /></Link>
            </article>
            <article>
              <Image src="/mac/axe-for-mac.png" className={s.macIcon} alt="" width={68} height={68} />
              <h3>AXe for Mac</h3>
              <p>On your own Mac, manage servers from the menu bar and open a remote simulator in the viewer. The app includes the CLI.</p>
              <div className={s.installAction}>
                <a href={MAC_APP_URL} className={s.macDownload}><Download /> Download for Mac</a>
              </div>
              <Link href="/mac">Explore AXe for Mac <ChevronRight /></Link>
            </article>
            <article>
              <Image src="/mirror/axe-mirror.png" className={s.mirrorIcon} alt="" width={68} height={68} />
              <h3>AXe Mirror</h3>
              <p>The free client for iPhone and iPad. Pair with a Mac to control its simulators, install builds or connect your device to Xcode.</p>
              <div className={s.installAction}><AppStoreBadge /></div>
              <Link href="/mirror">Explore AXe Mirror <ChevronRight /></Link>
            </article>
          </div>
          <details className={s.commands}>
            <summary>After installing the CLI <ChevronRight /></summary>
            <div className={s.steps}>
              {setup.map(([label, text]) => <div key={text}><p>{label}</p><Command text={text} /></div>)}
            </div>
          </details>
          <div className={s.links}>
            <Link href="/docs/installation">Requirements and installation <ChevronRight /></Link>
            <Link href="/docs/changelog">Release notes <ChevronRight /></Link>
          </div>
        </section>

        <section className={s.community}>
          <h2>Contribute to AXe</h2>
          <p>AXe is open source under GPLv3. Report a bug, contribute code or support the project.</p>
          <div className={s.links}>
            <a href="https://github.com/cameroncooke/AXe"><Github /> GitHub</a>
            <a href="https://github.com/cameroncooke/AXe/issues">Issues <ArrowUpRight /></a>
            <Link href="/docs/contributing">Contributing guide <ChevronRight /></Link>
            <a href="https://buymeacoffee.com/cameroncooke">Support AXe <ArrowUpRight /></a>
          </div>
        </section>
      </div>
    </ToolShell>
  )
}
