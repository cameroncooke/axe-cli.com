"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

/** One line in the agent's pane: what you typed, what it said, or something it did. */
export type Line = { who: "you" | "agent" | "did"; text: string }

/** What the device shows for one chapter: a clip, and what the agent's pane says beside it. */
export type Scene = {
  /** The clip's name in /cloud-agents/story, without its extension. */
  clip: string
  /** Width over height of the clip. */
  ratio: number
  /** The clip is the whole split view, so there is no agent pane beside it. */
  wide?: boolean
  /** Where the clip came from, shown under the device. */
  source: string
  /** False for the clips recreated in a simulator. */
  real: boolean
  chat?: Line[]
}

export type ChapterData = {
  kicker: string
  title: string
  body: string
  /** One figure worth pulling out, and what it measures. */
  stat?: { value: string; label: string }
  scene: Scene
}

const FILES = "/cloud-agents/story/"

function useMatch(query: string) {
  const [matches, setMatches] = useState<boolean | null>(null)
  useEffect(() => {
    const media = window.matchMedia(query)
    const read = () => setMatches(media.matches)
    read()
    media.addEventListener("change", read)
    return () => media.removeEventListener("change", read)
  }, [query])
  return matches
}

/** True while the element is on screen, or from the first time it is when `once` is set. */
function useInView<T extends Element>(margin = "0px", once = false) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin: margin },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [margin, once])
  return [ref, inView] as const
}

