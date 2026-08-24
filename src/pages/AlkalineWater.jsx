import React from 'react';
import { Link } from 'react-router-dom';
import {
  HeartPulse,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Droplets,
  Activity,
  Zap,
  Sparkles,
  Flame
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import AlkalineWaterImage from '../../assets/alkalin-water-can.png'

export default function AlkalineWater() {
  return (
    <div id="alkaline-water-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Upcoming Innovation Track • 330ml Sleek Can"
        title="Triumvirate Alkaline Water (pH 8.5+)"
        subtitle="Ionized alkaline water formulated to balance, hydrate, and rejuvenate. Infused with essential electrolytes for rapid cellular hydration and daily vitality."
        breadcrumbs={[
          { label: 'Products', path: '/products' },
          { label: 'Alkaline Water (pH 8.5+)' }
        ]}
        // badgeText="Upcoming Launch"
        primaryAction={{ label: 'Express Commercial Interest', path: '/contact', variant: 'gold' }}
        secondaryAction={{ label: 'View Full Beverage Range', path: '/products' }}
        image={AlkalineWaterImage}
        contain={true}
        imageAlt="Triumvirate Alkaline Water 330ml Sleek Can"
      />

      {/* 2. PRODUCT STORY & 5 WELLNESS PILLARS */}
      <AnimatedSection as="section" className="section" id="alkaline-story" direction="up" duration={0.65}>
        <div className="container">
          <div className="disclaimer-box" style={{ marginBottom: '32px' }}>
            <strong>Upcoming Launch Notice:</strong> Triumvirate Alkaline Water (pH 8.5+) in 330ml sleek matte cans is currently undergoing pilot ionization batch testing. Territory dealership pre-booking is active.
          </div>

          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow" style={{ color: '#0284C7' }}>Optimal Hydration • pH 8.5+</span>
              <h2>Ionized Water Formulated for Active Everyday Vitality</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                A functional wellness beverage engineered to restore bodily balance and deliver superior cellular hydration.
              </p>
              <p style={{ marginTop: '14px' }}>
                Modern diets, intense physical activity, and urban lifestyles often create acidic physiological stress. Triumvirate Alkaline Water is systematically ionized to maintain a stable alkaline pH range of 8.5+ and enriched with vital bio-available electrolytes (Magnesium Mg²⁺ and Potassium K⁺).
              </p>
              <p style={{ marginTop: '14px' }}>
                The result is a silky smooth, crisp mouthfeel with zero lingering aftertaste, packaged in a sleek 330ml matte white and glacier blue aluminium can that protects ionization from light degradation.
              </p>

              <div style={{ marginTop: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ background: '#E0F2FE', color: '#0369A1', padding: '8px 16px', borderRadius: '20px', fontWeight: 700, fontSize: '0.88rem' }}>
                  pH 8.5+ Ionized Alkaline
                </div>
                <div style={{ background: '#F1F5F9', color: '#334155', padding: '8px 16px', borderRadius: '20px', fontWeight: 700, fontSize: '0.88rem' }}>
                  Enriched with Electrolytes
                </div>
                <div style={{ background: '#DCFCE7', color: '#166534', padding: '8px 16px', borderRadius: '20px', fontWeight: 700, fontSize: '0.88rem' }}>
                  Optimal Cellular Hydration
                </div>
              </div>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: '#0284C7' }}>Key Functional Attributes</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Stable pH 8.5+:</strong> Ionized mineral baseline that resists rapid atmospheric degradation.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Electrolyte Replenishment:</strong> Balanced with vital Potassium, Magnesium, and micro-minerals.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Silky Smooth Finish:</strong> Clean, non-acidic finish that quenches thirst instantly.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Premium Can Packaging:</strong> 330ml sleek aluminium can ensuring 100% recyclability and UV protection.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. THE 5 WELLNESS PILLARS */}
      <AnimatedSection as="section" className="section section-alt" id="wellness-pillars" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Functional Wellness"
            title="The 5 Pillars of Alkaline Balance"
            description="How ionized pH 8.5+ water supports your daily health, recovery, and overall vitality."
            center={true}
          />

          <div className="wellness-strip-grid" style={{ marginTop: '36px' }}>
            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Activity size={24} /></div>
              <div className="wellness-label">Balances Body pH (8.5+)</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)', marginTop: '4px' }}>Helps neutralize dietary acidity and maintain metabolic equilibrium.</div>
            </div>

            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Droplets size={24} /></div>
              <div className="wellness-label">Better Hydration</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)', marginTop: '4px' }}>Micro-clustered water molecules for faster cellular hydration.</div>
            </div>

            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Sparkles size={24} /></div>
              <div className="wellness-label">Essential Minerals</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)', marginTop: '4px' }}>Enriched with bioactive Magnesium and Potassium ions.</div>
            </div>

            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Zap size={24} /></div>
              <div className="wellness-label">Boosts Daily Energy</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)', marginTop: '4px' }}>Supports stamina, focus, and reduced post-workout fatigue.</div>
            </div>

            <div className="wellness-box">
              <div className="wellness-icon-wrap"><HeartPulse size={24} /></div>
              <div className="wellness-label">Supports Wellness</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)', marginTop: '4px' }}>Promotes general well-being for an active, modern lifestyle.</div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <span style={{ color: 'var(--c-forest)', fontFamily: 'var(--font-heading)', letterSpacing: '0.12em', fontSize: '1rem', textTransform: 'uppercase', fontWeight: 800 }}>
              A PURER YOU. EVERYDAY.
            </span>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. TECHNICAL SPECIFICATIONS TABLE */}
      <AnimatedSection as="section" className="section" id="specifications" direction="up" duration={0.65}>
        <div className="container container-narrow">
          <SectionHeading
            eyebrow="Technical Data"
            title="Product Specifications & Ionization Parameters"
            center={true}
          />

          <table className="spec-table" style={{ marginTop: '24px' }}>
            <tbody>
              <tr>
                <th>Product Name</th>
                <td>Triumvirate Alkaline Water</td>
              </tr>
              <tr>
                <th>pH Target Range</th>
                <td>pH 8.5 to 9.0 (Ionized Baseline)</td>
              </tr>
              <tr>
                <th>Format & Volume</th>
                <td>330ml Sleek Aluminium Can</td>
              </tr>
              <tr>
                <th>Electrolyte Infusion</th>
                <td>Magnesium (Mg²⁺), Potassium (K⁺), Calcium (Ca²⁺)</td>
              </tr>
              <tr>
                <th>Total Dissolved Solids</th>
                <td>90 – 140 mg/L</td>
              </tr>
              <tr>
                <th>Shelf Life</th>
                <td>12 Months from Manufacturing Date</td>
              </tr>
              <tr>
                <th>Secondary Packaging</th>
                <td>24-Can Corrugated Master Trays</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* 5. FINAL CTA */}
      <CTASection
        title="Interested in Stocking Triumvirate Alkaline Water?"
        subtitle="Partner with us to introduce premium functional hydration to fitness clubs, organic grocers, and modern retail shelves."
        primaryBtnText="Register Early Dealership Interest"
        primaryBtnLink="/contact"
        secondaryBtnText="Explore Active Products"
        secondaryBtnLink="/products"
      />
    </div>
  );
}
