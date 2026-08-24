import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Droplets,
  Layers
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import MineralWater from '../../assets/bottle-image.png'

export default function AddedMineralWater() {
  return (
    <div id="added-mineral-water-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Enhanced Hydration"
        title="Added Mineral Water"
        subtitle="Precisely enriched with vital essential minerals for a crisp, smooth mouthfeel and balanced everyday revitalization."
        breadcrumbs={[
          { label: 'Products', path: '/products' },
          { label: 'Added Mineral Water' }
        ]}
        // badgeText="Active Commercial Portfolio"
        primaryAction={{ label: 'Launch Added Mineral Line', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Dealership Enquiry', path: '/dealership' }}
        image={MineralWater}
        contain={true}
        imageAlt="Added Mineral Water Bottle"
      />

      {/* 2. PRODUCT STORY */}
      <AnimatedSection as="section" className="section" id="mineral-concept" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Formulation Concept</span>
              <h2>Enriched Mineral Balance For Discriminating Palates</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                A refined hydration tier that commands premium shelf positioning in executive hospitality, fitness studios, and modern retail.
              </p>
              <p style={{ marginTop: '14px' }}>
                Pure water purified through RO often loses its natural mineral character. Our Added Mineral Water formulation introduces calibrated concentrations of food-grade essential minerals—including Magnesium and Potassium salts—delivering an impeccably balanced Total Dissolved Solids (TDS) profile and a crisp, refreshing palate finish.
              </p>
              <p style={{ marginTop: '14px' }}>
                Available in sleek, heavy-wall PET containers and luxury flint glass editions with premium metallic labels, Added Mineral Water represents an exceptional margin-expansion opportunity for beverage brand founders.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--c-forest)' }}>Mineral Profile Highlights</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Magnesium Enrichment:</strong> Imparts a subtle, smooth mineral sweetness.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Potassium Balance:</strong> Supports cellular fluid equilibrium.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Optimized TDS Range:</strong> Balanced mineral salts for maximum taste crispness.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Upscale Presentation:</strong> Sleek minimalist bottle shapes and metallic label highlights.</span>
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
            title="Added Mineral Water Specifications"
            center={true}
          />

          <table className="spec-table" style={{ marginTop: '24px' }}>
            <tbody>
              <tr>
                <th>Available Formats</th>
                <td>500ml Sleek PET, 1000ml (1L) Standard, 750ml Flint Glass</td>
              </tr>
              <tr>
                <th>Mineral Additions</th>
                <td>Food-Grade Magnesium Sulphate, Potassium Bicarbonate</td>
              </tr>
              <tr>
                <th>Label Finish</th>
                <td>Metallic BOPP or Matte Velvet Soft-Touch Shrink Sleeve</td>
              </tr>
              <tr>
                <th>Target Market</th>
                <td>Fine Dining, Executive Hospitality, Boutique Cafes, Fitness Lifestyle</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection
        title="Launch Your Added Mineral Water Line"
        subtitle="Differentiate your brand with custom mineral formulations and luxury packaging aesthetics."
        primaryBtnText="Start Your Brand Application"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Discuss Mineral Specs"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
