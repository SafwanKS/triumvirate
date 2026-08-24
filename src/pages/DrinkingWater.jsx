import React from 'react';
import { Link } from 'react-router-dom';
import {
  Droplet,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  PackageCheck,
  Factory
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import WaterPackage from '../../assets/packaged-water.jpeg'

export default function DrinkingWater() {
  const drinkingWaterFaqs = [
    {
      q: "What purification technologies are utilized in Packaged Drinking Water?",
      a: "Water undergoes multi-barrier processing including coarse filtration, sand and activated carbon filtration, high-pressure Reverse Osmosis (RO), sub-micron cartridge filtration, UV disinfection, and controlled ozonation to meet IS 14543 standards."
    },
    {
      q: "What packaging formats are supported for private label water brands?",
      a: "We support 250ml mini event bottles, 300ml dining bottles, 500ml high-velocity retail bottles, 1000ml (1L) standard bottles, and 2000ml (2L) family packs."
    },
    {
      q: "Can I customize the bottle shape and label artwork for my brand?",
      a: "Yes. Our turnkey brand launch program allows you to choose from proven ergonomic bottle moulds and develop completely customized label artworks (BOPP or Shrink sleeves) with your proprietary brand logo and typography."
    }
  ];

  return (
    <div id="drinking-water-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Core Commercial Range"
        title="Packaged Drinking Water"
        subtitle="Multi-stage purified hydration engineered for pristine taste, microbiological safety, and exceptional retail shelf presence."
        breadcrumbs={[
          { label: 'Products', path: '/products' },
          { label: 'Packaged Drinking Water' }
        ]}
        // badgeText="Active Commercial Portfolio"
        primaryAction={{ label: 'Launch Your Water Brand', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Dealership Enquiry', path: '/dealership' }}
        image={WaterPackage}
        imageAlt="Packaged Drinking Water Bottle Collection"
      />

      {/* 2. PRODUCT STORY & TECHNICAL PURITY */}
      <AnimatedSection as="section" className="section" id="product-story" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Purity & Engineering</span>
              <h2>Pristine Taste. Rigorous Multi-Stage Purification.</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                Clean, safe, and balanced hydration is the cornerstone of every thriving beverage business.
              </p>
              <p style={{ marginTop: '14px' }}>
                Our packaged drinking water vertical represents the foundational volume driver for FMCG retail, dining establishments, transit hubs, and private label enterprises. Through an advanced multi-stage treatment sequence, source water is systematically purified to eliminate impurities, organic matter, and microbiological contaminants while maintaining a crisp, refreshing palate profile.
              </p>
              <p style={{ marginTop: '14px' }}>
                Bottled under hygienic positive-pressure cleanroom environments into virgin food-grade PET containers, each batch is sealed with tamper-evident caps and tested against statutory physical, chemical, and microbiological thresholds.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--c-forest)' }}>Key Highlights</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Multi-Stage Filtration:</strong> Sand, activated carbon, and micron polishing.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Microbiological Integrity:</strong> Controlled dual UV and ozonation treatment.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>High-Clarity PET Containers:</strong> Virgin food-grade resins with 28mm/30mm tamper seals.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Private Brand Customization:</strong> Fully brandable label surfaces and corrugated shipper boxes.</span>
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
            title="Product Specifications & Available Formats"
            center={true}
          />

          <table className="spec-table" style={{ marginTop: '24px' }}>
            <tbody>
              <tr>
                <th>Available SKU Sizes</th>
                <td>250ml, 300ml, 500ml, 1000ml (1L), 2000ml (2L)</td>
              </tr>
              <tr>
                <th>Packaging Material</th>
                <td>100% Recyclable Virgin Food-Grade PET Bottles</td>
              </tr>
              <tr>
                <th>Closure / Cap Type</th>
                <td>Tamper-Evident High-Grip Plastic Screw Caps (28mm PCO / 30mm)</td>
              </tr>
              <tr>
                <th>Labeling Technology</th>
                <td>High-Speed BOPP Wrap-Around or Full-Body Shrink Sleeves</td>
              </tr>
              <tr>
                <th>Secondary Packaging</th>
                <td>Heavy-Duty Corrugated Cartons or Shrink-Wrapped Bundles (12 / 24 units)</td>
              </tr>
              <tr>
                <th>Compliance Standards</th>
                <td>IS 14543 Packaged Drinking Water Parameters & FSSAI Standards</td>
              </tr>
            </tbody>
          </table>
        </div>
      </AnimatedSection>

      {/* 4. PRODUCT FAQ */}
      <AnimatedSection as="section" className="section" id="product-faq" direction="up" duration={0.65}>
        <div className="container container-narrow">
          <SectionHeading
            eyebrow="Questions"
            title="Packaged Drinking Water FAQ"
            center={true}
          />
          <FAQAccordion items={drinkingWaterFaqs} />
        </div>
      </AnimatedSection>

      {/* 5. FINAL CTA */}
      <CTASection
        title="Ready to Bottle Your Packaged Drinking Water Brand?"
        subtitle="Let's coordinate packaging moulds, pilot test runs, and territory distribution for your venture."
        primaryBtnText="Start Your Brand Application"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Dealership Inquiries"
        secondaryBtnLink="/dealership"
      />
    </div>
  );
}
