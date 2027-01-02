"use client"

import { useEffect, useState } from "react"
import { Pause, Play } from "lucide-react"
import { CYAN, CYAN_LIGHT, FONT, LINE, Lock, MUTED, PANEL, Pill, SUB, TEXT } from "../mirror/_components/diagrams"
import s from "./vpn.module.css"

type Mode = "direct" | "relay"
type Point = [number, number]

/** Where everything sits: side by side on a wide screen, stacked on a phone. */
const layouts = {
  wide: {
    box: "0 0 760 290",
    over: true,
    mac: { x: 8, y: 96, pills: [144, 210], arrow: "M121 184v22m-5 -6l5 6l5 -6" },
    device: { x: 526, y: 96, pills: [144, 210], labels: ["Developer services", "Developer VPN"], arrow: "M639 206v-22m-5 6l5 -6l5 6" },
    relay: { x: 300, y: 14, w: 160 },
    direct: "M214 229H546",
    viaRelay: "M214 229C268 229 246 45 300 45H460C514 45 492 229 546 229",
    directLock: [380, 229] as Point,
    relayLocks: [[257, 137], [503, 137]] as Point[],
    anchor: "middle" as const,
    directText: [[380, 196], [380, 266]] as Point[],
    relayText: [[380, 112], [380, 132]] as Point[],
    blocked: [[380, 266]] as Point[],
    blockedLines: ["direct path blocked by the network"],
    directLines: ["straight between the two devices"],
  },
  compact: {
    box: "0 0 380 612",
    over: false,
    mac: { x: 8, y: 8, pills: [56, 122], arrow: "M121 96v22m-5 -6l5 6l5 -6" },
    device: { x: 8, y: 424, pills: [538, 472], labels: ["Developer services", "Developer VPN"], arrow: "M121 512v22m-5 -6l5 6l5 -6" },
    relay: { x: 244, y: 274, w: 128 },
    direct: "M75 160V472",
    viaRelay: "M167 160C167 240 308 194 308 274V338C308 418 167 392 167 472",
    directLock: [75, 306] as Point,
    relayLocks: [[237, 217], [237, 405]] as Point[],
    anchor: "start" as const,
    directText: [[100, 302], [100, 322], [100, 338]] as Point[],
    relayText: [] as Point[],
    blocked: [[94, 302], [94, 318]] as Point[],
    blockedLines: ["direct path blocked", "by the network"],
    directLines: ["straight between", "the two devices"],
  },
}

