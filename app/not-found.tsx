import Link from "next/link"

import { AnimatedGradient } from "@/components/motion/animated-gradient"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"

export default function NotFound() {
  return (
    <main className="noise relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 text-center">
      <div aria-hidden className="absolute inset-0 bg-aurora" />
      <AnimatedGradient />
      <div className="absolute inset-0 bg-grid-fade" aria-hidden />

      <div className="relative z-10">
        <p className="text-[clamp(6rem,24vmin,14rem)] leading-none font-bold tracking-tighter">
          4<em className="font-display font-normal text-brand italic">0</em>4
        </p>
        <h1 className="mt-4 text-xl font-semibold tracking-tight">
          This page shipped to{" "}
          <em className="font-display font-normal italic">nowhere</em>.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm text-pretty text-muted-foreground">
          The link is broken, the page moved, or it never existed in the first
          place.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button render={<Link href="/" />}>Back home</Button>
          <Button variant="outline" render={<Link href="/projects" />}>
            View projects
          </Button>
        </div>
        <p className="mt-8 hidden items-center justify-center gap-1.5 font-mono text-xs text-muted-foreground md:flex">
          or press <Kbd>⌘K</Kbd> to search
        </p>
      </div>
    </main>
  )
}
