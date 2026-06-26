'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { Trophy } from 'lucide-react'
import { eras } from '@/lib/eraData'

const d = eras.arg
const wcData = [
  { year: '2006', result: 'Quarter-Final', glory: false },
  { year: '2010', result: 'Quarter-Final', glory: false },
  { year: '2014', result: 'Runner-Up', glory: true },
  { year: '2018', result: 'Round of 16', glory: false },
  { year: '2022', result: 'World Champion 🏆', glory: true },
]

export default function ArgEra() {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      style={{
        background: 'radial-gradient(ellipse at 50% 20%, rgba(116,172,223,0.28) 0%, transparent 60%), radial-gradient(ellipse at 20% 70%, rgba(246,180,14,0.1) 0%, transparent 50%), #050810',
        minHeight: '100vh',
      }}
    >
      {/* Hero */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: '6rem 2rem 4rem', textAlign: 'center', position: 'relative', overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(116,172,223,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ fontSize: 10, letterSpacing: 7, color: '#F6B40E', textTransform: 'uppercase', marginBottom: '1.5rem', opacity: 0.8 }}>
          La Albiceleste
        </div>
        <h1 style={{ fontSize: 'clamp(44px, 8vw, 108px)', fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', lineHeight: 0.9, color: '#74ACDF', marginBottom: '0.4rem' }}>
          Argentina
        </h1>
        <h1 style={{ fontSize: 'clamp(44px, 8vw, 108px)', fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', lineHeight: 0.9 }}>
          Era
        </h1>
        <p style={{ fontSize: 13, letterSpacing: 5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginTop: '2rem' }}>
          {d.tagline}
        </p>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>International Career</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem', color: '#F6B40E' }}>
          A Nation&apos;s Heartbeat
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
          {d.stats.map((stat: { value: string | number; label: string; animated?: boolean }, i: number) => (
            <div key={i} style={{ background: '#050810', padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(32px,5vw,54px)', fontWeight: 300, color: i % 2 === 0 ? '#F6B40E' : '#fff', lineHeight: 1 }}>
                <AnimatedCounter value={typeof stat.value === 'number' ? stat.value : 0} />
              </div>
              <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.35, marginTop: 8 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* World Cup journey */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Road to Glory</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem' }}>World Cup Journey</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
          {wcData.map((wc) => (
            <div
              key={wc.year}
              style={{
                textAlign: 'center',
                padding: '20px 8px',
                border: `1px solid ${wc.glory ? '#F6B40E' : 'rgba(255,255,255,0.07)'}`,
                borderRadius: 10,
                background: wc.glory ? 'rgba(246,180,14,0.08)' : 'transparent',
                transition: 'all 0.3s',
              }}
            >
              <div style={{ fontSize: 20, fontWeight: 300, color: wc.glory ? '#F6B40E' : '#fff', marginBottom: 6 }}>{wc.year}</div>
              <div style={{ fontSize: 9, letterSpacing: 1, textTransform: 'uppercase', opacity: wc.glory ? 1 : 0.35, color: wc.glory ? '#F6B40E' : 'inherit' }}>
                {wc.result}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2022 story */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>2022 — Qatar</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2.5rem', color: '#F6B40E' }}>
          The Greatest World Cup
        </h2>
        <div className="timeline-line" style={{ position: 'relative', paddingLeft: 28 }}>
          {d.timeline.map((event: { year: string; title: string; detail: string }, i: number) => (
            <div key={i} style={{ position: 'relative', paddingBottom: 40, paddingLeft: 28 }}>
              <div style={{ position: 'absolute', left: -4, top: 6, width: 8, height: 8, borderRadius: '50%', border: '1px solid #F6B40E', background: 'transparent' }} />
              <div style={{ fontSize: 10, letterSpacing: 3, color: '#74ACDF', opacity: 0.7, marginBottom: 4, textTransform: 'uppercase' }}>{event.year}</div>
              <div style={{ fontSize: 18, fontWeight: 300, marginBottom: 6 }}>{event.title}</div>
              <div style={{ fontSize: 13, opacity: 0.45, lineHeight: 1.7 }}>{event.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trophies */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Trophies</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem' }}>International Honours</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {d.trophies.map((t: { name: string; count: string }, i: number) => (
            <div key={i} style={{ background: 'rgba(246,180,14,0.06)', border: '1px solid rgba(246,180,14,0.2)', borderRadius: 8, padding: '12px 18px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Trophy size={14} style={{ color: '#F6B40E' }} />
              <span style={{ color: '#F6B40E', fontWeight: 600 }}>{t.count}</span>
              <span style={{ opacity: 0.7 }}>{t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Records */}
      <section style={{ padding: '0 2rem 120px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Records</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem' }}>Argentina Legend</h2>
        <ul style={{ listStyle: 'none' }}>
          {d.records.map((r: { label: string; value: string }, i: number) => (
            <li key={i} style={{ padding: '18px 0', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 14, opacity: 0.55 }}>{r.label}</span>
              <span style={{ fontSize: 22, fontWeight: 300, color: '#74ACDF', flexShrink: 0 }}>{r.value}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
