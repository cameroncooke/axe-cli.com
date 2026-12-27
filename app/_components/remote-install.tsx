"use client"

import { CircleCheck, Cloud, Hand, Pause, Play, RotateCcw } from "lucide-react"
import { useEffect, useRef, useState, type ReactNode } from "react"
import s from "./remote-install.module.css"

// These cues follow the connection, install progress and launch in desk.mp4.
const stages = [
  { at: 0, label: "Connect through Developer VPN", actor: "you", caption: "Connect to Xcode with Developer VPN." },
  { at: 2.6, label: "Build Trips on the cloud Mac", actor: "agent", caption: "Your agent starts the build in Xcode." },
  { at: 5.45, label: "Install from Xcode", actor: "agent", caption: "Xcode installs the app on your iPhone." },
  { at: 8.95, label: "Check the Home Screen", actor: "agent", caption: "The new build appears on your Home Screen." },
  { at: 11.4, label: "Launch the app", actor: "agent", caption: "Xcode runs the app on your iPhone." },
  { at: 13.25, label: "Tap Scan ticket remotely", actor: "agent", caption: "The agent taps Scan ticket through AXe." },
  { at: 15.35, label: "Scan the ticket yourself", actor: "you", caption: "Point the camera at the ticket." },
  { at: 19.1, label: "Check the booking", actor: "you", caption: "The booking opens on your iPhone." },
]

export default function RemoteInstall({ children, caseStudy = false }: { children: ReactNode; caseStudy?: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [ended, setEnded] = useState(false)
  const pausedByUser = useRef(false)
  const index = stages.filter(stage => stage.at <= time).length - 1
  const stage = stages[index]

  useEffect(() => {
    const player = video.current!
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause()
      else if (entry.intersectionRatio >= .7 && !motion.matches && !pausedByUser.current && !player.ended) {
        player.play().catch(() => {})
      }
    }, { threshold: [0, .7] })
    observer.observe(player)
    const stop = () => { if (motion.matches) player.pause() }
    motion.addEventListener("change", stop)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", stop)
    }
  }, [])

  function start(at: number) {
    const player = video.current!
    pausedByUser.current = false
    player.currentTime = at
    player.play().catch(() => {})
  }

  function toggle() {
    const player = video.current!
    if (player.paused) start(player.ended ? 0 : player.currentTime)
    else {
      pausedByUser.current = true
      player.pause()
    }
  }

  return (
    <>
      <div>
        {children}
        {caseStudy && (
          <ol className={s.chapters} aria-label="Install demo chapters">
            {stages.map(({ label, at, actor }, i) => (
              <li key={label}>
                <button data-actor={actor} onClick={() => start(at)} aria-current={!ended && index === i ? "step" : undefined} data-done={ended || i < index}>
                  <CircleCheck size={17} />{label}
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
      <figure className={s.demo} data-actor={stage.actor}>
        <video ref={video} muted playsInline preload="none" src="/cloud-agents/story/desk.mp4" poster="/cloud-agents/story/desk.webp"
          aria-label="The agent runs Xcode on a cloud Mac. Installation progress appears on the iPhone Home Screen. Xcode opens the app, the agent taps Scan ticket and you scan a ticket."
          onPlaying={() => { setPlaying(true); setEnded(false) }} onPause={() => setPlaying(false)}
          onTimeUpdate={event => setTime(event.currentTarget.currentTime)}
          onSeeked={event => setEnded(event.currentTarget.ended)} onEnded={() => setEnded(true)} />
        <figcaption key={stage.at} className={s.cue}>
          <span className={s.actor}>
            {stage.actor === "agent" ? <><Cloud />Agent on the cloud Mac</> : <><Hand />You on your iPhone</>}
          </span>
          <strong>{stage.caption}</strong>
        </figcaption>
        <div className={s.controls}>
          <button onClick={toggle} aria-label={playing ? "Pause demo" : ended ? "Replay demo" : "Play demo"}>
            {playing ? <Pause /> : ended ? <RotateCcw /> : <Play />}
          </button>
          <input type="range" aria-label="Install demo timeline" min="0" max="20.6" step=".1" value={time}
            onChange={event => {
              const position = event.currentTarget.valueAsNumber
              setTime(position)
              video.current!.currentTime = position
            }} />
          <button onClick={() => start(0)}><RotateCcw />Replay install</button>
        </div>
      </figure>
    </>
  )
}
