"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { BatteryFull, Pause, Play, Search, Wifi } from "lucide-react"
import s from "./Desktop.module.css"

function Wallpaper() {
  return (
    <svg aria-hidden="true" className={s.wallpaper} viewBox="0 0 1600 1040" preserveAspectRatio="none">
      <defs>
        <linearGradient id="axe-sky" x2=".95" y2=".06">
          <stop stopColor="#09468f" />
          <stop offset=".46" stopColor="#119cdb" />
          <stop offset=".82" stopColor="#9fbafb" />
          <stop offset="1" stopColor="#efbad0" />
        </linearGradient>
        <linearGradient id="axe-swell" x2=".2" y2="1">
          <stop stopColor="#84efff" />
          <stop offset=".3" stopColor="#4299eb" />
          <stop offset=".75" stopColor="#4e42ce" />
          <stop offset="1" stopColor="#172f7b" />
        </linearGradient>
        <linearGradient id="axe-current" x2=".97" y2=".48">
          <stop stopColor="#1245c2" />
          <stop offset=".48" stopColor="#19227c" />
          <stop offset=".85" stopColor="#3c68e0" />
          <stop offset="1" stopColor="#87d8ff" />
        </linearGradient>
        <linearGradient id="axe-deep" x2=".17" y2="1">
          <stop stopColor="#013bd2" />
          <stop offset=".25" stopColor="#098fd6" />
          <stop offset=".7" stopColor="#03dffe" />
          <stop offset="1" stopColor="#357ee9" />
        </linearGradient>
      </defs>
      <rect width="1600" height="1040" fill="url(#axe-sky)" />
      <path d="M0 175 C400 92 535 -85 1030 55 S1390 426 1600 119 V1040 H0Z" fill="url(#axe-swell)" />
      <path d="M0 420 C190 433 390 28 690 -30 C380 74 278 527 0 619Z" fill="#184eca" opacity=".6" />
      <path d="M0 651 C468 484 717 849 1067 634 S1524 454 1600 225 V1040 H0Z" fill="url(#axe-current)" />
      <path d="M0 563 C333 743 523 1338 1188 829 S1500 564 1600 519 V1040 H0Z" fill="url(#axe-deep)" />
      <path d="M0 749 C498 875 537 1260 1356 793 L1600 623 V1040 H0Z" fill="url(#axe-current)" />
      <path d="M490 1040 C1040 1095 1308 841 1600 659 V1040Z" fill="url(#axe-swell)" />
    </svg>
  )
}

function SimulatorScreen() {
  return <canvas width={402} height={874} aria-hidden="true" />
}

function MacBook() {
  return (
    <div className={s.mac}>
      <div className={s.lid}>
        <div className={s.screen}>
          <Wallpaper />
          <div aria-hidden="true" className={s.menu}>
            <strong>AXe</strong> File <span>Edit</span> View <span>Window</span> Help
            <BatteryFull /><Wifi /><Search />9:41 AM
          </div>
          <div className={s.window}>
            <Image src="/mac/window.jpg" alt="AXe for Mac shows the simulator in a window on a MacBook." width={1900} height={1197} />
            <SimulatorScreen />
          </div>
        </div>
      </div>
    </div>
  )
}

function Connection() {
  return (
    <svg viewBox="0 0 200 100" className={s.signal} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="home-light">
          <stop stopColor="#2289fa" stopOpacity="0" />
          <stop offset=".4" stopColor="#25e9ff" />
          <stop offset=".68" stopColor="#7295ff" />
          <stop offset="1" stopColor="#176fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 17 }, (_, i) => (
        <path key={i} stroke="url(#home-light)" pathLength="1" opacity={i === 8 ? 1 : .28}
          strokeWidth={i === 8 ? 2 : .8} d={`M0 50 C55 ${-4 + 5*i} 95 ${114 - 6*i} 145 ${34+i} S185 40 200 50`} />
      ))}
    </svg>
  )
}

function AgentMac() {
  return (
    <div className={s.host}>
      <div className={s.mini} aria-hidden="true"><i /><i /><i /><i /></div>
      <strong>Mac mini at home</strong>
      <span>Agent running</span>
    </div>
  )
}

export default function Desktop() {
  const stage = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [manual, setManual] = useState<boolean | null>(null)

  useEffect(() => {
    const player = video.current!
    const scene = stage.current!
    // Draw one decoded frame into all three displays before the next browser paint.
    const screens = Array.from(scene.querySelectorAll("canvas"), canvas => canvas.getContext("2d")!)
    const paint = () => {
      for (const context of screens) {
        context.drawImage(player, 0, 0, context.canvas.width, context.canvas.height)
      }
    }
    let callback: number
    function nextFrame() {
      paint()
      callback = player.requestVideoFrameCallback(nextFrame)
    }
    callback = player.requestVideoFrameCallback(nextFrame)
    player.addEventListener("seeked", paint)
    player.addEventListener("loadeddata", paint)
    return () => {
      player.cancelVideoFrameCallback(callback)
      player.removeEventListener("seeked", paint)
      player.removeEventListener("loadeddata", paint)
    }
  }, [])

  useEffect(() => {
    const player = video.current!
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    function update() {
      if (visible && (manual ?? !still.matches)) player.play().catch(() => {})
      else player.pause()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = manual ? entry.isIntersecting : entry.intersectionRatio >= .65
      update()
    }, { threshold: [0, .65] })
    observer.observe(stage.current!)
    still.addEventListener("change", update)
    return () => {
      observer.disconnect()
      still.removeEventListener("change", update)
    }
  }, [manual])

  return (
    <div className={s.scene} ref={stage}>
      <video ref={video} hidden muted loop playsInline preload="metadata" src="/cloud-agents/story/simulator.mp4"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <Connection />
      <AgentMac />
      <MacBook />
      <div className={s.tablet}>
        <div className={s.picture}>
          <Image src="/mirror/app-stream.jpg" alt="The same simulator in AXe Mirror on iPad." width={598} height={1300} />
          <SimulatorScreen />
        </div>
        <div className={s.tools} />
        <div className={s.controls} />
      </div>
      <div className={s.phone}>
        <div className={s.mobileScreen}>
          <Image src="/mirror/app-stream.jpg" alt="The same simulator in AXe Mirror on iPhone." width={598} height={1300} />
          <SimulatorScreen />
        </div>
      </div>
      <button className={s.playback} aria-label={playing ? "Pause simulator demo" : "Play simulator demo"}
        onClick={() => setManual(!playing)}>
        {playing ? <Pause size={15} /> : <Play size={15} />}
      </button>
    </div>
  )
}
