"use client"
import { useState, useCallback } from "react"
import Link from "next/link"

import { siteConfig } from "@/config/site"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const openMenu = useCallback(() => setOpen(true), [])

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-3">
        <MainNav items={siteConfig.mainNav} onOpenMenu={openMenu} />
      </div>
      <MobileNav open={open} onOpenChange={setOpen} />
    </header>
  )
}