/** A muted clip that plays from its start while `playing`, and rests on its poster otherwise. */
function Clip({ name, playing, className, style }: { name: string; playing: boolean; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLVideoElement>(null)
  const still = useMatch("(prefers-reduced-motion: reduce)")
  useEffect(() => {
    const video = ref.current
    if (!video || still !== false) return
    if (playing) {
      video.currentTime = 0
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [playing, still])
  return (
    <video ref={ref} muted playsInline loop preload="none" controls={still === true} poster={`${FILES}${name}.jpg`} className={className} style={style} aria-hidden="true" tabIndex={-1}>
      <source src={`${FILES}${name}.mp4`} type="video/mp4" />
    </video>
  )
}

/** The agent's half of the split view. Its lines come in one after another when the scene starts. */
function AgentPane({ lines, on }: { lines: Line[]; on: boolean }) {
  return (
    <div className="flex h-full min-w-0 flex-col bg-[#0a0e13] text-left">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-axe-cyan shadow-[0_0_10px_rgba(0,229,255,0.8)]" />
        <span className="text-[12px] font-semibold text-white">Cloud agent</span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-axe-text-muted">macOS</span>
      </div>
      <div key={on ? "on" : "off"} className="flex min-h-0 flex-1 flex-col justify-end gap-2.5 overflow-hidden px-4 py-4">
        {lines.map((line, index) => {
          const style = { animationDelay: `${250 + index * 650}ms` }
          if (line.who === "you") {
            return (
              <p key={index} style={style} className={`${on ? "ca-in" : "opacity-0"} ml-6 rounded-2xl rounded-br-md bg-white/[0.08] px-3 py-2 text-[12.5px] leading-snug text-white`}>
                {line.text}
              </p>
            )
          }
          if (line.who === "did") {
            return (
              <p key={index} style={style} className={`${on ? "ca-in" : "opacity-0"} flex items-center gap-2 font-mono text-[11px] text-axe-text-muted`}>
                <span className="text-axe-cyan">✓</span>
                {line.text}
              </p>
            )
          }
          return (
            <p key={index} style={style} className={`${on ? "ca-in" : "opacity-0"} text-[12.5px] leading-snug text-axe-text-secondary`}>
              {line.text}
            </p>
          )
        })}
      </div>
      <div className="mx-3 mb-3 flex items-center rounded-full border border-white/[0.08] px-3.5 py-2 text-[11px] text-axe-text-muted" aria-hidden="true">
        Send follow-up
        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[10px] text-white">↑</span>
      </div>
    </div>
  )
}

/** One scene laid across the open device: the agent on the left and the clip on the right, or a clip across both. */
function Spread({ scene, on }: { scene: Scene; on: boolean }) {
  if (scene.wide) {
    return <Clip name={scene.clip} playing={on} className="h-full w-full object-cover" />
  }
  return (
    <div className="grid h-full grid-cols-2">
      <AgentPane lines={scene.chat ?? []} on={on} />
      <div className="relative border-l border-white/[0.08] bg-black">
        <Clip name={scene.clip} playing={on} className="absolute inset-0 h-full w-full object-contain" />
      </div>
    </div>
  )
}

/** The open, folding phone the scenes play on. */
function Folding({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full rounded-[32px] border border-white/10 bg-[#050607] p-2.5 shadow-[0_40px_120px_-30px_rgba(0,229,255,0.28)]">
      <div className="relative overflow-hidden rounded-[22px] bg-black" style={{ aspectRatio: "1.42" }}>
        {children}
      </div>
    </div>
  )
}

function Source({ scene }: { scene: Scene }) {
  return (
    <p className="flex items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-axe-text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${scene.real ? "bg-[#28C840]" : "bg-[#FEBC2E]"}`} />
      {scene.source}
    </p>
  )
}

/** A scene on a narrow screen: the clip alone in a phone, with the agent's last word above it. */
function Narrow({ scene, on }: { scene: Scene; on: boolean }) {
  const said = [...(scene.chat ?? [])].reverse().find((line) => line.who !== "did")
  return (
    <div className="mt-8">
      {scene.wide ? (
        <Folding>
          <Clip name={scene.clip} playing={on} className="h-full w-full object-cover" />
        </Folding>
      ) : (
        <>
          {said ? (
            <p className={`mx-auto mb-4 max-w-sm rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm leading-snug ${said.who === "you" ? "text-white" : "text-axe-text-secondary"}`}>
              <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-axe-cyan">{said.who === "you" ? "You" : "Cloud agent"}</span>
              {said.text}
            </p>
          ) : null}
          <div className="mx-auto w-[74%] max-w-[300px] rounded-[34px] border border-white/10 bg-[#050607] p-2 shadow-[0_30px_80px_-30px_rgba(0,229,255,0.3)]">
            <Clip name={scene.clip} playing={on} className="block w-full rounded-[26px] bg-black object-cover" style={{ aspectRatio: String(scene.ratio) }} />
          </div>
        </>
      )}
      <div className="mt-4">
        <Source scene={scene} />
      </div>
    </div>
  )
}

/** The device at the top of the page. It plays while it is on screen. */
export function HeroDevice({ scene }: { scene: Scene }) {
  const [ref, inView] = useInView<HTMLDivElement>("-10% 0px -10% 0px")
  const wide = useMatch("(min-width: 768px)")
  return (
    <div ref={ref}>
      <div className="hidden md:block">
        <Folding>
          <Spread scene={scene} on={inView && wide === true} />
        </Folding>
      </div>
      <div className="md:hidden">
        <Narrow scene={scene} on={inView && wide === false} />
      </div>
    </div>
  )
}

/**
 * Chapters that scroll past a device that stays put. The chapter crossing the middle of the screen
 * decides what the device shows. On a narrow screen each chapter carries its own device instead.
 */
export function Story({ chapters, from = 1 }: { chapters: ChapterData[]; from?: number }) {
  const [active, setActive] = useState(0)
  const desktop = useMatch("(min-width: 1024px)")
  const [frame, near] = useInView<HTMLDivElement>("-20% 0px -20% 0px")
  const items = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    )
    items.current.forEach((element) => element && observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={frame} className="mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-14 lg:px-8">
      <div>
        {chapters.map((chapter, index) => (
          <section
            key={chapter.title}
            ref={(element) => {
              items.current[index] = element
            }}
            data-index={index}
            className="flex flex-col justify-center py-14 lg:min-h-[92vh] lg:py-0"
          >
            <div className={`transition-all duration-700 ${desktop && active !== index ? "lg:translate-y-2 lg:opacity-30" : "opacity-100"}`}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-axe-cyan">
                <span className="mr-3 text-axe-text-muted">{String(index + from).padStart(2, "0")}</span>
                {chapter.kicker}
              </p>
              <h3 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl">{chapter.title}</h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-axe-text-secondary">{chapter.body}</p>
              {chapter.stat ? (
                <p className="mt-7 flex items-baseline gap-3">
                  <span className="text-4xl font-bold tracking-tight text-white">{chapter.stat.value}</span>
                  <span className="max-w-[15rem] text-sm leading-snug text-axe-text-muted">{chapter.stat.label}</span>
                </p>
              ) : null}
            </div>
            <div className="lg:hidden">
              <Narrow scene={chapter.scene} on={desktop === false && near && active === index} />
            </div>
          </section>
        ))}
      </div>

      <div className="hidden lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center gap-5 py-20">
          <Folding>
            {chapters.map((chapter, index) => (
              <div key={chapter.title} className={`absolute inset-0 transition-all duration-700 ease-out ${active === index ? "scale-100 opacity-100" : "pointer-events-none scale-[0.985] opacity-0"}`}>
                <Spread scene={chapter.scene} on={desktop === true && near && active === index} />
              </div>
            ))}
          </Folding>
          <Source scene={chapters[active].scene} />
          <div className="flex justify-center gap-1.5" aria-hidden="true">
            {chapters.map((chapter, index) => (
              <span key={chapter.title} className={`h-1 rounded-full transition-all duration-500 ${active === index ? "w-8 bg-axe-cyan" : "w-2 bg-white/15"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Brings its children up into place the first time they come on screen. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>("0px 0px -12% 0px", true)
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`ca-reveal transition-all duration-700 ease-out ${seen ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}>
      {children}
    </div>
  )
}

/** A number that counts up to its value the first time it comes on screen. */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [ref, seen] = useInView<HTMLSpanElement>("0px", true)
  const [value, setValue] = useState(to)
  useEffect(() => {
    if (!seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const started = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 1100)
      setValue(Math.round(to * (1 - Math.pow(1 - progress, 3))))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    setValue(0)
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [seen, to])
  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  )
}
