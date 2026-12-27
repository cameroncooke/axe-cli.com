import type { Metadata } from "next"
import Link from "next/link"
import { ISSUES_URL, MirrorPage } from "../_components/mirror-page"

const TITLE = "AXe Mirror Privacy Policy"
const DESCRIPTION =
  "AXe Mirror has no accounts, no analytics, no advertising and no tracking. This page explains what the app stores on your device, how video, touches and builds travel, and what its optional Developer VPN carries."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: "https://axe-cli.com/mirror/privacy",
  },
}

export default function MirrorPrivacyPage() {
  return (
    <MirrorPage
      title="Privacy Policy"
      lede="AXe Mirror is an app for iPhone and iPad that shows an iOS Simulator running on your Mac, sends your touches back to it, and installs builds of your own apps from that Mac. Its optional Developer VPN lets Xcode on that Mac reach the device when it is on another network. This policy covers the AXe Mirror app."
      note="Effective 20 December 2026"
    >
      <h2>Summary</h2>
      <p>
        AXe Mirror has no accounts, no analytics, no advertising and no tracking. The developer collects no personal
        data through it. That includes the Developer VPN: no data from it is collected, and none is sold, used or
        disclosed to anyone for any purpose.
      </p>

      <h2>What the app stores on your device</h2>
      <p>The app stores only these things, and only on your device:</p>
      <ul>
        <li>
          <strong>The list of Macs it has been paired with:</strong> each Mac&apos;s name, ID and relay address. The
          list is stored in the app&apos;s own files and is removed with the app.
        </li>
        <li>
          <strong>Its own identity key.</strong> This is a random number kept in the device&apos;s Keychain. It never
          leaves the device. iOS may keep Keychain items after an app is removed, so if you reinstall the app it reuses
          the same key. Erasing the device removes it.
        </li>
        <li>
          <strong>Its Developer VPN key, and a VPN configuration for each Mac you connect it to.</strong> The key is a
          second random number in the device&apos;s Keychain, separate from the identity key, and it never leaves the
          device. The configuration is kept by iOS, holds that Mac&apos;s public ID, and is listed in Settings › General ›
          VPN &amp; Device Management, where you can delete it. No configuration is added until you choose Connect VPN.
        </li>
        <li>
          <strong>A build you have asked to install.</strong> The app holds it in its temporary files while iOS installs
          it. iOS can clear those files at any time, and they are removed with the app.
        </li>
        <li>
          <strong>A certificate for installing builds.</strong> Your Mac makes it and sends it to the app. It is
          explained under <Link href="#builds">Builds you install</Link>.
        </li>
      </ul>

      <h2>Permissions</h2>
      <ul>
        <li>
          <strong>Camera.</strong> Used only to scan the pairing QR code. Images are processed on the device and are
          never stored or sent.
        </li>
        <li>
          <strong>Local network.</strong> Used to connect directly to your own Mac, and to list the Macs on your own
          network that can be paired with. A Mac announces only its name there.
        </li>
        <li>
          <strong>VPN configuration.</strong> iOS asks before the app may add one, the first time you choose Connect
          VPN. The app adds none without that.
        </li>
      </ul>

      <h2>How video, touches and builds travel</h2>
      <p>
        Video, touches and builds travel between your own devices and are end-to-end encrypted. When your devices cannot connect
        directly, the encrypted traffic passes through a relay operated by the AXe project, hosted by Hetzner in
        Germany. If that relay is unavailable, it passes through public relays operated by the iroh project (n0, Inc.).
      </p>
      <p>
        A relay necessarily sees the IP addresses and public connection IDs of the devices that use it. It cannot read
        the content.
      </p>
      <p>
        The AXe relay keeps short-lived operational logs and aggregate counts, such as the number of connections and the
        volume of traffic, for running the service. It does not keep video, touch data or builds.
      </p>

      <h2 id="developer-vpn">The Developer VPN</h2>
      <p>
        The Developer VPN is optional and is off until you turn it on for a Mac you have paired. It exists so that
        Xcode on that Mac can reach your device for development when the two are on different networks.
      </p>
      <ul>
        <li>
          <strong>What it carries.</strong> Traffic between your device and that Mac, and nothing else. The tunnel has
          one route, to the Mac&apos;s end of it. It is not the device&apos;s default route and it does not change its DNS, so
          your browsing and your other apps&apos; traffic never enter it.
        </li>
        <li>
          <strong>Who is at the other end.</strong> Only the Mac you paired. Each side knows the other by the public key
          it was given when you paired, and any other device is refused.
        </li>
        <li>
          <strong>How it travels.</strong> As the rest does: end-to-end encrypted between your two devices, directly
          when they can connect and through a relay when they cannot. A relay sees the IP addresses and public
          connection IDs of the two devices, and cannot read the content.
        </li>
        <li>
          <strong>What is collected.</strong> Nothing. The developer runs no VPN server, receives none of the traffic
          and keeps no record of it. No data from the VPN is sold, used or disclosed to third parties for any purpose.
        </li>
        <li>
          <strong>What the Mac can do.</strong> While the VPN is on, software on that Mac can connect to your device as
          it could on your own Wi-Fi. A Mac your device already trusts for development can install apps on it, read
          information about it and debug your builds. Connect only to a Mac that is yours.
        </li>
      </ul>
      <p>
        Disconnect VPN in the app, or the VPN switch in Settings, stops it. Forgetting the Mac in the app removes its
        configuration.
      </p>

      <h2 id="builds">Builds you install</h2>
      <p>
        If you install a build of your own app, your Mac sends it to AXe Mirror over the same encrypted connection. Nobody
        else receives it, and nothing is uploaded to Apple or to the AXe project.
      </p>
      <p>
        iOS installs an app only over a secure connection to a name it trusts. So the app hands the build to iOS from your
        own device, and the first time you install one it asks you to trust a certificate in Settings. Your Mac makes that
        certificate and discards the key that signed it. It can vouch only for the three names the app uses for this, all
        of which point back to your own device, so trusting it gives nobody a way to pass for another site. You can remove
        it in Settings › General › VPN &amp; Device Management.
      </p>

      <h2>DNS lookups</h2>
      <p>
        The app looks up small public DNS records under axe-cli.com to learn the relay list and settings, and the names
        under which it hands a build to iOS.
      </p>

      <h2>The demo</h2>
      <p>
        When you use the demo, the touches you make are sent to a demo simulator run by the AXe project, and its screen
        is sent to you. Nothing that identifies you is stored.
      </p>

      <h2>Children</h2>
      <p>AXe Mirror is a developer tool and is not directed at children.</p>

      <h2>Changes to this policy</h2>
      <p>When this policy changes, this page will be updated and will show the new date.</p>

      <h2>Contact</h2>
      <p>
        For questions about this policy, open an issue on the{" "}
        <a href={ISSUES_URL}>AXe GitHub repository</a>.
      </p>
    </MirrorPage>
  )
}
