import { Cloud, Smartphone } from "lucide-react"
import styles from "./Orbit.module.css"

// Orthographic view across the North Atlantic. The camera sits at 18° S, 36° W.
const radians = Math.PI / 180
const tilt = 18 * radians
const radius = 1130

function project(longitude: number, latitude: number) {
  const angle = (longitude + 36) * radians
  const parallel = radius * Math.cos(latitude * radians)
  const x = 768 + parallel * Math.sin(angle)
  const y = 1330 - radius * Math.cos(tilt) * Math.sin(latitude * radians) - parallel * Math.sin(tilt) * Math.cos(angle)
  return [x.toFixed(1), y.toFixed(1)].join(" ")
}

// Clip each ellipse at the two points where it meets the horizon.
function parallel(lat: number) {
  const rx = radius * Math.cos(lat * radians)
  const ry = rx * Math.sin(tilt)
  const limit = Math.acos(Math.tan(tilt) * Math.tan(lat * radians)) / radians
  return `M${project(-36 - limit, lat)} A${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 1 ${project(-36 + limit, lat)}`
}

const rows = Array.from({ length: 118 }, (_, index) => parallel(22 + index * 0.42))
const latitudes = [30, 40, 50, 60, 70].map(parallel).join("")

const meridians = Array.from({ length: 17 }, (_, index) => {
  const angle = (index - 8) * 10
  const limit = Math.atan(Math.cos(angle * radians) / Math.tan(tilt)) / radians
  const points = Array.from({ length: 17 }, (_, i) => project(angle - 36, 20 + (limit - 20) * i / 16))
  return "M" + points.join("L")
}).join("")

// Simplified coastlines share the same projection as the grid.
const shores: [number, number][][] = [
  [[-105,20],[-100,53],[-82,52],[-78,52],[-76,56],[-79,58],[-77,62],[-72,61],[-70,58],[-66,59],[-64,58],[-63,56],[-59,55],[-61,54],[-56,53],[-57,51],[-61,50],[-66,50],[-70,48],[-65,49],[-64,48],[-65,47],[-63,46],[-61,47],[-60,46],[-64,44],[-66,43],[-65,45],[-67,45],[-70,43],[-70,42],[-69,41],[-72,41],[-74,40],[-74,39],[-76,38],[-75,35],[-78,34],[-81,31],[-80,27],[-81,25],[-83,27],[-84,30],[-91,29],[-96,27],[-97,23]],
  [[-59,48],[-56,51.5],[-56,50],[-53,49],[-52,47],[-54,47.5],[-56,47],[-56,48]],
  [[-53,70],[-52,67],[-54,66],[-52,64],[-51,63],[-48,61],[-44,60],[-42,62],[-40,63],[-41,64],[-37,65.5],[-33,66],[-31,68],[-25,69],[-23,70],[-24,71]],
  [[-24,66],[-21,65.5],[-19,66.2],[-14,66],[-13.5,65],[-16,64],[-20,63.5],[-23,64],[-22,65]],
  [[-6,58.5],[-3,58.6],[-4,57.6],[-1.8,57.5],[-3,56],[-1.5,55],[-0.2,53.5],[1.7,52.8],[0.6,51.5],[1.2,51],[-2,50.6],[-5.6,50],[-4,51],[-2.7,51.6],[-5.4,51.8],[-4.5,53.5],[-3,53.5],[-3.5,54.5],[-5.5,55],[-5,56],[-6,57]],
  [[-10,51.5],[-10,53],[-9.6,54.5],[-8,54.5],[-7.5,55.4],[-5.5,55],[-6.2,53],[-6.5,52]],
  [[-9,43],[-7,43.7],[-2,43.4],[-1,44.5],[-1,46],[0,46.5],[-2,47.3],[-4.8,48],[-4.2,48.7],[-1.7,48.7],[-2,49.7],[0,49.5],[2,51],[4,52],[5,53],[8,53.4],[8.6,55],[8,56.5],[10.6,57.6],[10,55],[12,55],[12,54],[17,54.5],[21,56],[23,58],[27,60],[24,60],[22,61],[24,65],[21,64],[17,62],[18,60],[16,57],[13,55],[11,57],[11,59],[7,58],[5,59],[6,62],[10,63],[14,65],[17,65],[30,60],[42,53],[45,37],[24,40],[21,38],[19,41],[14,45],[13,43],[17,40],[16,38],[13,41],[9,44],[6,43],[3,43.5],[3,42],[0,40],[-1,38],[-5,36],[-7,37],[-9,37],[-8.7,39],[-9.6,39.5]],
  [[-17,21],[-13,28],[-10,30],[-9,32],[-6,34],[-5,36],[-2,35],[3,37],[10,37],[11,34],[20,32],[24,32],[24,20]],
]
const land = shores.map((coast) => "M" + coast.map(([lon, lat]) => project(lon, lat)).join("L") + "Z").join("")

