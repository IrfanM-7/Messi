'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval)
          setTimeout(() => setVisible(false), 500)
          return 100
        }
        return p + Math.random() * 18 + 4
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'fixed', inset: 0,
            zIndex: 1000,
            background: '#020408',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{ fontSize: 48, marginBottom: '1.5rem' }}>⚽</div>
            <div style={{ fontSize: 10, letterSpacing: 8, color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.8rem', opacity: 0.7 }}>
              Loading
            </div>
            <div style={{ fontSize: 22, fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', marginBottom: '3rem', color: 'rgba(255,255,255,0.8)' }}>
              The Legacy
            </div>
            <div style={{ width: 200, height: 1, background: 'rgba(255,255,255,0.08)', borderRadius: 1, overflow: 'hidden', margin: '0 auto' }}>
              <motion.div
                style={{
                  height: '100%',
                  background: 'linear-gradient(to right, #D4AF37, #F5D06E)',
                  borderRadius: 1,
                }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.2, ease: 'linear' }}
              />
            </div>
            <div style={{ fontSize: 10, letterSpacing: 2, color: 'rgba(255,255,255,0.2)', marginTop: '1rem' }}>
              {Math.round(Math.min(progress, 100))}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
