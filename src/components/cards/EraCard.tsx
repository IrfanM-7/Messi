'use client'

import { useMouseTilt } from '@/hooks/useMouseTilt'
import { EraId, EraData } from '@/lib/eraData'
import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'

interface EraCardProps {
  era: EraData
  locked?: boolean
  unlocking?: boolean
  onClick: (id: EraId) => void
  style?: React.CSSProperties
  floatClass?: string
}

export default function EraCard({ era, locked = false, unlocking = false, onClick, style, floatClass = 'float-1' }: EraCardProps) {
  const { ref, handleMouseMove, handleMouseLeave } = useMouseTilt(18)

  const ringColors: Record<EraId, string> = {
    barca: '#EDBB00',
    arg: '#F6B40E',
    miami: '#F7B5CD',
    king: '#D4AF37',
  }
  const ringColor = ringColors[era.id]

  return (
    <motion.div
      className={`absolute ${floatClass} ${unlocking ? 'animate-king-unlock' : ''}`}
      style={{
        ...style,
        width: 200,
        height: 300,
        cursor: locked ? 'default' : 'pointer',
        filter: locked ? 'brightness(0.45) blur(3px)' : 'none',
        transition: 'filter 1.5s ease',
      }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2 + (era.id === 'king' ? 0 : era.id === 'arg' ? 0.1 : era.id === 'barca' ? 0.2 : 0.3) }}
      onClick={() => !locked && onClick(era.id)}
    >
      {/* Glow halo */}
      <div
        style={{
          position: 'absolute',
          inset: -3,
          borderRadius: 20,
          background: `radial-gradient(ellipse, ${era.glowColor}, transparent 70%)`,
          opacity: 0,
          transition: 'opacity 0.4s',
          zIndex: -1,
        }}
        className="card-glow-halo"
      />

      {/* Pulsing ring */}
      <div
        style={{
          position: 'absolute',
          inset: -6,
          borderRadius: 22,
          border: `1.5px solid ${ringColor}`,
          opacity: 0,
          transition: 'opacity 0.4s',
          zIndex: 2,
          pointerEvents: 'none',
          animation: 'ringPulse 2.5s ease-in-out infinite',
        }}
        className="card-ring"
      />

      {/* Card body */}
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: 16,
          position: 'relative',
          overflow: 'hidden',
          transition: 'transform 0.12s ease, box-shadow 0.4s ease',
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        className="card-inner-body"
      >
        {/* Background gradient */}
        <div
          style={{
            position: 'absolute', inset: 0,
            background: era.gradient,
            borderRadius: 16,
          }}
        />

        {/* Noise texture overlay */}
        <div
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.04\'/%3E%3C/svg%3E")',
            borderRadius: 16,
            zIndex: 1,
          }}
        />

        {/* Shimmer layer */}
        <div
          className="card-shimmer"
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)',
            zIndex: 3,
            pointerEvents: 'none',
            borderRadius: 16,
          }}
        />

        {/* Border */}
        <div
          style={{
            position: 'absolute', inset: 0,
            borderRadius: 16,
            border: '1px solid rgba(255,255,255,0.18)',
            zIndex: 4,
            pointerEvents: 'none',
          }}
        />

        {/* Content */}
        <div
          style={{
            position: 'absolute', inset: 0,
            zIndex: 5,
            padding: 16,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Top badge */}
          <div
            style={{
              fontSize: 9,
              letterSpacing: 3,
              textTransform: 'uppercase',
              padding: '4px 10px',
              borderRadius: 20,
              border: '1px solid rgba(255,255,255,0.25)',
              background: 'rgba(0,0,0,0.3)',
              backdropFilter: 'blur(4px)',
              width: 'fit-content',
              color: era.textAccent,
            }}
          >
            {era.badgeText}
          </div>

          {/* Bottom info */}
          <div>
            <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.5, marginBottom: 4 }}>
              {era.subtitle}
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 300,
                letterSpacing: 0.5,
                lineHeight: 1.1,
                color: era.id === 'king' ? era.accentColor : '#ffffff',
              }}
            >
              {era.name}<br />
              {era.id === 'barca' ? 'Messi' : era.id === 'arg' ? 'Messi' : era.id === 'miami' ? 'Messi' : 'Messi'}
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: 14, marginTop: 12 }}>
              {era.stats.slice(0, 3).map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: era.accentColor }}>
                    {typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}
                  </div>
                  <div style={{ fontSize: 8, letterSpacing: 1, opacity: 0.45, textTransform: 'uppercase' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lock overlay */}
        {locked && (
          <div
            style={{
              position: 'absolute', inset: 0, zIndex: 10,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              background: 'rgba(0,0,0,0.35)',
              backdropFilter: 'blur(2px)',
              borderRadius: 16,
            }}
          >
            <Lock size={28} style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 8 }} />
            <div style={{ fontSize: 9, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.4 }}>
              Explore All Eras
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .card-inner-body:hover + .card-ring,
        .card-inner-body:hover ~ .card-glow-halo {
          opacity: 1;
        }
        .card-inner-body:hover {
          box-shadow: 0 40px 100px rgba(0,0,0,0.85), 0 0 60px ${era.glowColor};
        }
      `}</style>
    </motion.div>
  )
}
