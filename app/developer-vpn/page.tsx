import { siteMetadata } from "../_components/site-metadata"
import Link from "next/link"
import { ChevronRight, Cloud, Laptop, LockKeyhole, Smartphone } from "lucide-react"
import Orbit from "../cloud-agents/Orbit"
import { ToolShell } from "../_components/tool-page"
import { TunnelDiagram } from "../mirror/_components/diagrams"
import Route from "./Route"
import s from "./vpn.module.css"

export const metadata = siteMetadata(
  "/developer-vpn",
  "Developer VPN | Run and debug iOS apps with Xcode over the internet",
  "Connect Xcode to your iPhone or iPad over the internet. Build on your home Mac or a cloud Mac, then install, run and debug your app on the device.",
)

export default function DeveloperVPNPage() {
  return (
    <ToolShell>
      <div className={s.page}>
        <section className={s.hero}>
          <p className={s.label}><LockKeyhole size={20} />Developer VPN · Beta</p>
          <h1>Xcode on a remote Mac.<br /><span>Your app on your device.</span></h1>
          <p>Developer VPN connects your iPhone or iPad to Xcode over the internet. You or your agent can select it as the run destination. Xcode builds your app on the Mac, then installs, runs and debugs it directly on your device.</p>
          <div className={s.links}>
            <Link className={s.primary} href="/docs/developer-vpn">Set up Developer VPN <ChevronRight /></Link>
            <Link href="/cloud-agents#iphone">Watch Xcode install an app <ChevronRight /></Link>
          </div>
          <div className={s.orbit}><Orbit /></div>
        </section>
        <section className={s.content}>
          <p className={s.label}><Smartphone size={21} />Physical devices</p>
          <h2>Keep the debugger <span>connected.</span></h2>
          <p>When a feature needs the camera or a sensor, run it on the device in your hand. Xcode can stop at a breakpoint while you reproduce the issue.</p>
          <div className={s.options}>
            <div>
              <Laptop />
              <h3>Your Mac at home</h3>
              <p>Turn on Wireless Bridge in AXe for Mac. Connect through AXe Mirror and pair your device with Xcode. Your iPhone or iPad then appears in Xcode as a run destination.</p>
              <Link href="/mac">Explore AXe for Mac <ChevronRight /></Link>
            </div>
            <div>
              <Cloud />
              <h3>An agent in the cloud</h3>
              <p>You approve pairing on your device. Your agent uses Xcode on the cloud Mac to build, install, run and debug your app. It can also control the app with AXe.</p>
              <Link href="/docs/developer-vpn#a-cloud-mac">Set up a cloud Mac <ChevronRight /></Link>
            </div>
          </div>
        </section>
        <section className={s.content} id="security">
          <p className={s.label}><LockKeyhole size={21} />How it works</p>
          <h2 className={s.securityTitle}>End-to-end encryption.<br /><span>Between paired devices.</span></h2>
          <p>Developer VPN carries Xcode’s connection over encrypted QUIC, using the open-source iroh library. The encryption endpoints are AXe’s Wireless Bridge on the Mac and AXe Mirror’s VPN extension on your iPhone or iPad.</p>
          <Route />
          <div className={s.facts}>
            <div>
              <h3>App privacy</h3>
              <p>AXe Mirror has no accounts, analytics, advertising or tracking. The relay records limited operational data, described below.</p>
            </div>
            <div>
              <h3>Public-key authentication</h3>
              <p>Pairing exchanges public keys. Each endpoint accepts only its paired device; other devices are refused. The connection requires no account or password.</p>
            </div>
            <div>
              <h3>Traffic scope</h3>
              <p>App installs, launches, debugging, logs and device information use the tunnel. It adds one route to the Mac and changes no DNS. Other apps keep their usual network routes.</p>
            </div>
          </div>
          <details className={s.privacy}>
            <summary>What can AXe see?</summary>
            <div className={s.privacyBody}>
              <p><strong>The relay cannot read your content and does not store it.</strong> It has no encryption key. AXe runs the relay, hosted by Hetzner in Germany. It sees IP addresses and public connection IDs, and keeps short-lived operational logs and totals, such as connection counts and traffic volume.</p>
              <p><strong>AXe Mirror has no analytics or tracking.</strong> It has no accounts or advertising. The tunnel uses end-to-end encrypted QUIC through the open-source iroh library. It has one route, to your Mac, and changes no DNS.</p>
            </div>
          </details>
          <div className={s.links}>
            <Link href="/docs/developer-vpn#is-it-safe">Read the full security notes <ChevronRight /></Link>
            <Link href="/mirror/privacy#developer-vpn">Privacy policy <ChevronRight /></Link>
          </div>
        </section>
        <section className={s.trust}>
          <h2>Choose which Mac <span>to trust.</span></h2>
          <p>Pair only with a Mac you trust. Xcode can install apps, read device information and debug builds. Disconnect in AXe Mirror when you finish.</p>
          <details>
            <summary>What goes through Developer VPN?</summary>
            <p>Only traffic between your device and the paired Mac uses the encrypted connection. Your web browsing and mail keep their usual routes.</p>
            <TunnelDiagram />
          </details>
          <details>
            <summary>How does Xcode reach my device?</summary>
            <p>The Wireless Bridge on the Mac tells Xcode your device is still there and passes Xcode’s connection through the tunnel. Xcode works as it does on your own Wi-Fi, and still checks that your device trusts that Mac. The tunnel gives Xcode a path to your device. Only you can give it permission, on the device, with its passcode and a code.</p>
          </details>
          <details>
            <summary>Does AXe Mirror need to stay open?</summary>
            <p>No. Once the VPN is connected you can switch to another app. The VPN is a separate part of AXe Mirror that runs in the background, and iOS shows it as connected in Settings. It and the Wireless Bridge on the Mac carry Xcode’s traffic, and nothing in between can read it. To stop it, choose Disconnect VPN in AXe Mirror.</p>
          </details>
          <details>
            <summary>How does this differ from simulator streaming?</summary>
            <p>With <Link href="/streaming">simulator streaming</Link>, the app runs in a simulator on the Mac. With Developer VPN, AXe Mirror connects your device to Xcode. The app runs on your iPhone or iPad and the debugger stays on the Mac.</p>
          </details>
          <details>
            <summary>Do I need Developer VPN to install a build?</summary>
            <p>Use <Link href="/builds">Install builds</Link> to try a signed ad hoc build from AXe Mirror without the VPN. Choose Developer VPN when Xcode needs a live connection to your device.</p>
          </details>
          <div className={s.links}>
            <Link href="/docs/developer-vpn#what-you-need">Requirements and beta limits <ChevronRight /></Link>
            <Link href="/mirror">Get AXe Mirror <ChevronRight /></Link>
          </div>
        </section>
      </div>
    </ToolShell>
  )
}
