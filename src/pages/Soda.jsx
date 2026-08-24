import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Zap,
  Store
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import SodaWaterImage from '../../assets/soda-bottle.png'


export default function Soda() {
  return (
    <div id="soda-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Carbonated Refreshment"
        title="Carbonated Club Soda"
        subtitle="Extra-crisp, high-fizz carbonated club soda formulated for superior effervescence retention—ideal for premium mixers and intense thirst relief."
        breadcrumbs={[
          { label: 'Products', path: '/products' },
          { label: 'Carbonated Soda' }
        ]}
        // badgeText="Active Commercial Portfolio"
        primaryAction={{ label: 'Launch Soda Brand Line', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Dealership Enquiry', path: '/dealership' }}
        image={SodaWaterImage}
        contain={true}
        imageAlt="Carbonated Club Soda Bottle with High Effervescence"
      />

      {/* 2. PRODUCT CONCEPT */}
      <AnimatedSection as="section" className="section" id="soda-concept" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">High Gas Volume Retention</span>
              <h2>Intense Effervescence. Long-Lasting Sparkle.</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                A high-frequency FMCG beverage with strong daily velocity in restaurants, lounges, bakeries, and social events.
              </p>
              <p style={{ marginTop: '14px' }}>
                The key to exceptional club soda lies in the precise balance of chilled carbonation pressure and purified de-aerated water. Triumvirate’s carbonated club soda is bottled under pressurized counter-pressure filling lines, ensuring maximum gas retention (up to 4.2+ gas volume) so the beverage maintains vibrant, lively bubbles long after being opened and poured.
              </p>
              <p style={{ marginTop: '14px' }}>
                Packaged in pressure-resistant PET bottles and returnable glass bottles with airtight pressure closures, club soda serves as an exceptional high-margin companion product to standard packaged drinking water.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--c-forest)' }}>Soda Category Highlights</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>High Carbonation Volume:</strong> Delivers sharp, crisp palate fizz.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Zero Sugar / Zero Calorie:</strong> Pure effervescent refreshment.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>HoReCa Demand Driver:</strong> High consumption across restaurants, bars, and caterers.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Future Flavored Extension Ready:</strong> Platform compatible for future ginger, lemon, and tonic extensions.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. SPECIFICATIONS */}
      <AnimatedSection as="section" className="section section-alt" id="specifications" direction="up" duration={0.65}>
        <div className="container container-narrow">
          <SectionHeading
            eyebrow="Technical Data"
            title="Carbonated Soda Specifications"
            center={true}
          />

          <table className="spec-table" style={{ marginTop: '24px' }}>
            <tbody>
              <tr>
                <th>Available Formats</th>
                <td>300ml Returnable Glass, 600ml Heavy-Wall PET, 750ml PET</td>
              </tr>
              <tr>
                <th>Carbonation Level</th>
                <td>High Gas Volume (3.8 – 4.2 Volumes CO2)</td>
              </tr>
              <tr>
                <th>Cap / Closure</th>
                <td>Pressure-Resistant Gas-Tight Screw Cap / Crown Cork</td>
              </tr>
              <tr>
                <th>Target Channels</th>
                <td>Restaurants, Lounges, Bakeries, Banquet Venues, General Retail</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection
        title="Add Carbonated Soda to Your Product Portfolio"
        subtitle="Leverage existing retail routes to sell high-margin club soda alongside packaged drinking water."
        primaryBtnText="Start Your Brand Application"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Dealership Enquiry"
        secondaryBtnLink="/dealership"
      />
    </div>
  );
}
