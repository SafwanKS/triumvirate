import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Target,
  Eye,
  Award,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Droplet,
  Compass,
  TrendingUp,
  Building2,
  Users2
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';
import { COMPANY_INFO } from '../data/companyData';

import PackingWater from '../../assets/water-bottle-packaging.jpg'
import Building from '../../assets/brand-building.jfif'

export default function About() {
  return (
    <div id="about-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Corporate Profile & Vision"
        title="Building Resilient Businesses Around Enduring Consumer Brands."
        subtitle="TRIUMVIRATE MARKETING LLP is a specialized business incubation and brand-development enterprise established to empower entrepreneurs to launch, bottle, and scale market-leading packaged water brands."
        breadcrumbs={[{ label: 'About Us' }]}
        // badgeText={`LLPIN: ${COMPANY_INFO.llpin}`}
        primaryAction={{ label: 'Start Your Brand', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Explore Solutions', path: '/solutions' }}
        image={Building}
        imageAlt="Natural Spring Water and Corporate Vision"
      />

      {/* 2. WHO WE ARE & WHY WE EXIST */}
      <AnimatedSection as="section" className="section" id="who-we-are" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Corporate Identity</span>
              <h2>Who We Are</h2>
              <p className="lead" style={{ color: 'var(--c-forest)', fontWeight: 600, marginTop: '12px' }}>
                We are business architects, beverage packaging specialists, and route-to-market strategists based in Thrissur, Kerala.
              </p>
              <p style={{ marginTop: '14px' }}>
                The packaged drinking water industry in India is experiencing unprecedented growth driven by rising health consciousness, urban mobility, and expanding commercial hospitality. Yet for years, independent entrepreneurs faced steep barriers to entry: massive capital requirements for standalone manufacturing plants, complex compliance rules, and fragmented supplier chains.
              </p>
              <p style={{ marginTop: '14px' }}>
                <strong>TRIUMVIRATE MARKETING LLP</strong> was created to bridge this structural divide. By orchestrating certified contract bottling infrastructure, world-class packaging engineering, and systematic distributor networks, we allow ambitious entrepreneurs to enter the FMCG beverage sector swiftly and securely.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <span className="eyebrow gold">Registered Entity</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '14px' }}>Corporate Registry</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem' }}>
                <div>
                  <strong style={{ color: 'var(--c-forest)', display: 'block' }}>Entity Name:</strong>
                  <span>{COMPANY_INFO.name}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--c-forest)', display: 'block' }}>LLPIN:</strong>
                  <span>{COMPANY_INFO.llpin}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--c-forest)', display: 'block' }}>Registered Address:</strong>
                  <span>{COMPANY_INFO.address.fullAddress}</span>
                </div>
                <div>
                  <strong style={{ color: 'var(--c-forest)', display: 'block' }}>Core Operations:</strong>
                  <span>Turnkey Water Brand Launch, Beverage Packaging, Bottling Coordination, Dealership Networks.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. BUSINESS PHILOSOPHY & VALUES */}
      <AnimatedSection as="section" className="section section-alt" id="philosophy-values" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Guiding Principles"
            title="Our Business Philosophy"
            description="Our organizational culture and commercial partnerships are anchored on three fundamental pillars."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <div className="card-num">01</div>
              <h3>Purity & Technical Precision</h3>
              <p style={{ marginTop: '12px' }}>
                Water is not merely a commercial commodity; it is a vital daily necessity. We demand uncompromising adherence to multi-stage purification protocols, statutory standards, and clean, food-grade packaging.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">02</div>
              <h3>Entrepreneur-First Enablement</h3>
              <p style={{ marginTop: '12px' }}>
                We believe ambitious regional business owners deserve the same institutional tools, packaging elegance, and distribution strategies previously monopolized by multinational conglomerates.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">03</div>
              <h3>Long-Term Brand Equity</h3>
              <p style={{ marginTop: '12px' }}>
                We do not build short-lived commodity labels. We construct durable consumer brands engineered for strong shelf appeal, customer loyalty, recurring commercial margins, and multi-district growth.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. WHAT MAKES OUR MODEL DIFFERENT? */}
      <AnimatedSection as="section" className="section section-dark" id="model-comparison" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Strategic Distinction"
            title="What Makes the Triumvirate Model Different?"
            description="How our integrated business-launch framework contrasts with fragmented traditional approaches."
            goldEyebrow={true}
          />

          <div className="grid-2" style={{ marginTop: '36px' }}>
            {/* Traditional Fragmented Model */}
            <div className="editorial-card editorial-card-dark" style={{ borderLeft: '4px solid #EF4444' }}>
              <h3 style={{ color: '#FCA5A5', fontSize: '1.25rem', marginBottom: '14px' }}>The Fragmented Traditional Approach</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem', color: 'var(--c-text-inverse-muted)' }}>
                <li>❌ Entrepreneur must negotiate independently with 6-8 different vendors (printers, bottle moulders, preform makers, factory owners).</li>
                <li>❌ High risk of packaging mismatches (caps failing on neck finishes, labels wrinkling on high-speed lines).</li>
                <li>❌ Months lost in trial and error attempting to understand FSSAI labeling disclaimers and BIS test parameters.</li>
                <li>❌ Generic, uninspiring label designs that disappear against established retail competitors.</li>
                <li>❌ No structured route-to-market advisory, leaving the brand stranded with unsold inventory.</li>
              </ul>
            </div>

            {/* Triumvirate Incubation Model */}
            <div className="editorial-card editorial-card-dark" style={{ borderLeft: '4px solid var(--c-gold)' }}>
              <h3 style={{ color: 'var(--c-gold)', fontSize: '1.25rem', marginBottom: '14px' }}>The Triumvirate Turnkey Partnership</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.92rem', color: '#FFFFFF' }}>
                <li>✅ Single cohesive point of coordination managing all creative, packaging, industrial, and sales tracks.</li>
                <li>✅ Pre-tested bottle geometries and mechanical label artworks engineered specifically for high-speed automated lines.</li>
                <li>✅ Rigorous compliance checks ensuring mandatory statutory declarations are precisely formatted.</li>
                <li>✅ Sophisticated FMCG brand identity and 3D product visualizations that establish instant consumer trust.</li>
                <li>✅ Ground-level dealership frameworks, retailer margin models, and launch sales collateral to drive market pull.</li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 5. OUR ROLE IN THE WATER ECOSYSTEM */}
      <AnimatedSection as="section" className="section" id="ecosystem-role" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-right">
            <div className="hero-visual-frame">
              <img
                src={PackingWater}
                alt="Water Processing and Bottle Production"
                className="hero-visual-img"
                style={{ height: '400px' }}
              />
            </div>

            <div>
              <span className="eyebrow">Industry Position</span>
              <h2>Our Role in the Packaged Beverage Ecosystem</h2>
              <p style={{ marginTop: '16px' }}>
                Triumvirate operates both as an independent beverage producer with proprietary product lines (Packaged Drinking Water, Added Mineral Water, Club Soda, and 20L jars) and as an open incubation platform for entrepreneurs looking to build their own local water enterprises.
              </p>
              <p style={{ marginTop: '14px' }}>
                This dual capability gives us unique operational depth: when we guide an entrepreneur on bottle sourcing, label substrates, or dealer schemes, we are drawing directly from active, real-world commercial experience in the Kerala and South Indian beverage landscape.
              </p>

              <div style={{ marginTop: '28px' }}>
                <Link to="/business-opportunity" className="btn btn-primary">
                  <span>Explore the Water Business Opportunity</span>
                  <ArrowRight size={16} className="btn-icon" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 6. SUSTAINABILITY & RESPONSIBLE GROWTH */}
      <AnimatedSection as="section" className="section section-alt" id="sustainability" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Environmental Responsibility"
            title="Sustainable Packaging & Resource Stewardship"
            description="How Triumvirate balances commercial beverage distribution with environmental mindfulness."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Material Light-Weighting</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Optimizing preform grammages to minimize total virgin plastic utilization while maintaining structural rigidity during transportation.
              </p>
            </div>

            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Closed-Loop 20L Reusable Jars</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Promoting the circular reuse of heavy-duty 20-litre water jars through sanitized multi-cycle refill distribution.
              </p>
            </div>

            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Local Sourcing Radius</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Coordinating localized bottling hubs to shorten freight transit distances, reducing vehicular carbon emissions across distribution routes.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 7. FINAL CTA */}
      <CTASection
        title="Collaborate With Triumvirate Marketing LLP"
        subtitle="Whether you are an aspiring brand owner, an FMCG distributor, or an institutional buyer, our team is ready to assist."
        primaryBtnText="Start Your Brand"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Contact Us"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