const route = "M368 354 C548 -50 988 -50 1168 354"

export default function Orbit() {
  return (
    <div className={styles.orbit} aria-hidden="true">
      <div className={styles.scene}>
        <svg viewBox="0 0 1536 600" fill="none" className={styles.art}>
          <defs>
            <radialGradient id="vpn-sky" gradientUnits="userSpaceOnUse" cx="768" cy="1330" r="1330">
              <stop offset=".58" stopColor="#061330" stopOpacity="0" />
              <stop offset=".76" stopColor="#07357c" stopOpacity=".37" />
              <stop offset=".823" stopColor="#0065bc" stopOpacity=".46" />
              <stop offset=".843" stopColor="#0fbbe7" stopOpacity=".63" />
              <stop offset=".849" stopColor="#82f9ff" />
              <stop offset=".851" stopColor="#24beff" stopOpacity=".76" />
              <stop offset=".857" stopColor="#0078ff" stopOpacity=".45" />
              <stop offset=".88" stopColor="#1157d4" stopOpacity=".24" />
              <stop offset="1" stopColor="#235eff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="vpn-light" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="1456" y2="0">
              <stop stopColor="#285cff" />
              <stop offset=".28" stopColor="#20d8ff" />
              <stop offset=".5" stopColor="#bafffc" />
              <stop offset=".7" stopColor="#35cbff" />
              <stop offset="1" stopColor="#4851ff" />
            </linearGradient>
            <clipPath id="vpn-shores"><path d={land} /></clipPath>
            <g id="vpn-points" stroke="url(#vpn-light)" strokeLinecap="round" strokeDasharray=".1 7.6">
              <path d={rows.filter((_, i) => i % 2 === 0).join("")} />
              <path d={rows.filter((_, i) => i % 2 === 1).join("")} strokeDashoffset="3.85" />
            </g>
          </defs>
          <rect width="1536" height="600" fill="url(#vpn-sky)" />
          <g className={styles.earth}>
            <path d={meridians + latitudes} stroke="#78dfff" strokeOpacity=".22" />
            <use href="#vpn-points" strokeWidth="1.7" opacity=".4" />
            <use href="#vpn-points" strokeWidth="2.9" clipPath="url(#vpn-shores)" />
          </g>
          <path d={route} stroke="url(#vpn-light)" strokeWidth="1.8" opacity=".22" />
          <path d={route} pathLength="1" className={styles.draw} stroke="url(#vpn-light)" strokeWidth="3" />
          <path d={route} pathLength="1" className={styles.pulse} stroke="white" strokeWidth="5" strokeLinecap="round" />
          {[368, 1168].map((cx) => (
            <g key={cx} transform={`translate(${cx} 354)`}>
              <ellipse rx="50" ry="24" fill="#00cfff" fillOpacity=".17" stroke="#65e5ff" strokeOpacity=".45" />
              <ellipse rx="30" ry="14" fill="#12d6ff" fillOpacity=".38" stroke="#adf9ff" />
              <circle r="9" fill="white" className={styles.link} />
            </g>
          ))}
        </svg>
        <div className={styles.mac}><Cloud strokeWidth={1.7} />Xcode on Mac</div>
        <div className={styles.phone}><Smartphone strokeWidth={1.7} />Your iPhone</div>
      </div>
    </div>
  )
}
