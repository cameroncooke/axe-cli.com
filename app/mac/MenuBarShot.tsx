import Image from "next/image"
import s from "./mac.module.css"

/**
 * The corner of a Mac's screen: the right-hand end of the menu bar, with AXe's icon in it, and the
 * AXe menu open underneath. The bar is drawn here; the menu is a picture of the real one.
 */
export default function MenuBarShot({ compact = false }: { compact?: boolean }) {
  const icon = "h-[15px] w-auto text-black/80"
  return (
    <div
      role="img"
      aria-label="A Mac's menu bar with AXe's icon in it, and the AXe menu open underneath. AXe Server is in use: an iPhone Duo is using an iPhone 17 Pro simulator. Wireless Bridge is in use: Xcode is using the iPhone Duo. Below are recent activity, Pair a Device and Connect to Another Mac."
      className={compact ? `${s.menuScreen} ${s.compact}` : s.menuScreen}
    >
      <div className="flex h-7 items-center justify-end gap-[14px] bg-white/75 px-3 backdrop-blur" aria-hidden="true">
        {/* AXe: a Mac's screen with a phone in front of it, lit while its menu is open, with a dot for "in use". */}
        <span className="relative flex h-[22px] w-[30px] items-center justify-center rounded-[5px] bg-black/15">
          <svg viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className={icon}>
            <path d="M11 11.5H2.5A1.5 1.5 0 0 1 1 10V3a1.5 1.5 0 0 1 1.5-1.5h11A1.5 1.5 0 0 1 15 3v1.5M5 14.5h4.5M7.5 11.5v3" />
            <rect x="13" y="6.5" width="6" height="8.5" rx="1.3" />
          </svg>
          <span className="absolute right-[3px] top-[2px] h-[6px] w-[6px] rounded-full bg-[#30b34d]" />
        </span>
        <svg viewBox="0 0 20 15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={icon}>
          <path d="M1.5 5.2a12 12 0 0 1 17 0M4.5 8.4a7.8 7.8 0 0 1 11 0M7.5 11.5a3.6 3.6 0 0 1 5 0" />
        </svg>
        <svg viewBox="0 0 28 13" fill="none" className="h-[12px] w-auto text-black/80">
          <rect x="0.7" y="0.7" width="23.6" height="11.6" rx="3.4" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
          <rect x="2.4" y="2.4" width="17" height="8.2" rx="2" fill="currentColor" />
          <path d="M26 4.5v4a2 2 0 0 0 1.3-2 2 2 0 0 0-1.3-2Z" fill="currentColor" fillOpacity="0.5" />
        </svg>
        <svg viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.5" className={icon}>
          <rect x="1" y="1" width="16" height="5" rx="2.5" />
          <rect x="1" y="8" width="16" height="5" rx="2.5" />
          <circle cx="4" cy="3.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="14" cy="10.5" r="1.4" fill="currentColor" stroke="none" />
        </svg>
        <span className="text-[13px] font-medium tracking-tight text-black/85">Tue 9:41</span>
      </div>
      <div className="px-3 pb-6 pt-[5px]">
        <Image
          src="/mac/menu.png"
          alt=""
          width={696}
          height={1020}
          priority={!compact}
          className="ml-auto h-auto w-full max-w-[348px] drop-shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
        />
      </div>
    </div>
  )
}
