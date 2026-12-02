"use client"

import { useEffect, useRef } from "react"
import { initCare } from "@/lib/care-init"

// Wires up one page of the site once it is on screen, and undoes it when the visitor leaves the page.
export function useCare() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (root.current) return initCare(root.current)
  }, [])

  return root
}
