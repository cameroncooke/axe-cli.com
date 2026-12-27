"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Github, Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"

type Group = { label: string; items: readonly { label: string; href: string; summary: string }[] }

export default function SiteHeader({ groups }: { groups: readonly Group[] }) {
  const route = usePathname()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState<string | null>(null)
  const [stars, setStars] = useState(0)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    fetch("/api/github-stats")
      .then(response => response.ok ? response.json() : null)
      .then(data => setStars(data?.stars ?? 0))
      .catch(() => setStars(0))
  }, [])

  function close() {
    setMenu(null)
    setOpen(false)
  }

  useEffect(() => {
    if (!open && !menu) return
    const outside = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) close() }
    document.addEventListener("pointerdown", outside)
    return () => document.removeEventListener("pointerdown", outside)
  }, [open, menu])

  return (
    <header ref={header}
      className="sticky top-0 z-50 border-b border-white/[.08] bg-[#06090f]/90 backdrop-blur-xl"
      onKeyDown={event => {
        if (event.key !== "Escape") return
        if (menu) {
          header.current?.querySelector<HTMLButtonElement>('button[aria-controls="' + menu + '-menu"]')?.focus()
          setMenu(null)
        } else if (open) {
          close()
          toggle.current?.focus()
        }
      }}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close() }}
      onClick={event => { if ((event.target as Element).closest("a")) close() }}
    >
      <div className="mx-auto flex h-16 w-[90%] max-w-[1240px] items-center justify-between gap-5">
        <Link href="/" className="flex shrink-0 items-center gap-1" aria-label="AXe home">
          <Image src="/icon.png" alt="" width={32} height={32} className="rounded-lg icon-glow" />
          <Image src="/axe-text.png" alt="" width={791} height={315} className="h-6 w-auto" />
        </Link>
        <button ref={toggle} className="order-last py-2 lg:hidden" onClick={() => open ? close() : setOpen(true)}
          aria-label={open ? "Close menu" : "Open menu"} aria-controls="site-nav" aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="site-nav" aria-label="Main" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto text-[#c6d3e6] lg:max-h-none lg:overflow-visible bg-[#080c14] px-[5%] py-4 text-sm shadow-xl lg:static lg:flex lg:flex-row lg:gap-6 lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-9`}>
          {groups.map(({ label, items }) => {
            const expanded = menu === label
            return (
              <div key={label} className="relative">
                <button className="flex w-full items-center justify-between gap-1.5 py-2 text-left hover:text-white aria-expanded:text-cyan-300 data-[active=true]:text-cyan-300"
                  aria-controls={label + "-menu"} aria-expanded={expanded} data-active={items.some(item => item.href === route)}
                  onClick={() => setMenu(expanded ? null : label)}>
                  {label}<ChevronDown size={15} className={expanded ? "rotate-180" : ""} />
                </button>
                <div id={label + "-menu"} hidden={!expanded}
                  className="mt-1 rounded-2xl border border-white/10 bg-[#0b111d] p-2 shadow-xl lg:absolute lg:left-1/2 lg:top-full lg:mt-3 lg:w-[340px] lg:-translate-x-1/2">
                  {items.map(item => (
                    <Link key={item.href} href={item.href} aria-current={route === item.href ? "page" : undefined}
                      className="block rounded-xl px-3 py-2.5 text-base font-semibold text-white hover:bg-white/5 focus-visible:bg-white/5 aria-[current=page]:text-cyan-300">
                      {item.label}
                      <span className="mt-0.5 block text-sm font-normal leading-snug text-[#adbbd1]">{item.summary}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
          <Link href="/cloud-agents" aria-current={route === "/cloud-agents" ? "page" : undefined}
            className="py-2 hover:text-white aria-[current=page]:text-cyan-300">Cloud agent case study</Link>
          <Link href="/docs" aria-current={route === "/docs" ? "page" : route.startsWith("/docs/") ? "location" : undefined}
            className="py-2 hover:text-white aria-[current=page]:text-cyan-300 aria-[current=location]:text-cyan-300">Docs</Link>
        </nav>
        <div className="ml-auto flex items-center gap-4 lg:ml-0">
          <a href="https://github.com/cameroncooke/AXe" aria-label={stars ? `GitHub, ${stars} stars` : "GitHub"}
            className="hidden items-center gap-1.5 text-sm text-slate-300 hover:text-white sm:flex">
            <Github size={17} />{stars > 0 && stars.toLocaleString()}
          </a>
          <Link href="/#get-started" className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-[#03141f] hover:bg-cyan-200">
            Get started
          </Link>
        </div>
      </div>
    </header>
  )
}
