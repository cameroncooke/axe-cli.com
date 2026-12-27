"use client"

import Image from "next/image"
import { BatteryFull, Check, ChevronLeft, ChevronRight, Circle, Monitor, Pause, Play, Signal, SquareTerminal, Wifi } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import s from "./workflow.module.css"

const actions = {
  automation: [
    ["Read the screen", "The agent finds the search field."],
    ["Type Japan", "AXe focuses the field and types."],
    ["Check the result", "Only Kyoto matches the search."],
  ],
  builds: [
    ["Build on the Mac", "Xcode signs the app."],
    ["Publish to Mirror", "AXe adds the build to the list."],
    ["Tap Install", "Confirm the install in iOS."],
    ["Open the app", "Try it on your iPhone."],
  ],
}

function BuildList({ step }: { step: number }) {
  return (
    <div className={s.mirror}>
      <div className={s.back}><ChevronLeft /> My Mac</div>
      <div className={s.name}>
        <Image alt="" width={96} height={96} src="/home/trips.png" priority />
        <b>Trips</b>
      </div>
      <strong>Builds</strong>
      {step > 0 && (
        <div className={s.newBuild}>
          <b>1.2 (34)</b>
          <small>New search field</small>
          <span className={s.install}>Install</span>
        </div>
      )}
      <div className={s.oldBuild}>
        <b>1.2 (33)</b>
        <small>Updated trip list</small>
        <ChevronRight />
      </div>
      <span className={s.host}><Monitor /> My Mac</span>
      {step === 2 && (
        <div className={s.confirm}>
          <div>
            <b>Install “Trips”?</b>
            <div><span>Cancel</span><strong>Install</strong></div>
          </div>
        </div>
      )}
    </div>
  )
}

function Phone({ build, step }: { build: boolean; step: number }) {
  return (
    <div className={s.phone} aria-hidden>
      <div className={s.glass}>
        <div className={s.status}>
          9:41<span><Signal /><Wifi /><BatteryFull /></span>
        </div>
        {build && step < 3 ? (
          <BuildList step={step} />
        ) : (
          <div className={s.app}>
            <Image src="/cloud-agents/story/list.webp" alt="" width={720} height={1242} priority />
            {!build && (
              <>
                <div className={s.field}>{step > 0 && <span>Japan</span>}</div>
                {step > 0 && <div className={s.result} />}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

type WorkflowProps = { kind: keyof typeof actions; autoPlay?: boolean }

export function Workflow(props: WorkflowProps) {
  return <Scene key={props.kind} {...props} />
}

function Scene({ kind, autoPlay = true }: WorkflowProps) {
  const scene = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const build = kind === "builds"

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPlaying(autoPlay && !motion.matches)
    update()
    motion.addEventListener("change", update)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.55), { threshold: 0.55 })
    observer.observe(scene.current!)
    return () => {
      motion.removeEventListener("change", update)
      observer.disconnect()
    }
  }, [autoPlay])

  useEffect(() => {
    if (!playing || !visible) return
    const timer = window.setInterval(() => setStep(last => (last + 1) % actions[kind].length), 3000)
    return () => window.clearInterval(timer)
  }, [kind, playing, visible])

  return (
    <div ref={scene} className={s.scene} data-step={step} data-playing={playing && visible} role="group" aria-label={build ? "Install a build with AXe Mirror" : "Search an app with AXe CLI"}>
      <Phone build={build} step={step} />
      <div className={s.sequence}>
        <div className={s.operation}><SquareTerminal />{build ? "axe remote build" : "--agent"}</div>
        {actions[kind].map(([title, detail], i) => (
          <button key={title} aria-pressed={step === i} onClick={() => { setStep(i); setPlaying(false) }}>
            {step > i ? <Check /> : <Circle />}
            <span>{title}<small>{detail}</small></span>
          </button>
        ))}
        <button className={s.play} onClick={() => setPlaying(!playing)}>
          {playing ? <Pause /> : <Play />}{playing ? "Pause demo" : "Play demo"}
        </button>
      </div>
    </div>
  )
}
