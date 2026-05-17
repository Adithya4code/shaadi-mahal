'use client'
import Image from 'next/image'
import Link from 'next/link'
import { IMAGES } from '@/lib/images'
import { useEnquiryModal } from '@/context/EnquiryModalContext'

export default function CTABanner() {
  const { open } = useEnquiryModal()
  return (
    <section style={{ position: 'relative', overflow: 'hidden', padding: 'calc(var(--sec-y)*1.25) 0' }}>
      <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
        <Image src={IMAGES.HERO_CEREMONY} alt="Wedding ceremony — Shaadi Mahal" fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: 'center 40%' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'var(--overlay-dark)' }} />
      </div>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--gold), transparent)', zIndex: 1 }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, var(--gold), transparent)', zIndex: 1 }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '760px', margin: '0 auto', padding: '0 var(--sec-x)', textAlign: 'center' }}>
        <div data-reveal style={{ display: 'inline-block', width: '40px', height: '40px', border: '1px solid var(--gold)', borderRadius: '50%', lineHeight: '38px', fontSize: '12px', color: 'var(--gold)', marginBottom: '28px' }}>◆</div>
        <h2 data-reveal style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px,5vw,72px)', fontWeight: 300, lineHeight: 1.06, color: '#FAF7F2', marginBottom: '24px' }}>
          Your wedding story<br /><em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>begins with a call.</em>
        </h2>
        <p data-reveal style={{ fontSize: 'var(--text-small)', color: 'rgba(245,240,232,0.7)', lineHeight: 1.85, maxWidth: '480px', margin: '0 auto 40px' }}>
          Every great celebration starts with a single conversation. Tell us your vision — we'll bring it to life, down to the last petal.
        </p>
        <div data-reveal style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={() => open('CTA Banner')} className="btn-primary" style={{ padding: '16px 40px' }}>Send an Enquiry</button>
          <Link href="/packages" style={{ padding: '15px 40px', display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#FAF7F2', border: '1px solid rgba(245,240,232,0.35)', borderRadius: 'var(--radius-sm)', fontSize: 'var(--text-micro)', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>View Packages</Link>
        </div>
        <p data-reveal style={{ marginTop: '36px', fontSize: 'var(--text-caption)', letterSpacing: '2px', textTransform: 'uppercase', color: 'rgba(245,240,232,0.4)', fontFamily: 'var(--font-body)' }}>
          500+ weddings crafted · Est. 2012 · Bangalore
        </p>
      </div>
    </section>
  )
}
