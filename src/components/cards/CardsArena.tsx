'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import EraCard from '@/components/cards/EraCard'
import { eras, EraId } from '@/lib/eraData'
import { Lock } from 'lucide-react'

// Global persistence coordinates to preserve walk progress when navigating back from EraView
let persistedZ = 0
let persistedX = 0

const eraOrder: EraId[] = ['barca', 'arg', 'miami', 'king']

// 3D coordinates for each card exhibit along the corridor path
const cardPositions = {
  barca: { x: -280, y: -40, z: -800 },
  arg:   { x: 280,  y: -40, z: -1800 },
  miami: { x: -280, y: -40, z: -2800 },
  king:  { x: 0,    y: -70, z: -4400 },
}

const floatClasses: Record<EraId, string> = {
  barca: 'float-1',
  arg:   'float-2',
  miami: 'float-3',
  king:  'float-4',
}

const pagePositions = [0, -800, -1800, -2800, -4400]

function getNearestPageIndex(z: number, positions: number[]) {
  return positions.reduce((closest, _, index) => {
    return Math.abs(positions[index] - z) < Math.abs(positions[closest] - z) ? index : closest
  }, 0)
}

// Key trophies surrounding King Messi in the Royal Hall
const trophiesList = [
  { name: 'FIFA World Cup', year: '2022', count: '1x', x: -280, z: -4250, icon: '🏆' },
  { name: 'Ballon d\'Or', year: 'Record', count: '8x', x: 280, z: -4250, icon: '⚽' },
  { name: 'Champions League', year: 'FCB', count: '4x', x: -280, z: -4550, icon: '🏆' },
  { name: 'Copa América', year: '2021', count: '1x', x: 280, z: -4550, icon: '🏆' },
]

interface CardsArenaProps {
  visitedEras: Set<EraId>
  onEnterEra: (era: EraId) => void
}

