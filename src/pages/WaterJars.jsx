import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Droplets, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Truck,
  RotateCcw,
  Building2
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

export default function WaterJars() {
  return (
    <div id="water-jars-page">
      {/* 1. HERO */}
      <Hero 
        eyebrow="Bulk Institutional & Home Hydration"
        title="20 Litre Bulk Water Jars"
        subtitle="Heavy-duty sanitized food-grade water jars engineered for predictable, recurring route delivery to offices, hospitals, factories, and residential communities."
        breadcrumbs={[
          { label: 'Products', path: '/products' },
          { label: '20L Water Jars' }
        ]}
        badgeText="Active Commercial Portfolio"
        primaryAction={{ label: 'Launch 20L Jar Route Business', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Dealership Enquiry', path: '/dealership' }}
        image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
        imageAlt="20L Bulk Water Jars Delivery and Dispenser"
      />

      {/* 2. THE 20L BUSINESS MODEL */}
      <AnimatedSection as="section" className="section" id="jar-business-model" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Recurring Revenue Engine</span>
              <h2>Daily Route Deliveries. High Customer Retention.</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                The 20-litre water jar segment represents one of the most reliable and cash-positive business models in the FMCG sector.
              </p>
              <p style={{ marginTop: '14px' }}>
                Unlike single-use small bottles that depend on walk-in impulse footfall, 20-litre jars operate on a closed-loop subscription model: customers pay a one-time container deposit and exchange empty jars for sanitized refills on a scheduled 2 to 3-day delivery cycle.
              </p>
              <p style={{ marginTop: '14px' }}>
                Triumvirate coordinates the supply of premium BPA-safe food-grade Polycarbonate (PC) and heavy-duty PET jars, along with automated multi-stage inner/outer sanitization wash protocols and tamper-evident single-use tear caps.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--c-forest)' }}>20L Model Advantages</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Predictable Monthly Cash Flow:</strong> Steady institutional recurring orders.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>High Customer Lifetime Value:</strong> Low churn rate once route delivery is established.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Automated Jar Washing:</strong> Multi-station inner rinse, chemical sanitize, and UV seal.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Sustainable Circular Model:</strong> Jars are reused for dozens of commercial cycles.</span>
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
            title="20L Jar Specifications"
            center={true}
          />

          <table className="spec-table" style={{ marginTop: '24px' }}>
            <tbody>
              <tr>
                <th>Container Volume</th>
                <td>20 Litres Nominal Capacity</td>
              </tr>
              <tr>
                <th>Raw Material</th>
                <td>Food-Grade Virgin Polycarbonate (PC) / High-Density Heavy PET</td>
              </tr>
              <tr>
                <th>Cap / Hygiene Seal</th>
                <td>Single-Use Non-Spill Tear Cap with Secondary Dust Barrier</td>
              </tr>
              <tr>
                <th>Sanitization Process</th>
                <td>High-Pressure Alkaline Wash + Acid Sanitization + Pure RO Final Rinse</td>
              </tr>
              <tr>
                <th>Primary Use Cases</th>
                <td>Offices, IT Parks, Residential Apartments, Clinics, Educational Campuses</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection 
        title="Start Your 20L Bulk Water Jar Distribution Venture"
        subtitle="Establish localized route delivery in your city with premium sanitized jars and turnkey bottling coordination."
        primaryBtnText="Start Your Brand Application"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Dealership Enquiry"
        secondaryBtnLink="/dealership"
      />
    </div>
  );
}
