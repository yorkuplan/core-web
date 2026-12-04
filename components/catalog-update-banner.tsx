"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Sparkles, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const VIEWS_KEY = "yuplan-catalog-update-2026-12-views"
const MAX_VIEWS = 2

export function CatalogUpdateBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const views = Number(localStorage.getItem(VIEWS_KEY) ?? 0)
      if (views >= MAX_VIEWS) return
      localStorage.setItem(VIEWS_KEY, String(views + 1))
      setVisible(true)
    } catch {
      setVisible(true)
    }
  }, [])

  const dismiss = () => setVisible(false)

  if (!visible) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-50 max-w-[min(30rem,calc(100vw-2rem))] animate-in fade-in slide-in-from-bottom-2 duration-300"
    >
      <div className="rounded-xl bg-primary p-4 text-primary-foreground shadow-2xl ring-4 ring-primary/20">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/15">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1 space-y-1.5">
            <span className="inline-block rounded-full bg-primary-foreground px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-primary">
              New
            </span>
            <p className="text-lg font-extrabold leading-tight">
              <span className="text-xl">200+</span> new course offerings are live
            </p>
            <div className="text-sm leading-snug text-primary-foreground/90">
              <span className="mb-4 block text-base font-semibold text-primary-foreground">Winter catalog just got bigger!</span>
              <div className="flex items-center gap-0.5 whitespace-nowrap text-[14.5px]">
                <span>Didn&apos;t find your course?</span>
              <Link
                href="/contact"
                onClick={dismiss}
                className="ml-0.5 inline-flex whitespace-nowrap align-middle rounded-md border-2 border-primary-foreground/80 px-1.5 py-0.5 text-[10px] font-semibold text-primary-foreground shadow-[0_0_14px_rgba(255,255,255,0.35)] transition-colors hover:bg-primary-foreground/15"
              >
                Reach out to support
              </Link>
              </div>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 shrink-0 -mr-1 -mt-1 text-primary-foreground/80 hover:bg-primary-foreground/15 hover:text-primary-foreground"
            onClick={dismiss}
            aria-label="Dismiss catalog update notice"
          >
            <X className="!h-5 !w-5" strokeWidth={2.5} />
          </Button>
        </div>
      </div>
    </div>
  )
}
