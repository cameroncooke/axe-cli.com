"use client"

import Image from "next/image"
import { Hand } from "lucide-react"
import { useState, type MouseEvent } from "react"
import s from "./mirror.module.css"

const places = [{ x: 55, y: 74 }, { x: 32, y: 49 }, { x: 69, y: 36 }]

export default function MirrorDemo() {
  const [touch, setTouch] = useState({ ...places[0], count: 0 })

  function tap(event: MouseEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const count = touch.count + 1
    const point = event.detail === 0 ? places[count % places.length] : {
      x: (event.clientX - bounds.left) / bounds.width * 100,
      y: (event.clientY - bounds.top) / bounds.height * 100,
    }
    setTouch({ ...point, count })
  }

  // Both captures show the same region of Kyoto, at different sizes.
  const mark = <span key={touch.count} aria-hidden="true" className={s.mark}
    style={{ left: touch.x + "%", top: touch.y + "%" }} />

  return (
    <figure className={s.demo}>
      <div className={s.stage}>
        <div className={s.mac}>
          <Image priority src="/mac/window.jpg" width={1900} height={1197} sizes="(max-width: 800px) 80vw, 580px"
            alt="A simulator in AXe for Mac shows the same map of Kyoto." />
          <div className={s.map}>{mark}</div>
        </div>
        <div className={s.phone}>
          <div className={s.display}>
            <Image priority src="/mirror/app-stream.jpg" width={598} height={1300} sizes="(max-width: 800px) 33vw, 220px"
              alt="AXe Mirror on an iPhone with controls beside the simulator." />
            <button type="button" onClick={tap} className={s.map}
              aria-label="Demo. Place a touch on the iPhone map and see it in the simulator on the Mac.">
              {mark}
            </button>
          </div>
        </div>
      </div>
      <figcaption><Hand size={17} />Tap the iPhone map. Watch the Mac.</figcaption>
    </figure>
  )
}
