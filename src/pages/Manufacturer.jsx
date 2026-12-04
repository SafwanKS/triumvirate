import React from 'react';
import { MapPin } from 'lucide-react';
import Hero from '../components/Hero';

export default function Manufacturer() {
  return (
    <div id="manufacturer-page">
      <Hero
        dark
        eyebrow="Production & Quality Partner"
        title="Engineered for Purity. Bottled at Scale."
        subtitle="Every Triumvirate bottle is purified, mineral-balanced, and hygienically sealed under strict quality-control protocols at our partner facility in Kollam."
        breadcrumbs={[{ label: 'Manufacturer' }]}
        sideContent={(
          <div style={{ padding: '36px', background: 'var(--c-card-dark)', color: '#FFFFFF', border: '1px solid var(--c-border-dark)', borderTop: '3px solid var(--c-gold)', borderRadius: '4px', boxShadow: 'var(--shadow-card)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', width: '190px', height: '190px', right: '-65px', top: '-65px', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '50%' }} />
            <div style={{ position: 'absolute', width: '125px', height: '125px', right: '-32px', top: '-32px', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '50%' }} />
            <span style={{ display: 'block', color: 'var(--c-gold)', textTransform: 'uppercase', letterSpacing: '0.16em', fontSize: '0.72rem', fontWeight: 700 }}>Manufactured by</span>
            <h2 style={{ color: '#FFFFFF', fontSize: 'clamp(1.5rem, 3vw, 2rem)', lineHeight: 1.2, margin: '14px 0 24px', position: 'relative' }}>MODERN WATER TECH</h2>
            <div style={{ width: '42px', height: '2px', background: 'var(--c-gold)', marginBottom: '22px' }} />
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', position: 'relative' }}>
              <MapPin size={20} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
              <address style={{ fontStyle: 'normal', lineHeight: 1.9, color: 'rgba(255,255,255,0.86)' }}>
                SIDCO INDUSTRIAL ESTATE, CIG. C14,<br />
                EDAKULANGARA P.O.,<br />
                KARUNAGAPPALLY, KOLLAM – 690523
              </address>
            </div>
          </div>
        )}
      />
    </div>
  );
}
