'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import dynamic from 'next/dynamic'
import CardsArena from '@/components/cards/CardsArena'
import EraView from '@/components/eras/EraView'
import { EraId } from '@/lib/eraData'

const ParticleField = dynamic(() => import('@/components/ui/ParticleField'), { ssr: false })

export default function Home() {
  const [activeEra, setActiveEra] = useState<EraId | null>(null)
  const [visitedEras, setVisitedEras] = useState<Set<EraId>>(new Set())

  const handleEnterEra = (era: EraId) => {
    setVisitedEras((prev) => { const next = new Set(prev); next.add(era); return next })
    setActiveEra(era)
  }

  const handleBack = () => {
    setActiveEra(null)
  }

  return (
    <main style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <ParticleField />

      {/* Landing */}
      <AnimatePresence>
        {!activeEra && (
          <CardsArena visitedEras={visitedEras} onEnterEra={handleEnterEra} />
        )}
      </AnimatePresence>

      {/* Era view */}
      <AnimatePresence>
        {activeEra && (
          <EraView key={activeEra} era={activeEra} onBack={handleBack} />
        )}
      </AnimatePresence>
    </main>
  )
}
