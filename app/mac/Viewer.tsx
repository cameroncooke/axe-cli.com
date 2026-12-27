"use client"

import Image from "next/image"
import { BatteryFull, Pause, Play, Wifi } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import s from "./mac.module.css"

export default function Viewer() {
  const [builds, setBuilds] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [manual, setManual] = useState<boolean | null>(null)
  const player = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = player.current!
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    function update() {
      if (!builds && visible && (manual ?? !motion.matches)) video.play().catch(() => {})
      else video.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(video)
    motion.addEventListener("change", update)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", update)
    }
  }, [builds, manual])

  return (
    <>
      <div className={s.switcher} role="group" aria-label="Preview another Mac">
        <button aria-pressed={!builds} onClick={() => setBuilds(false)}>Simulators</button>
        <button aria-pressed={builds} onClick={() => setBuilds(true)}>Builds</button>
      </div>
      <div className={s.computer}>
        <div className={s.display}>
          <div className={s.bar} aria-hidden="true"><b>AXe</b> File Edit View Window Help <BatteryFull /><Wifi />9:41 AM</div>
          <div className={s.window} hidden={builds}>
            <Image src="/mac/window.jpg" width={1900} height={1197} sizes="(max-width: 960px) 80vw, 810px"
              alt="Studio Mac streams an iPhone 17 Pro simulator in the AXe viewer. The sidebar lists simulators and builds." />
            <video ref={player} src="/cloud-agents/story/simulator.mp4" muted loop playsInline preload="none"
              onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
              aria-label="Trips running in the remote simulator" />
          </div>
          {builds && (
            <div className={s.window}>
              <Image src="/docs/mac/builds.jpg" width={1800} height={1187} sizes="(max-width: 960px) 80vw, 810px"
                alt="The Builds view lists available builds and offers Send to iPhone in the inspector." />
            </div>
          )}
        </div>
      </div>
      <div className={s.caption}>
        {!builds && (
          <button onClick={() => setManual(!playing)} aria-label={playing ? "Pause simulator demo" : "Play simulator demo"}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        )}
        <p aria-live="polite">
          {builds
            ? <>Connect to the same Mac in AXe Mirror. Choose <strong>Send to iPhone</strong> on your laptop, then tap Install on your phone.</>
            : <>Click to tap, drag to swipe or type on your keyboard. AXe sends your input back to the simulator on the other Mac.</>}
        </p>
      </div>
    </>
  )
}
