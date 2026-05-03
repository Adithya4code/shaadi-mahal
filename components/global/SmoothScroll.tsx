'use client'
import Lenis from '@studio-freight/lenis'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,          // slightly lower = smoother feel (was 0.1)
      smoothWheel: true,
      wheelMultiplier: 1.0, // default feels more natural (was 0.9, too slow)
      touchMultiplier: 1.5,
      infinite: false,
    })
    lenisRef.current = lenis

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)

    // Use Lenis' own RAF loop instead of GSAP ticker to avoid double-scheduling.
    // GSAP ticker + lenis.raf can cause frames to fire out of phase, producing chop.
    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Keep ScrollTrigger in sync when the virtual scroll position changes
    ScrollTrigger.refresh()

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return <>{children}</>
}
