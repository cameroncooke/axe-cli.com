"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ChevronRight, Laptop, Smartphone } from "lucide-react"
import s from "./streaming.module.css"

export default function ViewerGuide() {
  const [mac, setMac] = useState(false)

  return (
    <section className={s.viewer} id="viewer">
      <div>
        <h2>Connect from <span>your device.</span></h2>
        <div className={s.switcher} role="group" aria-label="Choose your viewer">
          <button aria-pressed={!mac} onClick={() => setMac(false)}><Smartphone size={17} />iPhone or iPad</button>
          <button aria-pressed={mac} onClick={() => setMac(true)}><Laptop size={18} />Another Mac</button>
        </div>
        <div aria-live="polite">
          {mac ? (
            <>
              <h3>AXe for Mac</h3>
              <p>Choose <strong>Connect to Another Mac</strong> and enter the code. Select a simulator in the built-in viewer’s sidebar.</p>
              <p>Click to tap, drag to swipe or type with your Mac’s keyboard.</p>
            </>
          ) : (
            <>
              <h3>AXe Mirror</h3>
              <p>Tap <strong>Pair with your Mac</strong>. Scan the QR code or enter the pairing code. Connect to the Mac and choose a simulator.</p>
              <p>Use your fingers to scroll, pinch and tap in the app running on that Mac.</p>
            </>
          )}
        </div>
        <div className={s.actions}>
          <Link href={mac ? "/mac#another-mac" : "/mirror"}>{mac ? "Explore the Mac viewer" : "Explore AXe Mirror"} <ChevronRight size={17} /></Link>
          <Link href="/docs/quick-start#connect-from-another-device">Pairing guide <ChevronRight size={17} /></Link>
        </div>
      </div>
      <div className={s.preview}>
        {mac ? (
          <div className={s.window}>
            <Image src="/mac/window.jpg" alt="AXe for Mac with a simulator selected and Maps open." width={1900} height={1197} sizes="(max-width: 800px) 90vw, 48vw" />
          </div>
        ) : (
          <div className={s.phones}>
            <Image src="/mirror/app-pair.jpg" alt="Enter the Mac’s pairing code in AXe Mirror." width={598} height={1300} />
            <Image src="/mirror/app-stream.jpg" alt="Control Maps in a remote simulator with AXe Mirror." width={598} height={1300} />
          </div>
        )}
      </div>
    </section>
  )
}
