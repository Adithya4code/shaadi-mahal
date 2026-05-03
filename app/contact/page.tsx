'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SITE } from '@/lib/constants'
import { IMAGES } from '@/lib/images'
import { whatsAppUrl } from '@/lib/utils'
import EnquiryForm from '@/components/forms/EnquiryForm'

const CONTACT_DETAILS = [
  {
    label: 'Studio Address',
    value: SITE.location,
    icon: '◉',
    href: 'https://maps.google.com/?q=Indiranagar+Bangalore',
  },
  {
    label: 'Email Us',
    value: SITE.email,
    icon: '✉',
    href: `mailto:${SITE.email}`,
  },
  {
    label: 'Call / WhatsApp',
    value: SITE.phone,
    icon: '✆',
    href: `tel:${SITE.phone}`,
  },
  {
    label: 'Working Hours',
    value: 'Mon – Sat · 9 AM to 7 PM',
    icon: '◷',
    href: null,
  },
]

export default function ContactPage() {
  useScrollReveal()

  return (
    <>
      {/* ── Hero ── */}
      <section style={{ position: 'relative', padding: 'calc(var(--sec-y)*1.2) var(--sec-x) var(--sec-y)', overflow: 'hidden', background: 'var(--off-black)' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <Image src={IMAGES.HERO_CEREMONY} alt="Contact Shaadi Mahal" fill sizes="100vw"
            style={{ objectFit: 'cover', objectPosition: 'center 40%', opacity: 0.2 }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, var(--off-black) 0%, rgba(13,8,2,0.85) 100%)' }} />
        </div>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: 'var(--max-width)', margin: '0 auto', textAlign: 'center' }}>
          <div className="ornament" data-reveal style={{ justifyContent: 'center' }}>Get In Touch</div>
          <h1 data-reveal style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h1)', fontWeight: 300, color: 'var(--ivory)', lineHeight: 1.08, marginBottom: '20px' }}>
            Let's begin your<br />
            <em style={{ color: 'var(--gold)', fontStyle: 'italic' }}>celebration.</em>
          </h1>
          <p data-reveal style={{ fontSize: 'var(--text-small)', color: 'var(--text-dim)', maxWidth: '460px', margin: '0 auto', lineHeight: 1.85 }}>
            Fill in the form below or reach out directly — our lead planner will respond within 24 hours.
          </p>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section style={{ background: 'var(--charcoal)', padding: 'var(--sec-y) var(--sec-x)' }}>
        <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '80px', alignItems: 'start' }}>

          {/* Left — Form */}
          <div data-reveal="left">
            <div style={{ marginBottom: '36px' }}>
              <div className="ornament">Send an Enquiry</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', fontWeight: 300, color: 'var(--ivory)', marginBottom: '12px' }}>
                Tell us your story
              </h2>
              <p style={{ fontSize: 'var(--text-small)', color: 'var(--text-dim)', lineHeight: 1.8 }}>
                The more you share, the better we can tailor our first conversation to your vision, your family, and your celebration.
              </p>
            </div>

            <div className="card-glass" style={{ padding: '40px', borderRadius: 'var(--radius-lg)' }}>
              <EnquiryForm source="Contact Page" />
            </div>
          </div>

          {/* Right — Details + Map */}
          <div data-reveal="right">
            {/* Contact cards */}
            <div style={{ marginBottom: '40px' }}>
              <div className="ornament">Find Us</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-h2)', fontWeight: 300, color: 'var(--ivory)', marginBottom: '32px' }}>
                Visit our studio
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {CONTACT_DETAILS.map((detail) => (
                  <div key={detail.label} className="card-glass" style={{ padding: '20px 24px', borderRadius: 'var(--radius-md)', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '18px', color: 'var(--gold)', flexShrink: 0, marginTop: '2px' }}>{detail.icon}</span>
                    <div>
                      <div style={{ fontSize: 'var(--text-caption)', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-dimmer)', fontFamily: 'var(--font-body)', marginBottom: '4px' }}>
                        {detail.label}
                      </div>
                      {detail.href ? (
                        <a href={detail.href} target={detail.href.startsWith('http') ? '_blank' : undefined}
                          rel="noopener noreferrer"
                          style={{ fontSize: 'var(--text-small)', color: 'var(--ivory)', lineHeight: 1.5, transition: 'color var(--t-fast)' }}
                          onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                          onMouseLeave={e => (e.currentTarget.style.color = 'var(--ivory)')}>
                          {detail.value}
                        </a>
                      ) : (
                        <span style={{ fontSize: 'var(--text-small)', color: 'var(--ivory)', lineHeight: 1.5 }}>{detail.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)', position: 'relative', height: '240px', background: 'var(--charcoal-2)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0076!2d77.6408!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae178c8e3b3c63%3A0x0!2sIndiranagar%2C+Bengaluru%2C+Karnataka!5e0!3m2!1sen!2sin!4v1"
                width="100%" height="100%"
                style={{ border: 'none', filter: 'grayscale(1) invert(0.85) sepia(0.3) hue-rotate(180deg) brightness(0.7)', display: 'block' }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Shaadi Mahal Studio Location"
              />
              {/* Overlay pin */}
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
                <div style={{ background: 'var(--burgundy)', border: '1px solid var(--gold)', borderRadius: 'var(--radius-sm)', padding: '10px 18px', boxShadow: 'var(--shadow-gold)' }}>
                  <div style={{ fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold)', fontFamily: 'var(--font-body)' }}>Shaadi Mahal Studio</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-dim)', marginTop: '2px' }}>Indiranagar, Bangalore</div>
                </div>
              </div>
            </div>

            {/* WhatsApp shortcut */}
            <a
              href={whatsAppUrl(SITE.whatsapp, "Hi! I'd like to enquire about wedding planning at Shaadi Mahal.")}
              target="_blank" rel="noopener noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                marginTop: '20px', padding: '18px 24px',
                background: 'rgba(37,211,102,0.08)', border: '1px solid rgba(37,211,102,0.2)',
                borderRadius: 'var(--radius-md)', textDecoration: 'none',
                transition: 'background var(--t-fast), border-color var(--t-fast)',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(37,211,102,0.14)'; e.currentTarget.style.borderColor = 'rgba(37,211,102,0.4)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(37,211,102,0.08)'; e.currentTarget.style.borderColor = 'rgba(37,211,102,0.2)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#25D366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <div>
                <div style={{ fontSize: 'var(--text-small)', color: '#25D366', fontWeight: 400 }}>Chat on WhatsApp</div>
                <div style={{ fontSize: '11px', color: 'var(--text-dimmer)', marginTop: '2px' }}>Usually replies within 1 hour</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          [style*="grid-template-columns: 1.1fr 0.9fr"] { grid-template-columns: 1fr !important; gap: 56px !important; }
        }
      `}</style>
    </>
  )
}
