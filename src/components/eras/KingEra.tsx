'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { Trophy, Crown } from 'lucide-react'
import { eras } from '@/lib/eraData'

const d = eras.king
const GOLD = '#D4AF37'

export default function KingEra() {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      style={{
        background: 'radial-gradient(ellipse at 50% 15%, rgba(212,175,55,0.35) 0%, transparent 60%), radial-gradient(ellipse at 20% 85%, rgba(212,175,55,0.1) 0%, transparent 50%), #050810',
        minHeight: '100vh',
      }}
    >
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem 4rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(212,175,55,0.12) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div
          style={{
            fontSize: 72,
            marginBottom: '2rem',
            animation: 'crownPulse 3s ease-in-out infinite',
            display: 'block',
          }}
        >
          👑
        </div>
        <div style={{ fontSize: 10, letterSpacing: 8, color: GOLD, textTransform: 'uppercase', marginBottom: '1.5rem', opacity: 0.8 }}>
          The Complete Legacy
        </div>
        <h1 style={{ fontSize: 'clamp(44px, 8vw, 108px)', fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', lineHeight: 0.9, color: GOLD, marginBottom: '0.4rem' }}>
          King
        </h1>
        <h1 style={{ fontSize: 'clamp(44px, 8vw, 108px)', fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', lineHeight: 0.9 }}>
          Messi
        </h1>
        <p style={{ fontSize: 13, letterSpacing: 6, textTransform: 'uppercase', color: `rgba(212,175,55,0.45)`, marginTop: '2rem' }}>
          Greatest · Of · All · Time
        </p>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Complete Career</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem', color: GOLD }}>
          The Full Story in Numbers
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 1, background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(212,175,55,0.15)`, borderRadius: 12, overflow: 'hidden' }}>
          {d.stats.map((stat: { value: string | number; label: string; animated?: boolean }, i: number) => (
            <div key={i} style={{ background: '#050810', padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(32px,5vw,54px)', fontWeight: 300, color: i % 2 === 0 ? GOLD : '#fff', lineHeight: 1 }}>
                <AnimatedCounter value={typeof stat.value === 'number' ? stat.value : 0} />
              </div>
              <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.35, marginTop: 8 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* All trophies */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>All Clubs & Country</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem', color: GOLD }}>
          Complete Trophy Cabinet
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {d.trophies.map((t: { name: string; count: string }, i: number) => (
            <div key={i} style={{ background: 'rgba(212,175,55,0.06)', border: `1px solid rgba(212,175,55,0.22)`, borderRadius: 8, padding: '12px 18px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Trophy size={14} style={{ color: GOLD }} />
              <span style={{ color: GOLD, fontWeight: 600 }}>{t.count}</span>
              <span style={{ opacity: 0.7 }}>{t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>The Complete Journey</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2.5rem' }}>Chapter by Chapter</h2>
        <div className="timeline-line" style={{ position: 'relative', paddingLeft: 28 }}>
          {d.timeline.map((event: { year: string; title: string; detail: string }, i: number) => (
            <div key={i} style={{ position: 'relative', paddingBottom: 44, paddingLeft: 28 }}>
              <div style={{ position: 'absolute', left: -4, top: 6, width: 8, height: 8, borderRadius: '50%', border: `1px solid ${GOLD}`, background: i === d.timeline.length - 1 ? GOLD : 'transparent' }} />
              <div style={{ fontSize: 10, letterSpacing: 3, color: GOLD, opacity: 0.6, marginBottom: 4, textTransform: 'uppercase' }}>{event.year}</div>
              <div style={{ fontSize: 18, fontWeight: 300, marginBottom: 6 }}>{event.title}</div>
              <div style={{ fontSize: 13, opacity: 0.45, lineHeight: 1.7 }}>{event.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Records */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Eternal Records</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem' }}>No One Will Break These</h2>
        <ul style={{ listStyle: 'none' }}>
          {d.records.map((r: { label: string; value: string }, i: number) => (
            <li key={i} style={{ padding: '18px 0', borderBottom: `1px solid rgba(212,175,55,0.08)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 14, opacity: 0.5 }}>{r.label}</span>
              <span style={{ fontSize: 22, fontWeight: 300, color: GOLD, flexShrink: 0 }}>{r.value}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Final quote */}
      <section style={{ padding: '100px 2rem 140px', textAlign: 'center' }} className="reveal">
        <div style={{ width: 60, height: 1, background: `rgba(212,175,55,0.3)`, margin: '0 auto 4rem' }} />
        <div style={{ fontSize: 10, letterSpacing: 6, color: `rgba(212,175,55,0.4)`, textTransform: 'uppercase', marginBottom: '2rem' }}>
          Final Thought
        </div>
        <blockquote
          style={{
            fontSize: 'clamp(18px,3vw,32px)',
            fontWeight: 300,
            lineHeight: 1.7,
            maxWidth: 580,
            margin: '0 auto',
            color: 'rgba(255,255,255,0.6)',
            fontStyle: 'italic',
          }}
        >
          &ldquo;{d.quote}&rdquo;
        </blockquote>
        <div style={{ fontSize: 72, marginTop: '3rem', animation: 'crownPulse 3s ease-in-out infinite' }}>👑</div>
        <div style={{ fontSize: 11, letterSpacing: 5, color: GOLD, marginTop: '1.5rem', textTransform: 'uppercase' }}>
          Lionel Andrés Messi · 1987–
        </div>
      </section>

      <style jsx>{`
        @keyframes crownPulse {
          0%, 100% { text-shadow: 0 0 20px rgba(212,175,55,0.4); }
          50% { text-shadow: 0 0 60px rgba(212,175,55,0.9), 0 0 100px rgba(212,175,55,0.4); }
        }
      `}</style>
    </div>
  )
}
