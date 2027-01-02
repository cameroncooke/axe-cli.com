"use client"

import { useEffect, useState } from "react"
import s from "./vpn.module.css"

const routes = {
  direct: {
    label: "Direct",
    title: "Straight between the two",
    text: "AXe’s relay helps your device and the Mac find each other. Once they connect directly, your traffic goes straight from one to the other and does not pass through the relay.",
    note: "introduces the two",
    path: "M128 182H284",
    back: "M284 182H128",
    seconds: 2.6,
  },
  relay: {
    label: "Through the relay",
    title: "When a network blocks the direct path",
    text: "Some networks, such as some mobile carriers and office or hotel Wi-Fi, do not allow direct connections. Then each end connects out to AXe’s relay, which passes the packets along. They are encrypted before they leave your device and the Mac, and the relay has no key, so it cannot read them.",
    note: "passes it on, unread",
    path: "M70 150C70 74 100 30 130 30H250C280 30 310 74 310 136",
    back: "M310 136C310 74 280 30 250 30H130C100 30 70 74 70 150",
    seconds: 3.8,
  },
}

type Mode = keyof typeof routes

function Packet({ path, seconds, delay }: { path: string; seconds: number; delay: number }) {
  return (
    <g className={s.packet}>
      <rect x="-12" y="-8" width="24" height="16" rx="8" />
      <path d="M-3.5-1h7v5.5h-7zM-2-1v-2a2 2 0 0 1 4 0v2" />
      <animateMotion dur={`${seconds}s`} begin={`-${delay}s`} repeatCount="indefinite" path={path} />
    </g>
  )
}

/** The two ways Developer VPN's packets travel, shown one at a time. It changes by itself until the reader picks one. */
export default function Route() {
  const [mode, setMode] = useState<Mode>("direct")
  const [picked, setPicked] = useState(false)
  const route = routes[mode]
  const relay = mode === "relay"

  useEffect(() => {
    if (picked || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => setMode((now) => (now === "direct" ? "relay" : "direct")), 7000)
    return () => clearInterval(timer)
  }, [picked])

  return (
    <div className={s.route}>
      <svg className={s.figure} viewBox="0 0 380 286" role="img" aria-label={`${route.label}. ${route.text}`} data-mode={mode}>
        <path className={s.viaRelay} d={routes.relay.path} />
        <path className={s.viaDirect} d={routes.direct.path} />

        <g className={s.relayBox}>
          <rect x="126" y="10" width="128" height="72" rx="14" />
          <text x="190" y="57">AXe relay</text>
          <text x="190" y="73" className={s.small}>{route.note}</text>
        </g>

        {relay ? (
          <g className={s.blocked}>
            <circle cx="206" cy="182" r="11" />
            <path d="M201.5 177.5l9 9m0-9l-9 9" />
            <text x="206" y="210" className={s.small}>blocked by the network</text>
          </g>
        ) : (
          <text x="206" y="210" className={s.sealed}>encrypted end to end</text>
        )}

        <g key={mode}>
          <Packet path={route.path} seconds={route.seconds} delay={0} />
          <Packet path={route.back} seconds={route.seconds} delay={route.seconds / 4} />
          {relay && <Packet path={route.path} seconds={route.seconds} delay={route.seconds / 2} />}
          {relay && <Packet path={route.back} seconds={route.seconds} delay={(route.seconds * 3) / 4} />}
          <g className={s.still} transform={relay ? "translate(190 30)" : "translate(206 182)"}>
            <rect x="-12" y="-8" width="24" height="16" rx="8" />
            <path d="M-3.5-1h7v5.5h-7zM-2-1v-2a2 2 0 0 1 4 0v2" />
          </g>
        </g>

        <g className={s.end}>
          <rect x="30" y="152" width="80" height="52" rx="7" />
          <path d="M18 210h104l-7 8H25z" />
          <text x="70" y="241">Your Mac</text>
          <text x="70" y="258" className={s.mono}>Xcode</text>
          <text x="70" y="274" className={s.small}>has a key</text>
        </g>
        <g className={s.end}>
          <rect x="290" y="138" width="40" height="76" rx="10" />
          <path d="M303 146h14" />
          <text x="310" y="241">Your device</text>
          <text x="310" y="258" className={s.mono}>Developer VPN</text>
          <text x="310" y="274" className={s.small}>has a key</text>
        </g>
      </svg>

      <div>
        <div className={s.switcher} role="group" aria-label="Choose a route">
          {(Object.keys(routes) as Mode[]).map((name) => (
            <button key={name} aria-pressed={mode === name} onClick={() => { setMode(name); setPicked(true) }}>
              {routes[name].label}
            </button>
          ))}
        </div>
        <div aria-live={picked ? "polite" : "off"} className={s.caption} key={mode}>
          <h3>{route.title}</h3>
          <p>{route.text}</p>
        </div>
      </div>
    </div>
  )
}