export default function CardsArena({ visitedEras, onEnterEra }: CardsArenaProps) {
  const allVisited = visitedEras.has('barca') && visitedEras.has('arg') && visitedEras.has('miami')
  const [kingUnlocking, setKingUnlocking] = useState(false)
  const [kingUnlocked, setKingUnlocked] = useState(false)

  // React state for HUD updates (throttled to limit React re-renders)
  const [positionZ, setPositionZ] = useState(persistedZ)

  const availablePagePositions = allVisited ? pagePositions : pagePositions.slice(0, 4)
  const pageIndexRef = useRef(getNearestPageIndex(persistedZ, availablePagePositions))
  const lastTapTimeRef = useRef(0)

  const scrollToPageIndex = (index: number) => {
    const nextIndex = Math.max(0, Math.min(availablePagePositions.length - 1, index))
    pageIndexRef.current = nextIndex
    targetZ.current = availablePagePositions[nextIndex]
  }

  // DOM node references for high performance direct manipulation (bypasses React's render loops)
  const containerRef = useRef<HTMLDivElement>(null)
  const cameraRef = useRef<HTMLDivElement>(null)
  const corridorRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const doorLeftRef = useRef<HTMLDivElement>(null)
  const doorRightRef = useRef<HTMLDivElement>(null)

  // Refs for tracking card structures and trophy pedestals
  const cardRefs = {
    barca: useRef<HTMLDivElement>(null),
    arg: useRef<HTMLDivElement>(null),
    miami: useRef<HTMLDivElement>(null),
    king: useRef<HTMLDivElement>(null),
  }
  const trophyRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]

  // Movement coordinates (target values for damping/momentum lerping)
  const targetZ = useRef(persistedZ)
  const targetX = useRef(persistedX)
  const targetRotY = useRef(0)
  const targetRotX = useRef(0)

  // Input states
  const activeKeys = useRef<Record<string, boolean>>({})
  const isDragging = useRef(false)
  const prevMousePos = useRef({ x: 0, y: 0 })
  const frameCount = useRef(0)

  useEffect(() => {
    if (allVisited && !kingUnlocked) {
      setKingUnlocking(true)
      const t = setTimeout(() => {
        setKingUnlocked(true)
        setKingUnlocking(false)
      }, 2000)
      return () => clearTimeout(t)
    }
  }, [allVisited, kingUnlocked])

  // Persist camera coordinates on unmount
  useEffect(() => {
    return () => {
      persistedZ = targetZ.current
      persistedX = targetX.current
    }
  }, [])

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      activeKeys.current[e.code] = true
    }
    const handleKeyUp = (e: KeyboardEvent) => {
      activeKeys.current[e.code] = false
    }
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  // Scroll wheel controls (moves camera along Z depth axis with page-like PDF snapping)
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      const direction = e.deltaY > 0 ? 1 : -1
      const currentIndex = pageIndexRef.current
      scrollToPageIndex(currentIndex + direction)
    }
    const container = containerRef.current
    if (container) {
      window.addEventListener('wheel', handleWheel, { passive: false })
    }
    return () => {
      if (container) {
        window.removeEventListener('wheel', handleWheel)
      }
    };
  }, [availablePagePositions])

  // Mouse drag / Touch drag controls (for cinematic pan/look-around camera effects)
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      // Ignore click/drag if clicking an active EraCard element
      if ((e.target as HTMLElement).closest('.card-inner-body')) return
      isDragging.current = true
      prevMousePos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return
      const deltaX = e.clientX - prevMousePos.current.x
      const deltaY = e.clientY - prevMousePos.current.y

      // Update camera yaw/pitch angles
      targetRotY.current = Math.max(-16, Math.min(16, targetRotY.current + deltaX * 0.08))
      targetRotX.current = Math.max(-12, Math.min(12, targetRotX.current - deltaY * 0.05))

      prevMousePos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseUp = () => {
      isDragging.current = false
      // Smoothly return look angles back to center
      targetRotY.current = 0
      targetRotX.current = 0
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('mousedown', handleMouseDown)
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }
    return () => {
      if (container) {
        container.removeEventListener('mousedown', handleMouseDown)
      }
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  // Touch controls (for mobile compatibility)
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if ((e.target as HTMLElement).closest('.card-inner-body')) return
      const now = Date.now()
      const firstPageIndex = getNearestPageIndex(targetZ.current, availablePagePositions)
      if (now - lastTapTimeRef.current < 320 && firstPageIndex === 0) {
        scrollToPageIndex(1)
        lastTapTimeRef.current = 0
        return
      }
      lastTapTimeRef.current = now
      isDragging.current = true
      const touch = e.touches[0]
      prevMousePos.current = { x: touch.clientX, y: touch.clientY }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return
      const touch = e.touches[0]
      const deltaX = touch.clientX - prevMousePos.current.x
      const deltaY = touch.clientY - prevMousePos.current.y

      // Drag up/down translates camera forward/backward
      const walkSensitivity = 2.5
      const limit = allVisited ? -4600 : -3300
      targetZ.current = Math.max(limit, Math.min(0, targetZ.current + deltaY * walkSensitivity))

      // Drag left/right rotates camera look angle
      targetRotY.current = Math.max(-16, Math.min(16, targetRotY.current + deltaX * 0.12))

      prevMousePos.current = { x: touch.clientX, y: touch.clientY }
    }

    const handleTouchEnd = () => {
      isDragging.current = false
      targetRotY.current = 0
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('touchstart', handleTouchStart, { passive: true })
      container.addEventListener('touchmove', handleTouchMove, { passive: true })
      container.addEventListener('touchend', handleTouchEnd)
    }
    return () => {
      if (container) {
        container.removeEventListener('touchstart', handleTouchStart)
        container.removeEventListener('touchmove', handleTouchMove)
      }
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [allVisited])

  // Unified RequestAnimationFrame loop for damping animations and LOD updates
  useEffect(() => {
    let animId = 0

    let currentZ = targetZ.current
    let currentX = targetX.current
    let currentRotY = 0
    let currentRotX = 0

    const updateCamera = () => {
      // Walk forward/backward using keyboard keys
      const walkSpeed = 9
      if (activeKeys.current['KeyW'] || activeKeys.current['ArrowUp']) {
        const limit = allVisited ? -4600 : -3300
        targetZ.current = Math.max(limit, targetZ.current - walkSpeed)
      }
      if (activeKeys.current['KeyS'] || activeKeys.current['ArrowDown']) {
        targetZ.current = Math.min(0, targetZ.current + walkSpeed)
      }

      // Sidestep (strafe) left/right using keyboard keys
      const strafeSpeed = 4.5
      if (activeKeys.current['KeyA'] || activeKeys.current['ArrowLeft']) {
        targetX.current = Math.min(100, targetX.current + strafeSpeed)
      }
      if (activeKeys.current['KeyD'] || activeKeys.current['ArrowRight']) {
        targetX.current = Math.max(-100, targetX.current - strafeSpeed)
      }

      // Damping (lerp) logic for cinematic weight
      currentZ += (targetZ.current - currentZ) * 0.08
      currentX += (targetX.current - currentX) * 0.08
      currentRotY += (targetRotY.current - currentRotY) * 0.08
      currentRotX += (targetRotX.current - currentRotX) * 0.08

      const nearestPage = getNearestPageIndex(currentZ, availablePagePositions)
      const snappingTarget = availablePagePositions[nearestPage]
      if (Math.abs(currentZ - snappingTarget) < 40) {
        currentZ = snappingTarget
        targetZ.current = snappingTarget
        pageIndexRef.current = nearestPage
      }

      // Direct DOM update of Camera rotation yaw/pitch
      const camera = cameraRef.current
      if (camera) {
        camera.style.transform = `rotateX(${currentRotX}deg) rotateY(${-currentRotY}deg)`
      }

      // Direct DOM update of Corridor translations
      const corridor = corridorRef.current
      if (corridor) {
        corridor.style.transform = `translate3d(${currentX}px, 0px, ${-currentZ}px)`
      }

      // Level of Detail (LOD) visibility checks for cards based on camera depth
      eraOrder.forEach((id) => {
        const pos = cardPositions[id]
        const cardZ = pos.z
        const distance = Math.abs(currentZ - cardZ)
        const cardEl = cardRefs[id].current

        if (cardEl) {
          if (distance < 250) {
            // Close: Fully loaded, text readable, hover is active
            cardEl.style.opacity = '1'
            cardEl.style.filter = 'blur(0px) brightness(1.1)'
            cardEl.style.transform = `translate3d(0, 0, ${cardZ}px) scale(1.04)`
            cardEl.style.pointerEvents = 'auto'
          } else if (distance < 650) {
            // Medium: Partially visible, edges & gradients show, text blurred
            cardEl.style.opacity = '0.55'
            cardEl.style.filter = 'blur(4px) brightness(0.65)'
            cardEl.style.transform = `translate3d(0, 0, ${cardZ}px) scale(0.95)`
            cardEl.style.pointerEvents = 'none'
          } else {
            // Far: Pure glowing silhouette blur
            cardEl.style.opacity = '0.12'
            cardEl.style.filter = 'blur(12px) brightness(0.22)'
            cardEl.style.transform = `translate3d(0, 0, ${cardZ}px) scale(0.85)`
            cardEl.style.pointerEvents = 'none'
          }
        }
      })

      // Golden Doors proximity open/close logic
      const doorL = doorLeftRef.current
      const doorR = doorRightRef.current
      if (doorL && doorR) {
        if (allVisited && currentZ < -3000) {
          const pct = Math.min(1, Math.max(0, (currentZ - (-3000)) / -300))
          doorL.style.transform = `translateX(-${pct * 165}px)`
          doorR.style.transform = `translateX(${pct * 165}px)`
        } else {
          doorL.style.transform = 'translateX(0px)'
          doorR.style.transform = 'translateX(0px)'
        }
      }

      // Trophy exhibit LOD checking
      if (allVisited) {
        trophiesList.forEach((t, idx) => {
          const el = trophyRefs[idx].current
          if (el) {
            const distance = Math.abs(currentZ - t.z)
            if (distance < 300) {
              el.style.opacity = '1'
              el.style.filter = 'blur(0px) scale(1.02)'
            } else if (distance < 700) {
              el.style.opacity = '0.45'
              el.style.filter = 'blur(4px) scale(0.9)'
            } else {
              el.style.opacity = '0'
              el.style.filter = 'blur(12px) scale(0.8)'
            }
          }
        })
      }

      // Title header parallax blur
      if (titleRef.current) {
        if (currentZ < -350) {
          titleRef.current.style.opacity = '0'
          titleRef.current.style.filter = 'blur(12px)'
        } else {
          const opacity = Math.max(0, 1 - (Math.abs(currentZ) / 300))
          titleRef.current.style.opacity = opacity.toString()
          titleRef.current.style.filter = `blur(${Math.max(0, (Math.abs(currentZ) / 45))}px)`
        }
      }

      // Throttle HUD update state renders to preserve CPU budget
      if (frameCount.current % 4 === 0) {
        setPositionZ(currentZ)
      }
      frameCount.current++

      animId = requestAnimationFrame(updateCamera)
    }

    animId = requestAnimationFrame(updateCamera)
    return () => cancelAnimationFrame(animId)
  }, [allVisited, kingUnlocked])

  return (
    <div
      ref={containerRef}
      onDoubleClick={() => {
        if (pageIndexRef.current === 0) {
          scrollToPageIndex(1)
        }
      }}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#04060a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'grab',
      }}
    >
      {/* 3D Camera Rotation Rig */}
      <div
        ref={cameraRef}
        style={{
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* 3D Corridor Container */}
        <div
          ref={corridorRef}
          style={{
            transformStyle: 'preserve-3d',
            position: 'absolute',
            width: '100%',
            height: '100%',
          }}
        >
          {/* 3D Corridor Floor Grid (Polished, reflective surface) */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 2400,
              height: 6000,
              marginLeft: -1200,
              backgroundImage: 'radial-gradient(ellipse at 50% 10%, rgba(212,175,55,0.16), transparent 75%), radial-gradient(rgba(255, 255, 255, 0.05) 1.5px, transparent 1.5px)',
              backgroundSize: '100% 100%, 40px 40px',
              transform: 'rotateX(90deg) translate3d(0, 0, -350px)',
              transformOrigin: 'top center',
              opacity: 0.9,
            }}
          />

          {/* 3D Corridor Ceiling */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 2400,
              height: 6000,
              marginLeft: -1200,
              backgroundImage: 'radial-gradient(ellipse at 50% 10%, rgba(212,175,55,0.06), transparent 75%), radial-gradient(rgba(255, 255, 255, 0.02) 1.5px, transparent 1.5px)',
              backgroundSize: '100% 100%, 40px 40px',
              transform: 'rotateX(-90deg) translate3d(0, 0, -350px)',
              transformOrigin: 'top center',
              opacity: 0.7,
            }}
          />

          {/* Left Wall */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 6000,
              height: 700,
              marginLeft: -6000,
              marginTop: -350,
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(rgba(212,175,55,0.05), transparent)',
              backgroundSize: '200px 100%',
              transform: 'rotateY(90deg) translate3d(0, 0, -600px)',
              transformOrigin: 'right center',
            }}
          />

          {/* Right Wall */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 6000,
              height: 700,
              marginLeft: 0,
              marginTop: -350,
              backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(rgba(212,175,55,0.05), transparent)',
              backgroundSize: '200px 100%',
              transform: 'rotateY(-90deg) translate3d(0, 0, -600px)',
              transformOrigin: 'left center',
            }}
          />

          {/* Title Banner Exhibit (At entrance Z = -250px) */}
          <div
            ref={titleRef}
            style={{
              position: 'absolute',
              left: '50%',
              top: '25%',
              transform: 'translate3d(-50%, 0, -250px)',
              textAlign: 'center',
              width: 600,
              pointerEvents: 'none',
              transition: 'opacity 0.3s ease, filter 0.3s ease',
            }}
          >
            <div style={{ fontSize: 10, letterSpacing: 8, color: '#D4AF37', textTransform: 'uppercase', marginBottom: '1rem', opacity: 0.75 }}>
              An Interactive 3D Museum
            </div>
            <h1 style={{ fontSize: 'clamp(28px, 4.5vw, 52px)', fontWeight: 300, letterSpacing: 6, textTransform: 'uppercase', lineHeight: 1.1, color: '#ffffff' }}>
              The <span className="gold-shimmer">Legacy</span> of<br />Lionel Messi
            </h1>
            <div style={{ fontSize: 11, letterSpacing: 5, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginTop: '1.5rem' }}>
              Walk forward to enter
            </div>
          </div>

          {/* 3D Spotlights on the Floor */}
          {[
            { z: -800, color: 'rgba(0, 77, 152, 0.22)', x: -280 },
            { z: -1800, color: 'rgba(116, 172, 223, 0.22)', x: 280 },
            { z: -2800, color: 'rgba(247, 181, 205, 0.18)', x: -280 },
            { z: -4400, color: 'rgba(212, 175, 55, 0.28)', x: 0 },
          ].map((light, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 500,
                height: 500,
                marginTop: 100,
                marginLeft: -250 + light.x,
                backgroundImage: `radial-gradient(circle, ${light.color} 0%, transparent 70%)`,
                transform: 'rotateX(90deg) translate3d(0, 0, -340px)',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />
          ))}

          {/* Golden Corridor Gates (Z = -3400px) */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 400,
              height: 450,
              marginTop: -225,
              marginLeft: -200,
              transform: 'translate3d(0, 0, -3400px)',
              transformStyle: 'preserve-3d',
              zIndex: 5,
            }}
          >
            {/* Left Gate */}
            <div
              ref={doorLeftRef}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: 200,
                height: '100%',
                background: 'linear-gradient(135deg, #181108, #30220f, #181108)',
                border: '2px solid #D4AF37',
                borderRight: '1px solid #D4AF37',
                borderRadius: '8px 0 0 8px',
                boxShadow: 'inset 0 0 35px rgba(212,175,55,0.18)',
                transition: 'transform 0.1s linear',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                paddingRight: 12,
              }}
            >
              <div style={{ width: 6, height: 40, background: '#D4AF37', borderRadius: 3 }} />
            </div>

            {/* Right Gate */}
            <div
              ref={doorRightRef}
              style={{
                position: 'absolute',
                left: 200,
                top: 0,
                width: 200,
                height: '100%',
                background: 'linear-gradient(135deg, #181108, #30220f, #181108)',
                border: '2px solid #D4AF37',
                borderLeft: '1px solid #D4AF37',
                borderRadius: '0 8px 8px 0',
                boxShadow: 'inset 0 0 35px rgba(212,175,55,0.18)',
                transition: 'transform 0.1s linear',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                paddingLeft: 12,
              }}
            >
              <div style={{ width: 6, height: 40, background: '#D4AF37', borderRadius: 3 }} />
            </div>

            {/* Locked Gateway Banner */}
            {!allVisited && (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(5,3,1,0.65)',
                  backdropFilter: 'blur(4px)',
                  borderRadius: 8,
                  border: '1px dashed rgba(212,175,55,0.4)',
                  zIndex: 10,
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 12, animation: 'ringPulse 2s infinite', display: 'flex', justifyContent: 'center' }}>🔒</div>
                <div style={{ fontSize: 9, letterSpacing: 3, textTransform: 'uppercase', color: '#D4AF37', opacity: 0.88, textAlign: 'center', lineHeight: 1.6, padding: '0 24px' }}>
                  Explore Barcelona, Argentina & Miami<br />to unlock the Royal Corridor
                </div>
              </div>
            )}
          </div>

          {/* Floating Gold Trophies in the Royal Hall (Z = -4200 to -4600px) */}
          {allVisited && trophiesList.map((t, idx) => (
            <div
              key={idx}
              ref={trophyRefs[idx]}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: 140,
                height: 180,
                marginTop: 35,
                marginLeft: -70 + t.x,
                transform: `translate3d(0, 0, ${t.z}px)`,
                transformStyle: 'preserve-3d',
                transition: 'opacity 0.3s ease, filter 0.3s ease, transform 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-end',
                pointerEvents: 'none',
              }}
            >
              {/* Floating Trophy Badge */}
              <div
                style={{
                  fontSize: 32,
                  filter: 'drop-shadow(0 0 10px rgba(212,175,55,0.85))',
                  marginBottom: 10,
                }}
              >
                {t.icon}
              </div>
              {/* Trophy Label */}
              <div
                style={{
                  background: 'rgba(15,10,5,0.82)',
                  border: '1px solid #D4AF37',
                  borderRadius: 8,
                  padding: '6px 10px',
                  textAlign: 'center',
                  width: '100%',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.6)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 600, color: '#D4AF37' }}>{t.count}</div>
                <div style={{ fontSize: 9, color: '#ffffff', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>{t.name}</div>
                <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{t.year}</div>
              </div>
            </div>
          ))}

          {/* The Era Collectible Card Exhibits */}
          {eraOrder.map((id) => {
            const isKing = id === 'king'
            const locked = isKing && !kingUnlocked
            const pos = cardPositions[id]
            return (
              <div
                key={id}
                ref={cardRefs[id]}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  width: 200,
                  height: 300,
                  marginTop: -150 + pos.y,
                  marginLeft: -100 + pos.x,
                  transform: `translate3d(0, 0, ${pos.z}px)`,
                  transformStyle: 'preserve-3d',
                  transition: 'opacity 0.3s ease, filter 0.3s ease, transform 0.3s ease-out',
                }}
              >
                <EraCard
                  era={eras[id]}
                  locked={locked}
                  unlocking={isKing && kingUnlocking}
                  onClick={onEnterEra}
                  floatClass={floatClasses[id]}
                />
              </div>
            )
          })}
        </div>
      </div>

      {/* Atmospheric Vignette Vignette Depth Haze Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle, transparent 20%, #04060a 95%)',
          pointerEvents: 'none',
          zIndex: 8,
        }}
      />

      {/* Interactive HUD HUD Progression Overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: 35,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          zIndex: 100,
          pointerEvents: 'none',
          width: '100%',
          maxWidth: 450,
          padding: '0 20px',
        }}
      >
        {/* Navigation Instructions */}
        <div style={{ fontSize: 9, letterSpacing: 3, opacity: 0.5, textTransform: 'uppercase', textAlign: 'center', color: '#ffffff', width: 'max-content' }}>
          Scroll or press WASD / Arrows to Walk · Drag to Look
        </div>

        {/* Cinematic Walk Progress Bar */}
        <div style={{ position: 'relative', width: '100%', height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2 }}>
          {/* Progression Fill */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              height: '100%',
              width: `${Math.min(100, (Math.abs(positionZ) / 4400) * 100)}%`,
              background: 'linear-gradient(90deg, #D4AF37, #F5D06E)',
              borderRadius: 2,
              transition: 'width 0.1s linear',
            }}
          />

          {/* Exhibition Node Markers along the track */}
          {[
            { label: 'Start', percent: 0 },
            { label: 'Barca', percent: (800 / 4400) * 100 },
            { label: 'Arg', percent: (1800 / 4400) * 100 },
            { label: 'Miami', percent: (2800 / 4400) * 100 },
            { label: 'King', percent: 100 },
          ].map((node, i) => {
            const isCompleted = Math.abs(positionZ) >= (node.percent / 100) * 4400 - 50
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: `${node.percent}%`,
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: isCompleted ? '#D4AF37' : '#10121a',
                  border: `1.5px solid ${isCompleted ? '#F5D06E' : 'rgba(255,255,255,0.2)'}`,
                  transition: 'all 0.3s ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: -20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    fontSize: 7,
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                    color: isCompleted ? '#ffffff' : 'rgba(255,255,255,0.4)',
                    fontWeight: isCompleted ? 600 : 400,
                  }}
                >
                  {node.label}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
