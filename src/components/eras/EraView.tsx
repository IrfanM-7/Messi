'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { EraId } from '@/lib/eraData'
import BarcaEra from '@/components/eras/BarcaEra'
import ArgEra from '@/components/eras/ArgEra'
import MiamiEra from '@/components/eras/MiamiEra'
import KingEra from '@/components/eras/KingEra'

interface EraViewProps {
  era: EraId
  onBack: () => void
}

const eraColors: Record<EraId, string> = {
  barca: '#EDBB00',
  arg: '#74ACDF',
  miami: '#F7B5CD',
  king: '#D4AF37',
}

const EraComponents: Record<EraId, React.ComponentType> = {
  barca: BarcaEra,
  arg: ArgEra,
  miami: MiamiEra,
  king: KingEra,
}

export default function EraView({ era, onBack }: EraViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const EraComponent = EraComponents[era]
  const accentColor = eraColors[era]

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [era])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
      ref={scrollRef}
    >
      {/* Back button */}
      <button
        onClick={onBack}
        style={{
          position: 'fixed',
          top: 24,
          left: 24,
          zIndex: 200,
          background: 'rgba(0,0,0,0.5)',
          border: `1px solid rgba(255,255,255,0.15)`,
          color: '#fff',
          padding: '10px 22px',
          borderRadius: 40,
          cursor: 'pointer',
          fontSize: 11,
          letterSpacing: 3,
          textTransform: 'uppercase',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          transition: 'all 0.3s ease',
          fontFamily: 'inherit',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.12)'
          e.currentTarget.style.borderColor = accentColor
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(0,0,0,0.5)'
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
        }}
      >
        <ArrowLeft size={14} />
        Return
      </button>

      {/* Top accent line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '100%',
          height: 2,
          background: `linear-gradient(to right, transparent, ${accentColor}, transparent)`,
          zIndex: 150,
          transformOrigin: 'left',
        }}
      />

      <EraComponent />
    </motion.div>
  )
}
