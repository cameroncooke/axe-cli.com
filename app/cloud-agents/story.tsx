"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowDown, Check, ChevronRight, CirclePlay, Hand, Pause, RotateCcw, X } from "lucide-react"
import s from "./cloud.module.css"

const media = "/cloud-agents/story/"
const clamp = (value: number) => Math.max(0, Math.min(1, value))

// Leave both scenes in document order for short viewports, reduced motion and readers without JS.
export function Journey({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const page = root.current!
    const track = page.querySelector<HTMLElement>("[data-opening]")!
    const stage = track.querySelector<HTMLElement>(`.${s.stage}`)!
    const intro = track.querySelector<HTMLElement>(`.${s.intro}`)!
    const mirror = track.querySelector<HTMLElement>(`.${s.mirror}`)!
    const phone = intro.querySelector<HTMLElement>(`.${s.product}`)!
    const demo = mirror.querySelector<HTMLElement>(`.${s.demo}`)!
    const duo = demo.querySelector<HTMLElement>(`.${s.duo}`)!
    const frames = phone.querySelector<HTMLCanvasElement>(`.${s.frames}`)!
    const context = frames.getContext("2d")
    const scenes = Array.from(page.querySelectorAll<HTMLElement>("[data-scene]"))
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const anchor = track.querySelector<HTMLElement>("#simulator")!
    const sheets: HTMLImageElement[] = []
    let frame = 0
    let lastPose = -1
    let progress = 0
    let target = 0
    let previousTime = 0
    let layoutChanged = true

    // Copy just one of the twelve poses to the screen. Scaling the entire 4 × 3
    // background with the moving phone creates large intermediate surfaces in Safari.
    function renderFold(turn: number) {
      const pose = Math.round(turn * 60)
      if (pose === lastPose) return
      lastPose = pose
      track.style.setProperty("--flat", pose === 60 ? "visible" : "hidden")
      track.style.setProperty("--fold", pose === 60 ? "hidden" : "visible")
      const sheet = sheets[Math.floor(pose / 12)]
      if (pose === 0 || pose === 60 || !sheet?.naturalWidth || !context) {
        phone.style.removeProperty("--cover")
        frames.hidden = true
        return
      }
      const w = sheet.naturalWidth / 4
      const h = sheet.naturalHeight / 3
      if (frames.width !== w || frames.height !== h) {
        frames.width = w
        frames.height = h
      }
      context.clearRect(0, 0, w, h)
      context.drawImage(sheet, pose % 4 * w, Math.floor(pose % 12 / 4) * h, w, h, 0, 0, w, h)
      phone.style.setProperty("--cover", "hidden")
      frames.hidden = false
    }

    function update(now: number) {
      frame = 0
      if (!page.classList.contains(s.motion) || document.hidden) return
      const bounds = track.getBoundingClientRect()
      const height = stage.offsetHeight
      const distance = 65 - bounds.top
      if (distance > height * .1) target = 1
      else if (distance < height * .03) target = 0

      // Layout below the fold only changes when the page scrolls or resizes.
      if (layoutChanged) {
        layoutChanged = false
        const positions = scenes.map(scene => scene.getBoundingClientRect())
        positions.forEach(({ top, height }, i) => {
          const travel = clamp((window.innerHeight - top) / Math.min(window.innerHeight, height))
          const style = scenes[i].style
          const value = travel.toFixed(4)
          if (style.getPropertyValue("--journey") !== value) style.setProperty("--journey", value)
        })
      }

      const elapsed = previousTime ? Math.min(now - previousTime, 100) : 0
      previousTime = 0
      if (bounds.bottom < height * .85 || progress === target || !sheets.every(sheet => sheet.complete)) return
      progress = clamp(progress + elapsed / (target ? 3200 : -1150))
      const turn = progress * progress * (3 - 2 * progress)
      track.style.setProperty("--turn", turn.toFixed(4))
      renderFold(turn)
      intro.toggleAttribute("inert", turn > .32)
      mirror.toggleAttribute("inert", progress !== 1)
      if (progress !== target) {
        previousTime = now
        frame = requestAnimationFrame(update)
      }
    }

    function request() {
      layoutChanged = true
      if (!frame) frame = requestAnimationFrame(update)
    }

    let viewportWidth = 0
    let fits = false
    function apply() {
      const stacked = getComputedStyle(phone).position === "relative"
      // Safari's controls can resize the viewport mid-gesture. Keep the same scene
      // on touch screens until a width change (rotation or a split view resize).
      if (viewportWidth !== window.innerWidth || !matchMedia("(pointer: coarse)").matches) {
        viewportWidth = window.innerWidth
        const minimum = stacked ? Math.max(615, Math.min(900, viewportWidth + 245)) : 570
        fits = anchor.offsetHeight + 65 >= minimum
      }
      const animate = motion.matches && fits && !!context
      page.classList.toggle(s.motion, animate)
      if (animate) {
        mirror.toggleAttribute("inert", progress !== 1)
        if (!sheets.length) {
          const folder = matchMedia("(pointer: coarse), (max-width: 900px)").matches ? "compact/" : ""
          for (let i = 0; i < 5; i++) {
            const sheet = new window.Image()
            sheet.onload = sheet.onerror = request
            sheet.src = media + "duo/" + folder + "fold-" + i + ".webp"
            sheets.push(sheet)
          }
        }
        // The cover and the open device are 84.1 and 164.6 mm wide. Use one scale on both axes.
        const center = phone.offsetLeft + (stacked ? phone.offsetWidth / 2 : 0)
        const x = demo.offsetLeft + duo.offsetWidth / 2 - center
        const y = demo.offsetTop + duo.offsetHeight / 2 - phone.offsetTop - phone.offsetHeight / 2
        track.style.setProperty("--dx", x + "px")
        track.style.setProperty("--dy", y + "px")
        track.style.setProperty("--scale", String(duo.offsetWidth / phone.offsetWidth * 84.1 / 164.6))
        request()
      } else {
        progress = previousTime = target = 0
        track.style.removeProperty("--turn")
        renderFold(0)
        intro.inert = mirror.inert = false
        scenes.forEach(scene => scene.style.removeProperty("--journey"))
      }
    }
    apply()
    let resizeFrame = 0
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(resizeFrame)
      resizeFrame = requestAnimationFrame(apply)
    })
    for (const item of [page, anchor, phone, duo]) resize.observe(item)
    motion.addEventListener("change", apply)
    document.addEventListener("visibilitychange", request)
    window.addEventListener("scroll", request, { passive: true })
    window.addEventListener("resize", request)
    return () => {
      cancelAnimationFrame(frame)
      sheets.forEach(sheet => { sheet.onload = sheet.onerror = null })
      resize.disconnect()
      cancelAnimationFrame(resizeFrame)
      motion.removeEventListener("change", apply)
      document.removeEventListener("visibilitychange", request)
      window.removeEventListener("scroll", request)
      window.removeEventListener("resize", request)
    }
  }, [])
  return <div className={s.page} ref={root}>{children}</div>
}

