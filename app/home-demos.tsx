"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Check, ChevronRight, Circle, CircleCheck, Copy, Pause, Play, RotateCcw, Terminal } from "lucide-react"
import s from "./home.module.css"

function CopyButton({ text }: { text: string }) {
  const [message, setMessage] = useState("")
  useEffect(() => {
    if (!message) return
    const timer = window.setTimeout(() => setMessage(""), 2000)
    return () => window.clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage("Copied")
    } catch {
      setMessage("Select the command to copy")
    }
  }

  return (
    <button type="button" onClick={copy} className={s.copy} aria-label={"Copy " + text}>
      {message === "Copied" ? <Check size={17} /> : <Copy size={17} />}
      <span aria-live="polite">{message}</span>
    </button>
  )
}

export function Command({ text }: { text: string }) {
  return <div className={s.command}><span aria-hidden="true">$</span><code>{text}</code><CopyButton text={text} /></div>
}

function useDemo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const userPaused = useRef(false)
  useEffect(() => {
    const film = ref.current!
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let visible = false
    function update() {
      if (!visible || motion.matches) film.pause()
      else if (!userPaused.current && !film.ended) film.play().catch(() => {})
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .4
      update()
    }, { threshold: .4 })
    observer.observe(film)
    motion.addEventListener("change", update)
    return () => {
      observer.disconnect()
      motion.removeEventListener("change", update)
    }
  }, [])

  function toggle() {
    const film = ref.current!
    userPaused.current = !film.paused
    if (film.paused) film.play().catch(() => {})
    else film.pause()
  }

  return {
    props: {
      ref, muted: true, playsInline: true,
      onPlaying: () => { setPlaying(true); setEnded(false) },
      onPause: () => setPlaying(false),
      onEnded: () => setEnded(true),
    },
    toggle,
    action: playing ? "Pause" : ended ? "Replay" : "Play",
    Icon: playing ? Pause : ended ? RotateCcw : Play,
  }
}

const actions = ["Open Reykjavík", "Set five travellers", "Check the booking"]
const taps = [
  { at: 2.45, x: 52, y: 74 }, { at: 4.52, x: 93, y: 57 }, { at: 5.25, x: 93, y: 57 },
  { at: 5.95, x: 93, y: 57 }, { at: 6.55, x: 93, y: 57 }, { at: 7.35, x: 92, y: 68 },
]

export function AgentDemo() {
  const { props, toggle, action, Icon } = useDemo()
  const [time, setTime] = useState(0)
  const completed = time < 3.1 ? 0 : time < 6.9 ? 1 : time < 7.9 ? 2 : 3
  const tap = taps.find(({ at }) => time > at - .38 && time <= at + .13)
  return (
    <div className={s.demo}>
      <div className={s.phone}>
        <video {...props} preload="metadata" src="/home/reykjavik.mp4" poster="/home/reykjavik.webp"
          aria-label="Trips on the iOS simulator. The agent books Reykjavík for five travellers and checks the total."
          onTimeUpdate={event => setTime(event.currentTarget.currentTime)} />
        {tap && <i key={tap.at} className={s.tap} style={{ left: tap.x + "%", top: tap.y + "%" }} />}
      </div>
      <div className={s.agent}>
        <div className={s.agentBar}>
          <Image src="/home/trips.png" width={30} height={30} alt="" />
          <strong>Trips demo</strong><span>iOS Simulator</span>
        </div>
        <p className={s.request}>Book a trip to Reykjavík for five people.</p>
        <strong className={s.actor}><Terminal /> Coding agent</strong>
        <ol>
          {actions.map((label, i) => <li key={label} className={i < completed ? s.done : i === completed ? s.active : ""}>
            {i < completed ? <CircleCheck /> : <Circle />}{label}
          </li>)}
        </ol>
        <div className={s.readout}>
          {completed === 3 ? <strong>Confirmed · £2,550</strong> : <code>Mode <span>--agent</span></code>}
          <button onClick={toggle} aria-label={action + " agent demo"}><Icon /></button>
        </div>
      </div>
    </div>
  )
}

const modes = [
  {
    label: "Agent mode", heading: "See what changed.",
    summary: "Your agent reads the screen, taps a control and sees the result in the same reply. It can keep working without asking you for a screenshot.",
    link: "/docs/agent-mode", more: "How agent mode works",
    snippet: `# Read the current screen
axe describe-ui --agent --udid "$UDID"

# Set SNAPSHOT_ID and REF from the reply
axe tap --agent --udid "$UDID" \\
  --snapshot-id "$SNAPSHOT_ID" --ref "$REF"`,
  },
  {
    label: "Scripts", heading: "Repeat a flow.",
    summary: "Tap by label, ID or coordinates. Combine taps, gestures and text input in one command to repeat a workflow across devices.",
    link: "/docs/batch", more: "Write a batch",
    snippet: `# Fill in a text field
axe batch --udid "$UDID" \\
  --step 'tap --id NameField' \\
  --step 'type Ada'`,
  },
  {
    label: "CI/CD", heading: "Check every build.",
    summary: "Run AXe in your Mac CI job. Use exit codes to stop on failure, parse JSON in a script and save screenshots for review.",
    link: "/docs/output-and-errors", more: "Read the CLI output",
    snippet: `# Stop if the button never appears
set -e
axe tap --udid "$UDID" --label "Continue" \\
  --wait-timeout 5
axe screenshot --udid "$UDID" --output next.png`,
  },
]

export function Examples() {
  const [index, setIndex] = useState(0)
  const mode = modes[index]
  return (
    <div className={s.examples}>
      <div>
        <div role="group" aria-label="Choose a CLI example" className={s.choices}>
          {modes.map(({ label }, i) => <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>)}
        </div>
        <h3>{mode.heading}</h3>
        <p>{mode.summary}</p>
        <Link href={mode.link}>{mode.more} <ChevronRight /></Link>
      </div>
      <div className={s.terminal}>
        <div><i /><i /><i /><span>axe — zsh</span><CopyButton text={mode.snippet} /></div>
        <pre key={index}><code>{mode.snippet.split("\n").map((line, i) =>
          <span key={i} className={line.startsWith("#") ? s.comment : undefined}>
            {line.split(/(axe |--[a-z-]+)/g).map((part, j) => j % 2 ? <b key={j}>{part}</b> : part)}{"\n"}
          </span>)}</code></pre>
      </div>
    </div>
  )
}

export function Tour() {
  const [portrait, setPortrait] = useState<boolean>()
  useEffect(() => {
    // Keep the chosen cut when the viewer rotates the phone during playback.
    setPortrait(matchMedia("(max-width: 650px)").matches)
  }, [])
  const poster = portrait ? "/home/axe-in-action-mobile.webp" : "/home/axe-in-action.webp"
  return (
    <figure>
      <video controls playsInline preload="none" data-portrait={portrait} poster={portrait === undefined ? undefined : poster}
        aria-label="A cloud agent builds a ticket scanner. You open the simulator in AXe Mirror. The agent tries the scanner, then uses Xcode to install the app on your iPhone so you can scan a ticket.">
        <source media="(max-width: 650px)" src="/home/axe-in-action-mobile.mp4" type="video/mp4" />
        <source src="/home/axe-in-action.mp4" type="video/mp4" />
      </video>
      <figcaption><Link href="/cloud-agents">Explore the cloud agent case study <ChevronRight /></Link></figcaption>
    </figure>
  )
}
