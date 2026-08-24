import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Factory,
  ShieldCheck,
  Truck,
  DollarSign,
  TrendingUp,
  Users2,
  Compass,
  PackageCheck
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ProcessTimeline from '../components/ProcessTimeline';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';
import { LAUNCH_JOURNEY_STEPS, COMPANY_INFO } from '../data/companyData';

export default function BrandLaunch() {
  return (
    <div id="brand-launch-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Turnkey Brand Launch Program"
        title="Start Your Own Packaged Drinking Water Brand."
        subtitle="Turn your business ambition into a market-ready, shelf-dominant packaged drinking water venture without the burden of building and managing a multi-crore factory from day one."
        breadcrumbs={[
          { label: 'Solutions', path: '/solutions' },
          { label: 'Brand Launch' }
        ]}
        primaryAction={{ label: 'Apply For Brand Launch', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Talk To An Incubation Specialist', path: '/contact' }}
        // image="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=900&q=80"
        imageAlt="Packaged Drinking Water Brand Launch"
      />

      {/* 2. THE OPPORTUNITY & WHY PACKAGED WATER */}
      <AnimatedSection as="section" className="section" id="the-opportunity" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Market Fundamentals</span>
              <h2>Why Launch a Packaged Drinking Water Brand Today?</h2>
              <p className="lead" style={{ marginTop: '14px', color: 'var(--c-forest)', fontWeight: 600 }}>
                Clean hydration is not a discretionary lifestyle trend—it is a non-negotiable daily essential with steady year-round consumption velocity.
              </p>
              <p style={{ marginTop: '14px' }}>
                Every single day, thousands of restaurants, cafes, supermarkets, institutions, travel hubs, and households purchase bottled water and soda. While multinational mega-brands maintain nationwide awareness, the actual retail transaction is overwhelmingly won at the local district level through strong retailer margins, fresh inventory availability, and appealing bottle aesthetics.
              </p>
              <p style={{ marginTop: '14px' }}>
                By launching a focused regional brand, entrepreneurs can capture resilient territory market share, generate consistent cash flow, and build tangible long-term brand equity in their home districts.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)' }}>
              <span className="eyebrow gold">Commercial Highlights</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Key Category Dynamics</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={18} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.94rem' }}>Zero Seasonal Expiration:</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--c-text-muted)' }}>High shelf-life stability with steady daily consumer replenishment.</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={18} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.94rem' }}>Diverse SKU Revenue Streams:</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--c-text-muted)' }}>From fast-moving 500ml/1L bottles to high-fizz club soda and recurring 20L bulk jars.</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <CheckCircle2 size={18} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.94rem' }}>Local Distribution Defensibility:</strong>
                    <span style={{ fontSize: '0.84rem', color: 'var(--c-text-muted)' }}>Territory density and direct dealer relationships create natural barriers to distant competitors.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. WHO THIS IS FOR */}
      <AnimatedSection as="section" className="section section-alt" id="who-this-is-for" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Target Audience"
            title="Who Is the Turnkey Brand Launch Program For?"
            description="Our incubation model is engineered specifically for five core profiles of entrepreneurs and commercial operators."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)', marginBottom: '8px' }}>1. First-Time Beverage Entrepreneurs</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Individuals with capital and commercial ambition who want to enter the lucrative beverage sector without wasting years on costly trial and error.
              </p>
            </div>

            <div className="editorial-card">
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)', marginBottom: '8px' }}>2. Existing FMCG Distributors</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Distributors with established delivery vans and retailer routes who want to transition from earning low third-party margins to owning their own proprietary brand.
              </p>
            </div>

            <div className="editorial-card">
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)', marginBottom: '8px' }}>3. Hotel & Restaurant Groups (HoReCa)</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Hospitality enterprises and banquet chains seeking bespoke custom-branded water bottles for in-house dining and executive guest suites.
              </p>
            </div>

            <div className="editorial-card">
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)', marginBottom: '8px' }}>4. Returning NRIs & Business Families</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Non-resident professionals seeking stable, tangible manufacturing-backed FMCG business investments in their home states with professional operational governance.
              </p>
            </div>

            <div className="editorial-card">
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)', marginBottom: '8px' }}>5. Retail & Supermarket Chains</h3>
              <p style={{ fontSize: '0.92rem' }}>
                Modern trade retail brands looking to launch high-margin private label packaged drinking water across their store networks.
              </p>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-forest)', color: '#FFFFFF' }}>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-gold)', marginBottom: '8px' }}>Ready to Discuss Your Profile?</h3>
              <p style={{ fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.85)' }}>
                Speak directly with our senior incubation team to assess market feasibility in your district.
              </p>
              <div style={{ marginTop: '16px' }}>
                <Link to="/start-your-brand" className="btn btn-gold btn-block">
                  <span>Start Your Application</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. DIVISION OF RESPONSIBILITIES: WHAT WE HANDLE VS YOU */}
      <AnimatedSection as="section" className="section" id="responsibilities" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Clear Division of Roles"
            title="What Triumvirate Handles vs. What the Entrepreneur Provides"
            description="A transparent partnership model built on complementary strengths."
          />

          <div className="grid-2" style={{ marginTop: '36px' }}>
            {/* What Triumvirate Handles */}
            <div className="editorial-card" style={{ borderTop: '4px solid var(--c-forest)' }}>
              <span className="eyebrow">Triumvirate Marketing LLP</span>
              <h3 style={{ color: 'var(--c-forest)', marginBottom: '14px' }}>What We Coordinate (End-to-End)</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Brand Creation:</strong> Naming discovery, trademark search audits, logo design, color guidelines.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Packaging Engineering:</strong> Preform grammage selection, bottle mould design, cap colorways, BOPP/shrink labels.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Bottling Coordination:</strong> Certified bottling lines, quality testing setups, batch manufacturing runs.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Compliance Guidance:</strong> FSSAI statutory text, BIS test parameters, barcodes, secondary carton specs.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Launch Sales Strategy:</strong> Dealer margin decks, point-of-sale display boards, introductory trade schemes.</span>
                </li>
              </ul>
            </div>

            {/* What The Entrepreneur Provides */}
            <div className="editorial-card" style={{ borderTop: '4px solid var(--c-gold)' }}>
              <span className="eyebrow gold">The Brand Owner</span>
              <h3 style={{ color: 'var(--c-text-main)', marginBottom: '14px' }}>What You Provide as the Entrepreneur</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.92rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Strategic Vision & Territory:</strong> Identifying your preferred target district, city, or regional towns.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Project Working Capital:</strong> Budget allocation for initial packaging cylinders, raw materials, and initial production batches.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Local Relationship Management:</strong> Engaging with regional shop owners, wholesalers, and institutional buyers.</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-gold)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span><strong>Local Logistics / Warehousing:</strong> Space for receiving palletized inventory and orchestrating localized retail delivery vans.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 5. PROCESS TIMELINE */}
      <AnimatedSection as="section" className="section section-dark" id="launch-timeline" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="The Full 7-Stage Journey"
            title="From Idea to Retail Shelf: The Roadmap"
            description="Our structured 8 to 12-week timeline to commercial market launch."
            goldEyebrow={true}
          />

          <ProcessTimeline steps={LAUNCH_JOURNEY_STEPS} dark={true} />

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/start-your-brand" className="btn btn-gold btn-lg">
              <span>Start Your Application Now</span>
              <ArrowRight size={18} className="btn-icon" />
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* 6. FINAL CTA */}
      <CTASection
        title="Discuss Your Packaged Drinking Water Brand Vision"
        subtitle="Schedule a consultation with our senior project director to evaluate timing, capital readiness, and territory viability."
        primaryBtnText="Start Your Brand Application"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Call +91 98464 42012"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
