import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Wine,
  Droplets,
  Recycle,
  Leaf,
  Check
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import SparklingWaterImage from '../../assets/sparkling-water-can.png'

export default function SparklingWater() {
  return (
    <div id="sparkling-water-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Upcoming Innovation Track • 330ml Sleek Can"
        title="Triumvirate Sparkling Water"
        subtitle="Pure & Refreshing naturally sparkling water crafted to elevate every sip. Delicate micro-effervescence and crisp mountain minerals packaged in an eco-friendly sleek aluminium can."
        breadcrumbs={[
          { label: 'Products', path: '/products' },
          { label: 'Sparkling Water (330ml Can)' }
        ]}
        // badgeText="Upcoming Launch"
        primaryAction={{ label: 'Express Commercial Interest', path: '/contact', variant: 'gold' }}
        secondaryAction={{ label: 'View Full Beverage Range', path: '/products' }}
        // image="https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=900&q=80"
        image={SparklingWaterImage}
        contain={true}
        imageAlt="Triumvirate Sparkling Water 330ml Sleek Can"
      />

      {/* 2. PRODUCT CONCEPT & ATTRIBUTES */}
      <AnimatedSection as="section" className="section" id="sparkling-concept" direction="up" duration={0.65}>
        <div className="container">
          <div className="disclaimer-box" style={{ marginBottom: '32px' }}>
            <strong>Upcoming Launch Notice:</strong> Triumvirate Sparkling Water in 330ml sleek recyclable aluminium cans is currently undergoing final formulation validation and automated canning trial runs. Early territory dealership reservations and private label co-packing inquiries are open.
          </div>

          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow" style={{ color: '#15803D' }}>Pure • Refreshing • Revitalizing</span>
              <h2>Elevate Every Sip with Fine Micro-Bubbles</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                A sophisticated dining and lifestyle beverage crafted for fine restaurants, luxury lounges, and conscious everyday consumers.
              </p>
              <p style={{ marginTop: '14px' }}>
                Unlike harsh, heavily carbonated synthetic sodas, Triumvirate Sparkling Water offers a gentle, velvety effervescence. Crafted with pristine mineral water and natural micro-carbonation, it cleanses the palate between culinary courses, enhances cocktail mixes, and provides a crisp, zero-sugar non-alcoholic refresher.
              </p>
              <p style={{ marginTop: '14px' }}>
                Packaged in an infinitely recyclable 330ml sleek emerald-green aluminium can that keeps the water ultra-chilled and environmentally sustainable.
              </p>

              <div style={{ marginTop: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ background: '#DCFCE7', color: '#166534', padding: '8px 16px', borderRadius: '20px', fontWeight: 700, fontSize: '0.88rem' }}>
                  0 Sugar • 0 Calories
                </div>
                <div style={{ background: '#F1F5F9', color: '#334155', padding: '8px 16px', borderRadius: '20px', fontWeight: 700, fontSize: '0.88rem' }}>
                  100% Recyclable Aluminium Can
                </div>
                <div style={{ background: '#FEF3C7', color: '#92400E', padding: '8px 16px', borderRadius: '20px', fontWeight: 700, fontSize: '0.88rem' }}>
                  Micro-Effervescent Bubble Profile
                </div>
              </div>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: '#15803D' }}>Can Specifications & Profile</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#15803D" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Net Volume:</strong> 330 ml Sleek Aluminium Can</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#15803D" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Carbonation Style:</strong> Delicate micro-bubbles for smooth palate feel</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#15803D" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Sugar & Preservatives:</strong> 0g Sugar, 0g Calories, No Artificial Flavours</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#15803D" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Target Channels:</strong> High-end restaurants, cafes, luxury resorts, boutique clubs, lifestyle supermarkets</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#15803D" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Packaging Format:</strong> 24-Can Master Shrink Trays</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. TECHNICAL SPECIFICATIONS TABLE */}
      <AnimatedSection as="section" className="section section-alt" id="specifications" direction="up" duration={0.65}>
        <div className="container container-narrow">
          <SectionHeading
            eyebrow="Technical Data"
            title="Product Specifications & Canning Parameters"
            center={true}
          />

          <table className="spec-table" style={{ marginTop: '24px' }}>
            <tbody>
              <tr>
                <th>Product Name</th>
                <td>Triumvirate Sparkling Water</td>
              </tr>
              <tr>
                <th>Format & Volume</th>
                <td>330ml Sleek Aluminium Can</td>
              </tr>
              <tr>
                <th>Effervescence Volume</th>
                <td>2.8 – 3.2 GV (Gentle Micro-Carbonation)</td>
              </tr>
              <tr>
                <th>Mineral Base</th>
                <td>Pure Mountain Natural Mineral Water enriched with Magnesium & Potassium</td>
              </tr>
              <tr>
                <th>Caloric Content</th>
                <td>0 kcal / 100ml</td>
              </tr>
              <tr>
                <th>Shelf Life</th>
                <td>12 Months from Manufacturing Date</td>
              </tr>
              <tr>
                <th>Secondary Packaging</th>
                <td>Corrugated Tray with Thermo-Shrink Film (24 Cans / Pack)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection
        title="Be Among the First to Distribute Triumvirate Sparkling Water"
        subtitle="Contact our Thrissur office to pre-book territory dealership quotas and commercial hospitality accounts."
        primaryBtnText="Register Early Dealership Interest"
        primaryBtnLink="/contact"
        secondaryBtnText="Explore Active Products"
        secondaryBtnLink="/products"
      />
    </div>
  );
}
