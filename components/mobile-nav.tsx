"use client"
import Link from "next/link"
import { siteConfig } from "@/config/site"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet"

interface MobileNavProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function MobileNav({ open, onOpenChange }: MobileNavProps) {
  const links = siteConfig.mainNav

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full max-w-[380px] p-0">
        <SheetHeader className="px-4 py-4 border-b">
          <SheetTitle className="text-left">{siteConfig.name}</SheetTitle>
        </SheetHeader>
        
        <nav className="px-4 py-4">
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.href}>
                <SheetClose asChild>
                  <Link 
                    href={l.href} 
                    className="block rounded-md px-3 py-2 text-sm hover:bg-accent transition-colors"
                  >
                    {l.title}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t px-4 py-4">
          <div className="mb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Social Links
          </div>
          <div className="flex gap-2">
            <a 
              href={siteConfig.links.github} 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex h-9 items-center rounded-md border px-3 text-xs hover:bg-accent transition-colors"
            >
              GitHub
            </a>
            <a 
              href={siteConfig.links.twitter} 
              target="_blank" 
              rel="noreferrer" 
              className="inline-flex h-9 items-center rounded-md border px-3 text-xs hover:bg-accent transition-colors"
            >
              Twitter
            </a>
          </div>
        </div>

        <div className="border-t px-4 py-4">
          <div className="text-xs text-muted-foreground">
            <p>Korea Grand Sale 2026</p>
            <p className="mt-1">AI-Powered K-Culture Experience</p>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}


