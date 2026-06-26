'use client'

import { useRef, useCallback } from 'react'

export function useMouseTilt(strength = 20) {
  const ref = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number>(0)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return

    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      const rotY = x * strength
      const rotX = -y * strength
      el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04) translateZ(10px)`

      const shimmer = el.querySelector<HTMLElement>('.card-shimmer')
      if (shimmer) {
        const angle = 105 + x * 50
        const intensity = 0.05 + Math.abs(x) * 0.12
        shimmer.style.background = `linear-gradient(${angle}deg, transparent 30%, rgba(255,255,255,${intensity}) 50%, transparent 70%)`
      }
    })
  }, [strength])

  const handleMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    cancelAnimationFrame(frameRef.current)
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateZ(0)'
    const shimmer = el.querySelector<HTMLElement>('.card-shimmer')
    if (shimmer) {
      shimmer.style.background = 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)'
    }
  }, [])

  return { ref, handleMouseMove, handleMouseLeave }
}
