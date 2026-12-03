"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

const PAGES = [
  { href: "/platform", label: "Platform" },
  { href: "/solutions", label: "Solutions" },
  { href: "/model", label: "Model" },
  { href: "/security", label: "Security" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
]

// The navigation of the site: six pages and a contact button. The wordmark leads to the front page.
// On small screens the pages fold into a menu.
export function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(false)
  const bar = useRef<HTMLElement>(null)

  const isOn = (href: string) => pathname === href || pathname.startsWith(href + "/")

  // the menu closes when the page changes
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // on a phone or a Mac, "Contact us" opens the messaging app
  useEffect(() => {
    setMessages(/iPhone|iPad|iPod|Macintosh|Android/.test(navigator.userAgent))
  }, [])

  // a link to a place on the same page glides there, wherever in the site the link is
  useEffect(() => {
    const shell = bar.current?.closest(".gxc")
    if (!shell) return
    const go = (e: Event) => {
      const link = (e.target as Element).closest('a[href^="#"]')
      const id = link?.getAttribute("href")?.slice(1)
      const to = id ? document.getElementById(id) : null
      if (!to) return
      e.preventDefault()
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      to.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" })
      to.setAttribute("tabindex", "-1")
      to.focus({ preventScroll: true })
      window.history.replaceState(null, "", "#" + id)
    }
    shell.addEventListener("click", go)
    return () => shell.removeEventListener("click", go)
  }, [])

  const links = PAGES.map((p) => (
    <Link key={p.href} href={p.href} className={isOn(p.href) ? "on" : undefined} aria-current={isOn(p.href) ? "page" : undefined}>
      {p.label}
    </Link>
  ))

  return (
    <header
      className="nav"
      id="nav"
      ref={bar}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false)
          document.getElementById("menuBtn")?.focus()
        }
      }}
    >
      <div className="wrap">
        <Link className="wm" href="/" aria-label="Graffs.io, home">
          graffs<i>.</i>io
        </Link>
        <nav aria-label="Main">{links}</nav>
        <div className="nav-r">
          <a className="btn" href={messages ? "sms:+16177759355" : "#contact"}>
            Contact us
          </a>
          <button
            type="button"
            className="menu-btn"
            id="menuBtn"
            aria-expanded={open}
            aria-controls="menu"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path className="m1" d="M4 8h16" />
              <path className="m2" d="M4 16h16" />
            </svg>
          </button>
        </div>
      </div>
      <div className={open ? "menu open" : "menu"} id="menu" onClick={() => setOpen(false)}>
        {links}
      </div>
    </header>
  )
}
