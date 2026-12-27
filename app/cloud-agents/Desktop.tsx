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

// Coordinates share the scene’s desktop and portrait aspect ratios. The paths
// extend behind both illustrations, including the MacBook as its lid opens.
function Signal({ path }: { path: string }) {
  return (
    <g className={s.signal}>
      <path d={path} stroke="#378bff" strokeWidth="8" opacity=".14" />
      <path d={path} stroke="#60cdff" strokeWidth="2" opacity=".75" />
      <path d={path} stroke="#bcfaff" strokeWidth="3.5" pathLength="1" className={s.stream} />
      <path d={path} stroke="#ac9dff" strokeWidth="3.5" pathLength="1" className={s.input} />
    </g>
  )
}

function Connection() {
  return (
    <>
      <svg viewBox="0 0 1000 350" aria-hidden="true" className={s.landscape}>
        <Signal path="M155 45 C255 45 197 155 300 155" />
        <Signal path="M145 197 C217 197 220 155 300 155" />
      </svg>
      <svg viewBox="0 0 1000 950" aria-hidden="true" className={s.portrait}>
        <Signal path="M378 148 C620 240 355 320 355 645" />
        <Signal path="M620 148 C450 240 355 320 355 645" />
      </svg>
    </>
  )
}

function CloudAgent() {
  return (
    <svg className={s.cloud} viewBox="0 0 160 106" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="cloud-edge" x1=".5" y1="0" x2=".5" y2="1">
          <stop stopColor="#edfeff" />
          <stop offset=".55" stopColor="#76ddff" />
          <stop offset="1" stopColor="#436cf6" />
        </linearGradient>
        <radialGradient id="cloud-volume" cx=".4" cy=".05" r=".95">
          <stop stopColor="#7befff" />
          <stop offset=".4" stopColor="#279ef6" />
          <stop offset=".85" stopColor="#2854d1" />
          <stop offset="1" stopColor="#122874" />
        </radialGradient>
      </defs>
      <path d="M35 98a31 31 0 0 1-2-62 46 46 0 0 1 88 7 28 28 0 1 1 6 55Z"
        stroke="url(#cloud-edge)" strokeWidth="2" fill="url(#cloud-volume)" />
      <path d="M37 40a41 41 0 0 1 79 4M16 52q10-14 27-10M112 53q17-12 30 2"
        stroke="#daf8ff" strokeOpacity=".46" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M61 45l14 13-14 13m22 0h17" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Hosts() {
  const [cloud, setCloud] = useState(false)
  return (
    <div className={s.hosts} role="group" aria-label="Choose a simulator host for the demo" data-cloud={cloud}>
      <Connection />
      <button className={s.host} aria-pressed={!cloud} onClick={() => setCloud(false)}>
        <span className={s.art} aria-hidden="true">
          <span className={s.mini}><i /><i /><i /><i /></span>
        </span>
        <strong>Mac mini at home</strong>
      </button>
      <button className={s.host} aria-pressed={cloud} onClick={() => setCloud(true)}>
        <span className={s.art}><CloudAgent /></span>
        <strong>Cloud agent</strong>
      </button>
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
    <div className={s.scene} ref={stage} data-playing={playing}>
      <video ref={video} hidden muted loop playsInline preload="metadata" src="/cloud-agents/story/simulator.mp4"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <Hosts />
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
