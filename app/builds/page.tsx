import { siteMetadata } from "../_components/site-metadata"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowDown, ChevronRight, Package } from "lucide-react"
import { AppStoreBadge, Card, Code, Command, OtherTools, Section, Step, ToolShell } from "../_components/tool-page"
import { Workflow } from "../_components/workflow"
import s from "../_components/workflow.module.css"

const TITLE = "Install builds | AXe Mirror"
const DESCRIPTION = "Sign an ad hoc iOS build with Xcode and publish it from your Mac with AXe. Install it directly on a registered iPhone or iPad from the build list in AXe Mirror."

export const metadata = siteMetadata("/builds", TITLE, DESCRIPTION)

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "Does the build go through TestFlight?",
    a: "No. Your Mac shares the ad hoc build with your paired devices. You can install it as soon as Xcode finishes signing and AXe publishes it.",
  },
  {
    q: "Why does iOS ask me to install a certificate?",
    a: "iOS needs a trusted HTTPS connection to install an app. The first time you install from each Mac, AXe Mirror shows you how to install the certificate and enable trust in Settings. You can remove the certificate later in Settings.",
  },
  {
    q: "Does the build pass through a relay?",
    a: (
      <>
        Your devices connect directly when possible. If they need a relay, the transfer is still encrypted end to end.
        A download can resume if the connection drops. See{" "}
        <Link href="/docs/mirror#how-it-connects">how AXe Mirror connects</Link>.
      </>
    ),
  },
  {
    q: "Can I keep builds from different branches separate?",
    a: (
      <>
        Use <Code>--group</Code> with the build or publish command. Each group appears separately in AXe Mirror, so
        you can compare a feature branch with your main build.
      </>
    ),
  },
  {
    q: "What happens to old builds?",
    a: (
      <>
        Use <Code>axe remote builds</Code> to list or remove builds on the Mac. Removing a build leaves installed
        copies on your devices.
      </>
    ),
  },
]

export default function BuildsPage() {
  return (
    <ToolShell current="builds">
      <div className={s.page}>
        <section className={s.hero}>
          <div>
            <p className={s.label}><Package size={20} /> Install builds</p>
            <h1>Install directly<br /><span>from your Mac.</span></h1>
            <p>Xcode signs your iOS app. AXe publishes the ad hoc build to AXe Mirror. Choose a build and tap Install to try it on your iPhone or iPad, without a TestFlight upload.</p>
            <div className={s.links}>
              <Link href="#how-it-works">How it works <ArrowDown size={18} /></Link>
              <Link href="/docs/mirror#install-your-builds">Build guide <ChevronRight size={18} /></Link>
            </div>
          </div>
          <Workflow kind="builds" />
        </section>

        <Section
          id="how-it-works"
          eyebrow="From Xcode to AXe Mirror"
          title="Publish once. Choose a build on your device."
          intro={
            <>
              Start AXe Server in the menu bar or run <Code>axe remote</Code> on the Mac.{" "}
              <Link href="/docs/quick-start#connect-from-another-device" className="text-axe-cyan">Pair AXe Mirror</Link> with that Mac.
            </>
          }
        >
          <div className="space-y-12">
            <Step n={1} title="Build and sign with Xcode">
              <p>Run this command on your Mac, or ask your coding agent to run it. AXe uses Xcode to archive your scheme and export an ad hoc build with your project’s signing settings.</p>
              <Command>{'axe remote build --project App.xcodeproj --scheme App --notes "New search field"'}</Command>
            </Step>
            <Step n={2} title="Choose a build in AXe Mirror">
              <p>Open your paired Mac, tap <strong>Apps</strong> and select your app. The build list shows the version and your notes. If you’re watching a simulator, you can also use the <strong>Build ready</strong> banner.</p>
            </Step>
            <Step n={3} title="Tap Install">
              <p>Confirm the installation in iOS, then open the app from the Home Screen. The app runs on the device itself. You can disconnect from the Mac and keep using it.</p>
            </Step>
          </div>
        </Section>

        <Section id="what-axe-does" eyebrow="Existing builds" title="Already have a signed IPA?">
          <div className={s.alternatives}>
            <Card title="Publish a build from CI/CD">
              Run this command on the paired Mac. AXe checks the signing profile and publishes the ad hoc IPA without rebuilding the app.
              <Command>axe remote publish App.ipa</Command>
            </Card>
            <Card title="Send a build from the Mac viewer">
              Open AXe for Mac and choose an app in the sidebar. Select a build and choose Send to iPhone. Connected iPhones and iPads get an invitation to install it.
              <Link href="/docs/axe-for-mac#builds">Mac viewer guide <ChevronRight size={18} /></Link>
            </Card>
          </div>
        </Section>

        <Section id="requirements" eyebrow="Requirements" title="Before your first install.">
          <div className={s.alternatives}>
            <Card title="On your Mac">
              Use an Apple silicon Mac with Xcode and AXe 2.2 or later. Set up signing for your Apple developer team.
              AXe for Mac includes the CLI.
              <Link href="/docs/installation">Mac installation options <ChevronRight size={18} /></Link>
            </Card>
            <Card title="On your iPhone or iPad">
              Register the device with your Apple developer team and include it in the build’s provisioning profile. Use AXe Mirror 1.2 or later for installs, or 1.3 or later for Send to iPhone.
              <Link href="/mirror">Explore AXe Mirror <ChevronRight size={18} /></Link>
            </Card>
          </div>
        </Section>

        <Section id="faq" eyebrow="Questions" title="About your builds.">
          <div className="divide-y divide-axe-dark-600/40">
            {FAQ.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-medium text-white marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="shrink-0 text-2xl leading-none text-axe-cyan transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="pb-6 leading-relaxed text-axe-text-secondary [&_a]:text-axe-cyan [&_a:hover]:text-axe-cyan-light [&_strong]:font-medium [&_strong]:text-axe-text-primary">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
          <Link className={s.more} href="/docs/mirror#install-your-builds">Build commands and options <ChevronRight size={18} /></Link>
        </Section>

        <section className={s.download}>
          <h2>Get AXe Mirror</h2>
          <p>Free for iPhone and iPad.</p>
          <AppStoreBadge height={60} />
        </section>
      </div>
      <OtherTools current="builds" />
    </ToolShell>
  )
}
