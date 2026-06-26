'use client'

import { useScrollReveal } from '@/hooks/useScrollReveal'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { Star } from 'lucide-react'
import { eras } from '@/lib/eraData'

const d = eras.miami
const PINK = '#F7B5CD'

export default function MiamiEra() {
  const ref = useScrollReveal()

  return (
    <div
      ref={ref}
      style={{
        background: 'radial-gradient(ellipse at 65% 15%, rgba(247,181,205,0.18) 0%, transparent 55%), radial-gradient(ellipse at 20% 80%, rgba(247,181,205,0.08) 0%, transparent 50%), #050810',
        minHeight: '100vh',
      }}
    >
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6rem 2rem 4rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(247,181,205,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ fontSize: 10, letterSpacing: 7, color: PINK, textTransform: 'uppercase', marginBottom: '1.5rem', opacity: 0.7 }}>
          2023 — Present
        </div>
        <h1 style={{ fontSize: 'clamp(44px, 8vw, 108px)', fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', lineHeight: 0.9, color: PINK, marginBottom: '0.4rem' }}>
          Inter
        </h1>
        <h1 style={{ fontSize: 'clamp(44px, 8vw, 108px)', fontWeight: 300, letterSpacing: 4, textTransform: 'uppercase', lineHeight: 0.9 }}>
          Miami
        </h1>
        <p style={{ fontSize: 13, letterSpacing: 5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginTop: '2rem' }}>
          {d.tagline}
        </p>
      </section>

      {/* Stats */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>MLS Statistics</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem', color: PINK }}>
          The Miami Effect
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
          {d.stats.map((stat: { value: string | number; label: string; animated?: boolean }, i: number) => (
            <div key={i} style={{ background: '#050810', padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(32px,5vw,54px)', fontWeight: 300, color: i % 2 === 0 ? PINK : '#fff', lineHeight: 1 }}>
                {typeof stat.value === 'number'
                  ? <AnimatedCounter value={stat.value} />
                  : stat.value}
              </div>
              <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.35, marginTop: 8 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Impact grid */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Impact</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem', color: PINK }}>
          Transforming American Soccer
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px,1fr))', gap: 1, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, overflow: 'hidden' }}>
          {[
            { value: 'MLS', label: 'TV Ratings Record' },
            { value: '↑300%', label: 'Miami Jersey Sales' },
            { value: 'Sold Out', label: 'Every Home Game' },
            { value: 'Global', label: 'Broadcast Deals' },
          ].map((item, i) => (
            <div key={i} style={{ background: '#050810', padding: '28px 20px', textAlign: 'center' }}>
              <div style={{ fontSize: 'clamp(22px,3vw,36px)', fontWeight: 300, color: i % 2 === 0 ? PINK : '#fff', lineHeight: 1 }}>{item.value}</div>
              <div style={{ fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', opacity: 0.35, marginTop: 8 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section style={{ padding: '0 2rem 80px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Arrival</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2.5rem' }}>The Night Everything Changed</h2>
        <div className="timeline-line" style={{ position: 'relative', paddingLeft: 28 }}>
          {d.timeline.map((event: { year: string; title: string; detail: string }, i: number) => (
            <div key={i} style={{ position: 'relative', paddingBottom: 40, paddingLeft: 28 }}>
              <div style={{ position: 'absolute', left: -4, top: 6, width: 8, height: 8, borderRadius: '50%', border: `1px solid ${PINK}`, background: 'transparent' }} />
              <div style={{ fontSize: 10, letterSpacing: 3, color: PINK, opacity: 0.6, marginBottom: 4, textTransform: 'uppercase' }}>{event.year}</div>
              <div style={{ fontSize: 18, fontWeight: 300, marginBottom: 6 }}>{event.title}</div>
              <div style={{ fontSize: 13, opacity: 0.45, lineHeight: 1.7 }}>{event.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Trophies */}
      <section style={{ padding: '0 2rem 120px', maxWidth: 900, margin: '0 auto' }} className="reveal">
        <div style={{ fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', opacity: 0.35, marginBottom: '1rem' }}>Honours at Miami</div>
        <h2 style={{ fontSize: 'clamp(22px,4vw,42px)', fontWeight: 300, letterSpacing: 2, marginBottom: '2rem' }}>Building a Legacy in Pink</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {d.trophies.map((t: { name: string; count: string }, i: number) => (
            <div key={i} style={{ background: 'rgba(247,181,205,0.06)', border: `1px solid rgba(247,181,205,0.2)`, borderRadius: 8, padding: '12px 18px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Star size={14} style={{ color: PINK }} />
              <span style={{ color: PINK, fontWeight: 600 }}>{t.count}</span>
              <span style={{ opacity: 0.7 }}>{t.name}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