const steps = [
  ["pair", "Pair with AXe Mirror", "Enter the one-time code from your agent. You can now open the Mac’s simulators."],
  ["vpn", "Connect Developer VPN", "For a real device, ask the agent to start the Wireless Bridge. Join Wi-Fi or a hotspot and tap Connect VPN."],
  ["xcode-pair", "Approve the Mac", "In Settings, open Developer Mode and select the Mac. Enter the six digits that AXe Mirror shows you."],
  ["xcode-connected", "Xcode connected", "The Mac can now run and debug your signed app. You can switch to mobile data."],
]

function Pairing() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [clip, title, caption] = steps[index]
  return (
    <>
      <button className={s.link} onClick={() => { setIndex(0); dialog.current?.showModal() }}>See how to pair <ChevronRight size={17} /></button>
      <dialog className={s.dialog} aria-labelledby="pair-title" ref={dialog} onClose={() => dialog.current?.querySelector("video")?.pause()}>
        <button aria-label="Close pairing guide" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <h3 id="pair-title">{title}</h3>
        <p>{caption}</p>
        <video key={clip} playsInline controls muted preload="none" src={media + clip + ".mp4"} poster={media + clip + ".jpg"} aria-label={title} />
        <div>
          <button disabled={!index} onClick={() => setIndex(index - 1)}>Back</button>
          <span>{index + 1} / {steps.length}</span>
          <button onClick={() => index === steps.length - 1 ? dialog.current?.close() : setIndex(index + 1)}>{index === steps.length - 1 ? "Done" : "Next"}</button>
        </div>
      </dialog>
    </>
  )
}

