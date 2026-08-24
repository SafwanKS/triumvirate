import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Palette, 
  Sparkles, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Eye, 
  Compass, 
  Type, 
  FileText,
  Boxes
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

export default function BrandDevelopment() {
  return (
    <div id="brand-development-page">
      {/* 1. HERO */}
      <Hero 
        eyebrow="Creative & Brand Architecture"
        title="Distinguished Brand Strategy, Identity, and Packaging Design."
        subtitle="In fast-moving retail aisles, brand identity is your ultimate competitive moat. We create memorable, legally defensible brand names, iconic logomarks, and premium packaging graphics that command instant consumer trust."
        breadcrumbs={[
          { label: 'Solutions', path: '/solutions' },
          { label: 'Brand Development' }
        ]}
        primaryAction={{ label: 'Start Brand Discovery', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'View Product Showcase', path: '/products' }}
        image="https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80"
        imageAlt="Brand Identity and Beverage Packaging"
      />

      {/* 2. WHY BEVERAGE BRANDING MATTERS */}
      <AnimatedSection as="section" className="section" id="beverage-branding" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Visual Psychology</span>
              <h2>Why Beverage Branding Dictates Shelf Velocity</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                In a retail refrigerator or dining table, a bottle has less than 2.5 seconds to communicate purity, crispness, and prestige.
              </p>
              <p style={{ marginTop: '14px' }}>
                Water is chemically transparent—which means consumers evaluate its quality, source credibility, and refreshing taste primarily through visual and tactile packaging cues: the optical clarity of the bottle, the crispness of the logomark, the precision of typography, and the tactile feel of the label substrate.
              </p>
              <p style={{ marginTop: '14px' }}>
                At Triumvirate, our branding team doesn't design generic templates. We construct cohesive brand worlds with rigorous typographic discipline, balanced color theory (mountain greens, gold accents, crisp off-whites), and industrial print calibration.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg-dark)', color: '#FFFFFF', border: '1px solid var(--c-border-dark)' }}>
              <span className="eyebrow gold">The Brand Deliverable Suite</span>
              <h3 style={{ color: '#FFFFFF', marginBottom: '16px' }}>Complete Brand Package</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem', color: 'var(--c-text-inverse-muted)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" />
                  <span style={{ color: '#FFFFFF' }}>Bespoke Brand Name & Trademark Audit</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" />
                  <span style={{ color: '#FFFFFF' }}>Master Logomark, Monogram & Vector Assets</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" />
                  <span style={{ color: '#FFFFFF' }}>Color System & Typographic Hierarchy</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" />
                  <span style={{ color: '#FFFFFF' }}>Production-Calibrated Label Artworks (BOPP / Shrink)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" />
                  <span style={{ color: '#FFFFFF' }}>Comprehensive 40+ Page Brand Guidelines Manual</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. THE BRANDING PILLARS */}
      <AnimatedSection as="section" className="section section-alt" id="branding-pillars" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading 
            eyebrow="Creative Capabilities"
            title="Our Brand Development Capabilities"
            description="A methodical process engineered to craft enduring beverage brands."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <div className="card-num">01</div>
              <h3>Naming & Legal Audit</h3>
              <p style={{ marginTop: '12px' }}>
                We generate brand names that evoke purity, vitality, and geographical origin, while verifying phonetic ease across local languages and screening Class 32 trademark clearance.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">02</div>
              <h3>Visual Identity & Emblems</h3>
              <p style={{ marginTop: '12px' }}>
                Crafting distinct corporate and product emblems, custom letterforms, and lockups optimized for tiny bottle cap seals, massive transport cartons, and digital assets.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">03</div>
              <h3>Color & Substrate Chemistry</h3>
              <p style={{ marginTop: '12px' }}>
                Pairing sophisticated forest greens, rich mineral golds, and pristine white negative space with matte, metallic, or tactile varnish label substrates.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">04</div>
              <h3>Label Mechanical Artworks</h3>
              <p style={{ marginTop: '12px' }}>
                Engineering print-ready vector files adhering to precise die-lines, label overlap margins, glue tolerances, and high-speed labeling machine specifications.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">05</div>
              <h3>Regulatory Layout Formatting</h3>
              <p style={{ marginTop: '12px' }}>
                Ensuring mandatory FSSAI food safety logos, BIS certification marks, batch matrices, ingredient tables, and customer care panels are legally compliant yet aesthetically refined.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">06</div>
              <h3>Sales & Pitch Collateral</h3>
              <p style={{ marginTop: '12px' }}>
                Designing stunning dealer sales decks, retailer showcase brochures, point-of-sale display boards, and promotional launch banners.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection 
        title="Ready to Build Your Brand's Visual Identity?"
        subtitle="Let's create a signature beverage brand that commands retail attention and wins customer loyalty."
        primaryBtnText="Start Your Brand Application"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Discuss Brand Identity"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
