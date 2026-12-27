"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import Image from "next/image"
import { ArrowDown, Check, CircleCheck, Cloud, ChevronRight, CirclePlay, Hand, Pause, Play, RotateCcw, X } from "lucide-react"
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
    const frames = phone.querySelector<HTMLElement>(`.${s.frames}`)!
    const scenes = Array.from(page.querySelectorAll<HTMLElement>("[data-scene]"))
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)")
    // Each WebP holds twelve views of the same hinged Blender model (four columns, three rows).
    // Keep the previous pose visible while the next sheet loads.
    const sheets: HTMLImageElement[] = []
    let frame = 0
    function renderFold(progress: number) {
      const index = Math.round(progress * 60)
      track.style.setProperty("--flat", index === 60 ? "visible" : "hidden")
      track.style.setProperty("--fold", index === 60 ? "hidden" : "visible")
      if (index === 0 || index === 60) {
        phone.style.removeProperty("--cover")
        frames.style.backgroundImage = "none"
        return
      }
      const sheet = sheets[Math.floor(index / 12)]
      if (!sheet?.naturalWidth) return
      phone.style.setProperty("--cover", "hidden")
      frames.style.backgroundImage = `url("${sheet.src}")`
      frames.style.backgroundPosition = `${index % 4 * 100 / 3}% ${Math.floor(index % 12 / 4) * 50}%`
    }
    function update() {
      frame = 0
      if (!page.classList.contains(s.motion)) return
      const bounds = track.getBoundingClientRect()
      const duration = bounds.height - stage.offsetHeight
      const scroll = clamp((65 - bounds.top) / duration)
      const t = clamp((scroll - .025) / .81)
      const turn = t * t * (3 - 2 * t)
      const positions = scenes.map(scene => scene.getBoundingClientRect())
      track.style.setProperty("--turn", turn.toFixed(4))
      renderFold(turn)
      intro.inert = turn > .32
      mirror.inert = turn < .992
      positions.forEach(({ top, height }, index) => {
        const travel = clamp((window.innerHeight - top) / Math.min(window.innerHeight, height))
        scenes[index].style.setProperty("--journey", travel.toFixed(4))
      })
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(update) }
    function apply() {
      const stacked = getComputedStyle(phone).position === "relative"
      const fits = !stacked ? window.innerHeight >= 570 :
        window.innerHeight >= Math.max(700, Math.min(950, window.innerWidth + 370))
      page.classList.toggle(s.motion, motion.matches && fits)
      if (motion.matches && fits) {
        if (!sheets.length) {
          for (let i = 0; i < 5; i++) {
            const sheet = new window.Image()
            sheet.onload = request
            sheet.src = media + "duo/fold-" + i + ".webp"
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
        renderFold(0)
        intro.inert = mirror.inert = false
        scenes.forEach(scene => scene.style.removeProperty("--journey"))
      }
    }
    apply()
    const resize = new ResizeObserver(apply)
    for (const item of [page, phone, duo]) resize.observe(item)
    motion.addEventListener("change", apply)
    window.addEventListener("scroll", request, { passive: true })
    window.addEventListener("resize", apply)
    return () => {
      cancelAnimationFrame(frame)
      sheets.forEach(sheet => { sheet.onload = null })
      resize.disconnect()
      motion.removeEventListener("change", apply)
      window.removeEventListener("scroll", request)
      window.removeEventListener("resize", apply)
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
  const [mode, setMode] = useState<"list" | "sheet" | "agent">("list")
  const [guide, setGuide] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [chapter, setChapter] = useState(0)
  const container = useRef<HTMLDivElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const current = walkthrough[chapter]

  useEffect(() => {
    if (!guide) return
    const film = player.current!
    const mirror = container.current!
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    function update() {
      if (!visible || mirror.inert) film.pause()
      else if (!still.matches && film.currentTime === 0) film.play().catch(() => {})
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .8
      update()
    }, { threshold: .8 })
    // The opening scene stays on screen while the device unfolds. Wait for its controls.
    const opening = new MutationObserver(update)
    opening.observe(mirror, { attributes: true, attributeFilter: ["inert"] })
    observer.observe(film)
    return () => {
      opening.disconnect()
      observer.disconnect()
    }
  }, [guide])

  function playGuide(jump: boolean) {
    const film = player.current!
    if (!jump && !film.paused) return film.pause()
    if (jump && current.tap > film.currentTime) film.currentTime = current.tap - .18
    film.play().catch(() => {})
  }

  function finishGuide() {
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
              ) : sheet ? <a href="#vpn">Connect iPhone <ArrowDown /></a> :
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
            <button onClick={() => { setMode("list"); setGuide(true) }}><RotateCcw /> Replay connection</button>
          </div>
        )}
      </div>
    </div>
  )
}

const actions = [
  { at: 0, text: "Agent builds Trips on the cloud Mac" },
  { at: 1.95, text: "Agent installs Trips on your iPhone" },
  { at: 4.5, text: "Agent opens Trips" },
  { at: 6.35, text: "Agent taps Scan ticket remotely" },
  { at: 8.45, text: "You scan the Lisbon ticket" },
]

export function Scan() {
  const video = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<"play" | "pause" | "replay">("play")
  const [step, setStep] = useState(0)
  useEffect(() => {
    const player = video.current!
    const still = matchMedia("(prefers-reduced-motion: reduce)")
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .75 && !still.matches && player.currentTime === 0) {
        player.play().catch(() => {})
      } else if (!entry.isIntersecting) player.pause()
    }, { threshold: [0, .75] })
    observer.observe(player)
    return () => observer.disconnect()
  }, [])

  function sync() {
    const time = video.current!.currentTime
    setStep(time >= 12.65 ? actions.length : actions.filter(action => time >= action.at).length - 1)
  }

  return (
    <section className={s.device} data-scene="" id="iphone">
      <div className={s.words}>
        <p className={s.label}><Cloud size={20} /> Grok Build on the cloud Mac</p>
        <h2>The agent taps.<br /> <span>You scan.</span></h2>
        <p className={s.body}>The agent uses Xcode on the cloud Mac to build Trips and install it on your paired iPhone.</p>
        <ol className={s.actions}>
          {actions.map(({ text }, index) => (
            <li key={text} aria-current={index === step ? "step" : undefined} data-done={index < step}>
              <CircleCheck size={19} />{text}
            </li>
          ))}
        </ol>
        <button className={s.watch} onClick={() => {
          const player = video.current!
          if (player.paused) player.play().catch(() => {})
          else player.pause()
        }}>
          {state === "pause" ? <Pause size={16} /> : state === "play" ? <Play size={16} /> : <RotateCcw size={16} />}
          {state === "pause" ? "Pause demo" : state === "play" ? "Play demo" : "Replay demo"}
        </button>
      </div>
      <div className={s.scan}>
        <video ref={video} src={media + "desk.mp4"} muted playsInline preload="none" poster={media + "desk.webp"}
          aria-label="Trips appears on the iPhone Home Screen. The agent opens Trips and taps Scan ticket. You scan the Lisbon ticket to open the booking."
          onPlay={sync} onTimeUpdate={sync} onPlaying={() => setState("pause")} onEnded={() => setState("replay")} onPause={() => setState("play")} />
      </div>
    </section>
  )
}
