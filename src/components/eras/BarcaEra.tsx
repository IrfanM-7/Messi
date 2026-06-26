'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { Trophy, Star, Calendar } from 'lucide-react'
import { eras } from '@/lib/eraData'

const d = eras.barca

export default function BarcaEra() {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      style={{
        background: 'radial-gradient(ellipse at 25% 15%, rgba(0,77,152,0.35) 0%, transparent 55%), radial-gradient(ellipse at 75% 85%, rgba(165,0,68,0.25) 0%, transparent 50%), #050810',
        minHeight: '100vh',
      }}
    >
      {/* Hero */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem 2rem 4rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(0,77,152,0.2) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div style={{ fontSize: 10, letterSpacing: 7, color: '#EDBB00', textTransform: 'uppercase', marginBottom: '1.5rem', opacity: 0.8 }}>
          2004 — 2021
        </div>
        <h1
          style={{
            fontSize: 'clamp(44px, 8vw, 108px)',
            fontWeight: 300,
            letterSpacing: 4,
            textTransform: 'uppercase',
            lineHeight: 0.9,
            marginBottom: '0.5rem',
          }}
        >
          FC
        </h1>
        <h1
          style={{
            fontSize: 'clamp(44px, 8vw, 108px)',
            fontWeight: 300,
            letterSpacing: 4,
            textTransform: 'uppercase',
            lineHeight: 0.9,
            color: '#EDBB00',
          }}
        >
          Barcelona
        </h1>
        <p style={{ fontSize: 13, letterSpacing: 5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginTop: '2rem' }}>
          {d.tagline}
        </p>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>
          Career Statistics
        </div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem', color: '#EDBB00' }}>
          Numbers That Defy Reality
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 1,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: 12,
            overflow: 'hidden',
          }}
        >
          {d.stats.map((stat: { value: string | number; label: string; animated?: boolean }, i: number) => (
            <div key={i} style={{ background: '#050810', padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(32px,5vw,54px)', fontWeight: 300, color: i % 2 === 0 ? '#EDBB00' : '#fff', lineHeight: 1 }}>
                <AnimatedCounter value={typeof stat.value === 'number' ? stat.value : 0} />
              </div>
              <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.35, marginTop: 8 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trophies */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>
          Honours
        </div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem' }}>
          Trophy Cabinet
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {d.trophies.map((t: { name: string; count: string }, i: number) => (
            <div
              key={i}
              style={{
                background: 'rgba(237,187,0,0.06)',
                border: '1px solid rgba(237,187,0,0.2)',
                borderRadius: 8,
                padding: '12px 18px',
                fontSize: 12,
                letterSpacing: 0.5,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <Trophy size={14} style={{ color: '#EDBB00' }} />
              <span style={{ color: '#EDBB00', fontWeight: 600 }}>{t.count}</span>
              <span style={{ opacity: 0.7 }}>{t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Ballon d&apos;Or years */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>
          Individual Awards
        </div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem', color: '#EDBB00' }}>
          Ballon d&apos;Or Years
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {[2009, 2010, 2011, 2012, 2015, 2019].map((year) => (
            <div
              key={year}
              style={{
                background: 'rgba(237,187,0,0.08)',
                border: '1px solid rgba(237,187,0,0.25)',
                borderRadius: 10,
                padding: '20px 28px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 300, color: '#EDBB00' }}>{year}</div>
              <div style={{ fontSize: 9, letterSpacing: 3, opacity: 0.4, textTransform: 'uppercase', marginTop: 4 }}>Ballon d&apos;Or</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>
          Career Arc
        </div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2.5rem' }}>
          Timeline
        </h2>
        <div className="timeline-line" style={{ position: 'relative', paddingLeft: 28 }}>
          {d.timeline.map((event: { year: string; title: string; detail: string }, i: number) => (
            <div key={i} style={{ position: 'relative', paddingBottom: 40, paddingLeft: 28 }}>
              <div
                style={{
                  position: 'absolute',
                  left: -4,
                  top: 6,
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  border: '1px solid #EDBB00',
                  background: 'transparent',
                }}
              />
              <div style={{ fontSize: 10, letterSpacing: 3, color: '#EDBB00', opacity: 0.6, marginBottom: 4, textTransform: 'uppercase' }}>
                {event.year}
              </div>
              <div style={{ fontSize: 18, fontWeight: 300, marginBottom: 6 }}>{event.title}</div>
              <div style={{ fontSize: 13, opacity: 0.45, lineHeight: 1.7 }}>{event.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div style={{ width: 60, height: 1, background: 'rgba(237,187,0,0.35)', margin: '0 auto 60px' }} />

      {/* Records */}
      <section style={{ padding: '0 2rem 120px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>
          Records
        </div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem' }}>
          Untouchable Milestones
        </h2>
        <ul style={{ listStyle: 'none' }}>
          {d.records.map((r: { label: string; value: string }, i: number) => (
            <li
              key={i}
              style={{
                padding: '18px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <span style={{ fontSize: 14, opacity: 0.55 }}>{r.label}</span>
              <span style={{ fontSize: 22, fontWeight: 300, color: '#EDBB00', flexShrink: 0 }}>{r.value}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