function Drawing({ mode, name }: { mode: Mode; name: keyof typeof layouts }) {
  const l = layouts[name]
  const small = { fontFamily: FONT, fontSize: 12.5, fill: SUB, textAnchor: l.anchor }
  const title = { fontFamily: FONT, fontSize: 15, fontWeight: 500, fill: CYAN, textAnchor: l.anchor }

  const panels = <>
    <rect x={l.mac.x} y={l.mac.y} width="226" height="180" rx="16" fill={PANEL} stroke={LINE} />
    <text x={l.mac.x + 20} y={l.mac.y + 30} fontFamily={FONT} fontSize="16" fontWeight="500" fill={TEXT}>Your Mac</text>
    <Pill x={l.mac.x + 20} y={l.mac.pills[0]} w={186} label="Xcode" />
    <path d={l.mac.arrow} fill="none" stroke={SUB} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Pill x={l.mac.x + 20} y={l.mac.pills[1]} w={186} label="Wireless Bridge" color={CYAN} text={CYAN_LIGHT} />

    <rect x={l.device.x} y={l.device.y} width="226" height="180" rx="16" fill={PANEL} stroke={LINE} />
    <text x={l.device.x + 20} y={l.device.y + 30} fontFamily={FONT} fontSize="16" fontWeight="500" fill={TEXT}>Your iPhone or iPad</text>
    <Pill x={l.device.x + 20} y={l.device.pills[0]} w={186} label="Developer services" />
    <path d={l.device.arrow} fill="none" stroke={SUB} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Pill x={l.device.x + 20} y={l.device.pills[1]} w={186} label="Developer VPN" color={CYAN} text={CYAN_LIGHT} />
  </>

  return <svg className={s[name]} viewBox={l.box} aria-hidden="true">
    {/* Side by side, the tunnel runs into the panels to reach the two ends, as in the tunnel diagram below. Stacked, it would cross their titles, so it stops at their edges. */}
    {l.over && panels}

    {/* Both routes, faint, so the one not in use stays on the map */}
    <path d={l.viaRelay} className={s.idle} />
    <path d={l.direct} className={s.idle} />

    <g className={s.live} data-active={mode === "relay"}>
      <path d={l.viaRelay} className={s.glow} />
      <path d={l.viaRelay} className={s.tunnel} />
      <path d={l.viaRelay} className={s.pulse} pathLength="1" />
      <path d={l.viaRelay} className={`${s.pulse} ${s.back}`} pathLength="1" />
      {l.relayLocks.map(([x, y]) => <Lock key={x + y} x={x} y={y} />)}
      {l.relayText[0] && <text x={l.relayText[0][0]} y={l.relayText[0][1]} {...title}>Encrypted tunnel</text>}
      {l.relayText[1] && <text x={l.relayText[1][0]} y={l.relayText[1][1]} {...small}>sealed end to end, through the relay</text>}
      {l.blockedLines.map((line, i) => <text key={line} x={l.blocked[i][0]} y={l.blocked[i][1]} {...small}>{line}</text>)}
    </g>

    <g className={s.live} data-active={mode === "direct"}>
      <path d={l.direct} className={s.glow} />
      <path d={l.direct} className={s.tunnel} />
      <path d={l.direct} className={s.pulse} pathLength="1" />
      <path d={l.direct} className={`${s.pulse} ${s.back}`} pathLength="1" />
      <Lock x={l.directLock[0]} y={l.directLock[1]} />
      <text x={l.directText[0][0]} y={l.directText[0][1]} {...title}>Encrypted tunnel</text>
      {l.directLines.map((line, i) => <text key={line} x={l.directText[i + 1][0]} y={l.directText[i + 1][1]} {...small}>{line}</text>)}
    </g>

    {/* The relay sits on top of its path, so the light passes behind it */}
    <rect x={l.relay.x} y={l.relay.y} width={l.relay.w} height="62" rx="16" fill={PANEL} stroke={LINE} />
    <text x={l.relay.x + l.relay.w / 2} y={l.relay.y + 28} textAnchor="middle" fontFamily={FONT} fontSize="16" fontWeight="500" fill={TEXT}>AXe relay</text>
    <text x={l.relay.x + l.relay.w / 2} y={l.relay.y + 47} textAnchor="middle" fontFamily={FONT} fontSize="11.5" fill={MUTED}>
      {mode === "relay" ? "cannot read it" : "introduces the two"}
    </text>

    {!l.over && panels}
  </svg>
}

const captions = [
  ["direct", "Direct connection", "The relay helps the endpoints find each other. When their networks allow a direct connection, Xcode’s traffic travels between the Mac and device without passing through the relay."],
  ["relay", "Relay connection", "Some mobile, office and hotel networks block direct connections. Both endpoints then connect out to the AXe relay. It forwards encrypted traffic and has no key to decrypt it."],
] as const

/** The two routes the encrypted tunnel can take. It alternates by itself until the reader picks a route or pauses it. */
export default function Route() {
  const [mode, setMode] = useState<Mode>("direct")
  const [paused, setPaused] = useState(false)
  const [picked, setPicked] = useState(false)

  useEffect(() => {
    if (paused || picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => setMode((now) => (now === "direct" ? "relay" : "direct")), 8000)
    return () => clearInterval(timer)
  }, [paused, picked])

  return <figure className={s.route} data-paused={paused}>
    <div className={s.diagramHeader}>
      <span>QUIC / iroh · End-to-end encrypted</span>
      <button className={s.motionControl} onClick={() => setPaused(!paused)} aria-label={paused ? "Play connection animation" : "Pause connection animation"}>
        {paused ? <Play size={14} /> : <Pause size={14} />}<span>{paused ? "Play" : "Pause"}</span>
      </button>
    </div>
    <div className={s.scene} role="img" aria-label={`Your Mac’s Wireless Bridge and your device’s background VPN extension are the encryption endpoints. ${mode === "direct" ? "Traffic travels directly between them." : "Traffic passes through the AXe relay, which has no decryption key."}`}>
      <Drawing mode={mode} name="wide" /><Drawing mode={mode} name="compact" />
    </div>
    <div className={s.routeControls} role="group" aria-label="Connection route">
      {captions.map(([name, , ]) => <button key={name} aria-pressed={mode === name} onClick={() => { setMode(name); setPicked(true) }}>
        {name === "direct" ? "Direct" : "Via relay"}
      </button>)}
    </div>
    <figcaption className={s.routeCaption}>
      {captions.map(([name, title, text]) => <div key={name} aria-hidden={mode !== name} data-active={mode === name}>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>)}
    </figcaption>
  </figure>
}
