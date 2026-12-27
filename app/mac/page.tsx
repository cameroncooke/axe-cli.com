import { siteMetadata } from "../_components/site-metadata"
import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowDown, ChevronRight, Download, Laptop, LockKeyhole, MonitorSmartphone, Plus } from "lucide-react"
import { AppStoreBadge, Code, MAC_APP_URL, OtherTools, ToolShell } from "../_components/tool-page"
import MenuBarShot from "./MenuBarShot"
import Viewer from "./Viewer"
import s from "./mac.module.css"

const TITLE = "AXe for Mac | Share simulators and builds"
const DESCRIPTION =
  "Share simulators and builds from your menu bar. Control another Mac’s simulator or connect Xcode to a remote iPhone or iPad."

export const metadata = siteMetadata("/mac", TITLE, DESCRIPTION)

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
        both use the same services and paired devices.
      </>
    ),
  },
  {
    q: "Should I use the app or the command line?",
    a: (
      <>
        Use the app on a Mac you sit at. Use <Code>axe remote</Code> on a Mac with no screen, in a script, or when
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
        No. AXe for Mac and remote services need Apple silicon. The <Code>axe</Code> command&apos;s UI automation still runs
        on Intel.
      </>
    ),
  },
]

function DownloadButton() {
  return <a href={MAC_APP_URL} className={s.download}><Download size={18} />Download for Mac</a>
}

export default function MacPage() {
  return (
    <ToolShell current="mac">
      <div className={s.page}>
        <section className={s.hero} id="what-it-is-for">
          <div>
            <p className={s.label}><MonitorSmartphone size={22} />AXe for Mac</p>
            <h1>Your Mac.<br /><span>Within reach.</span></h1>
            <p className={s.body}>
              Share this Mac’s simulators and builds from the menu bar. Use the built-in viewer to control a simulator on another Mac.
            </p>
            <div className={s.actions}>
              <DownloadButton />
              <Link href="#another-mac">See the viewer <ArrowDown size={16} /></Link>
            </div>
            <p className={s.needs}>{NEEDS}</p>
          </div>
          <MenuBarShot />
        </section>

        <section className={s.viewer} id="another-mac">
          <p className={s.label}><Laptop size={22} />Mac to Mac</p>
          <h2>A remote simulator.<br /><span>In its own window.</span></h2>
          <p className={s.body}>
            Choose <strong>Connect to Another Mac</strong> to follow your agent’s work, try a change or send a build to your iPhone.
          </p>
          <Viewer />
        </section>

        <section className={s.vpn} id="developer-vpn">
          <div>
            <p className={s.label}><LockKeyhole size={20} />Developer VPN · Beta</p>
            <h2>Xcode over<br /><span>the internet.</span></h2>
            <p className={s.body}>
              Turn on Wireless Bridge in the menu bar. Developer VPN connects your iPhone or iPad to Xcode on this Mac. Xcode builds your app here, then installs, runs and debugs it on your device.
            </p>
            <div className={s.actions}>
              <Link href="/developer-vpn">Explore Developer VPN <ChevronRight size={17} /></Link>
              <Link href="/docs/developer-vpn">Setup guide <ChevronRight size={17} /></Link>
            </div>
          </div>
          <Image
            src="/cloud-agents/story/desk.webp"
            width={1280}
            height={1114}
            sizes="(max-width: 800px) 100vw, 50vw"
            alt="AXe Mirror shows Xcode connected to the iPhone through Developer VPN on a cloud Mac."
          />
        </section>

        <section id="get-started" className={s.setup}>
          <h2>Connect your devices.</h2>
          <ol>
            <li>
              <h3>Install AXe for Mac.</h3>
              <p>Open AXe.dmg and drag AXe to Applications. The app includes the AXe CLI and keeps it up to date. You can skip the Homebrew install.</p>
              <Link href="/docs/installation#or-install-axe-for-mac">Installation guide <ChevronRight size={17} /></Link>
            </li>
            <li>
              <h3>Choose your services.</h3>
              <p>Open AXe and choose which services to run. AXe can open at login and restarts a service if it stops. The menu shows who’s connected.</p>
              <Link href="/docs/axe-for-mac">AXe for Mac guide <ChevronRight size={17} /></Link>
            </li>
            <li>
              <h3>Pair once.</h3>
              <p>Select <strong>Pair a Device</strong> from the menu. Scan the code in AXe Mirror on your iPhone or iPad. Only paired devices can connect.</p>
              <AppStoreBadge height={48} />
            </li>
          </ol>
        </section>

        <section id="faq" className={s.faq}>
          <h2>Frequently asked questions</h2>
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}<Plus size={20} aria-hidden="true" /></summary>
              <div>{item.a}</div>
            </details>
          ))}
        </section>

        <section className={s.end}>
          <h2>Get AXe for Mac</h2>
          <p className={s.needs}>{NEEDS}</p>
          <DownloadButton />
        </section>
      </div>
      <OtherTools current="mac" />
    </ToolShell>
  )
}