const walkthrough = [
  { start: 0, tap: 1.43, title: "Open AXe Mirror", detail: "On your Duo, open AXe Mirror beside the agent." },
  { start: 1.8, tap: 3.33, title: "Connect to Mac", detail: "Choose Grok cloud Mac from your paired Macs." },
  { start: 4.4, tap: 6.03, title: "Tap Simulators", detail: "Open the simulators on Grok cloud Mac." },
  { start: 6.3, tap: 7.83, title: "Open iPhone 27.2", detail: "Choose the iPhone simulator that’s running on the Mac." },
  { start: 8.05, tap: 0, title: "Connecting…", detail: "AXe Mirror is connecting to the simulator." },
  { start: 9.4, tap: 0, title: "Opening Trips", detail: "You’re seeing the cloud Mac’s simulator. I’ll open Trips now." },
]

export function MirrorDemo() {
  const [mode, setMode] = useState<"list" | "try" | "sheet" | "agent">("list")
  const [guide, setGuide] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [chapter, setChapter] = useState(0)
  const container = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const current = walkthrough[chapter]

  const pausedByUser = useRef(false)
  useEffect(() => {
    const mirror = container.current!
    const film = player.current
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    let timer = 0
    function update() {
      clearTimeout(timer)
      if (mirror.inert) {
        // Returning to the cover starts a fresh walkthrough on the next unfold.
        if (film && film.currentTime > 0) film.currentTime = 0
        pausedByUser.current = false
        setMode("list")
        setGuide(true)
        setChapter(0)
      }
      if (!visible || mirror.inert || document.hidden || still.matches || mirror.querySelector("dialog[open]")) {
        film?.pause()
        return
      }
      if (pausedByUser.current) return
      if (film && !film.ended) film.play().catch(() => {})
      else if (mode === "try") timer = window.setTimeout(() => setMode("sheet"), 2600)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .9
      update()
    }, { threshold: .9, rootMargin: "-65px 0px 0px" })
    const opening = new MutationObserver(update)
    opening.observe(mirror, { attributes: true, subtree: true, attributeFilter: ["inert", "open"] })
    observer.observe(mirror.querySelector(`.${s.duo}`)!)
    document.addEventListener("visibilitychange", update)
    still.addEventListener("change", update)
    return () => {
      clearTimeout(timer)
      opening.disconnect()
      observer.disconnect()
      document.removeEventListener("visibilitychange", update)
      still.removeEventListener("change", update)
    }
  }, [guide, mode])

  function playGuide(jump: boolean) {
    const film = player.current!
    pausedByUser.current = !jump && !film.paused
    if (pausedByUser.current) return film.pause()
    if (jump && current.tap > film.currentTime) film.currentTime = current.tap - .18
    film.play().catch(() => {})
  }

  function finishGuide() {
    setMode(player.current?.ended ? "try" : "list")
    setGuide(false)
    setPlaying(false)
    setChapter(0)
  }

  const watching = mode === "agent"
  const sheet = mode === "sheet"
  return (
    <div className={s.mirror} ref={container}>
      <div className={s.words}>
        <p className={s.label}>{guide && current.tap ? `${chapter + 1} of 4 · ${current.title}` : "AXe Mirror"}</p>
        <h2>Stream the <br /><span>simulator.</span></h2>
        <p className={s.body}>Trips runs on the cloud Mac. AXe Mirror streams the simulator to your Duo and sends your taps back to the Mac.</p>
        <Pairing />
      </div>
      <div className={s.demo}>
        <div className={s.duo}>
          <div className={s.display}>
            <div className={s.chat}>
              <strong><span /> Grok Build</strong>
              <p>Add ticket scanning to Trips and test it.</p>
              <span><Check /> Built on cloud Mac</span>
              <span><Check /> Simulator running</span>
              <div aria-live="polite">{guide ? current.detail : sheet ? "The scanner needs an iPhone camera. Let’s try it on your phone." : watching ? "I’ll check the new button, then open the Lisbon trip." : "The new button is ready. Try it in the simulator."}</div>
              {guide ? (
                current.tap > 0
                  ? <button onClick={() => playGuide(true)}><Hand /> {current.title}</button>
                  : <strong className={s.receiving}>{current.title}</strong>
              ) : sheet ? <Link href="#vpn">Connect iPhone <ArrowDown /></Link> :
                <button onClick={() => setMode(watching ? "list" : "sheet")}>
                  <Hand /> {watching ? "Take control" : "Tap Scan ticket"}
                </button>}
            </div>
            <div className={s.glass}>
              {guide ? (
                <div className={s.guide}>
                  <video ref={player} playsInline muted preload="metadata" src={media + "open-mirror.mp4"}
                    poster={media + "mirror-home.webp"} aria-label="Open AXe Mirror, connect to Grok cloud Mac and select the running iPhone simulator."
                    onTimeUpdate={event => {
                      const now = event.currentTarget.currentTime
                      setChapter(walkthrough.filter(step => step.start <= now).length - 1)
                    }}
                    onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={finishGuide} />
                  {current.tap > 0 && <button aria-label={current.title} onClick={() => playGuide(true)} />}
                </div>
              ) : (
                <div className={s.stream}>
                  {watching ? (
                    <video autoPlay muted playsInline controls src={media + "agent.mp4"} onEnded={() => setMode("list")} aria-label="Grok Build tests the scanner and opens Lisbon in Trips" />
                  ) : (
                    <>
                      <Image src={media + "list.webp"} width={720} height={1242} alt="Trips in AXe Mirror" />
                      {sheet && <Image src={media + "sheet.webp"} width={720} height={1242} alt="Camera unavailable. Ticket scanning needs the camera on an iPhone." />}
                      <button className={sheet ? s.cancel : s.tap} aria-label={sheet ? "Cancel" : "Scan ticket"} onClick={() => setMode(sheet ? "list" : "sheet")} />
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
        {(!guide || chapter === walkthrough.length - 1) && (
          <p className={s.live}><span /> Live simulator · Grok cloud Mac</p>
        )}
        {guide ? (
          <div className={s.guideControls}>
            <button onClick={() => playGuide(false)}>
              {playing ? <Pause /> : <CirclePlay />} {playing ? "Pause" : "Play"} walkthrough
            </button>
            <button onClick={finishGuide}>Skip <ChevronRight /></button>
          </div>
        ) : (
          <div className={s.guideControls}>
            <button className={s.watch} onClick={() => setMode(watching ? "list" : "agent")}>
              {watching ? <X size={18} /> : <CirclePlay size={18} />}
              {watching ? "Return to demo" : "Watch Grok test the app"}
            </button>
            <button onClick={() => { pausedByUser.current = false; setMode("list"); setGuide(true) }}><RotateCcw /> Replay connection</button>
          </div>
        )}
      </div>
    </div>
  )
}
