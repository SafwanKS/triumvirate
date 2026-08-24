import React from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  Megaphone,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Store,
  Users2,
  Layers,
  DollarSign,
  BarChart2
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

export default function MarketingSales() {
  return (
    <div id="marketing-sales-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Commercial Activation & Go-To-Market"
        title="Go-To-Market Strategy, Retail Positioning, and Sales Acceleration."
        subtitle="Great packaging only succeeds when paired with structured retailer incentives, compelling sales pitch materials, and aggressive localized market penetration."
        breadcrumbs={[
          { label: 'Solutions', path: '/solutions' },
          { label: 'Marketing & Sales' }
        ]}
        primaryAction={{ label: 'Plan Your Launch Campaign', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Review Distribution Support', path: '/distribution' }}
        // image="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=900&q=80"
        imageAlt="Beverage Retail Marketing and Sales Strategy"
      />

      {/* 2. RETAIL GO-TO-MARKET FUNNEL */}
      <AnimatedSection as="section" className="section" id="retail-funnel" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Commercial Pipeline"
            title="The FMCG Beverage Sales Engine"
            description="How we help independent brands transition from initial product dispatch to sustained secondary retail velocity."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <div className="card-num">01</div>
              <h3>1. Trade Margin Architecture</h3>
              <p style={{ marginTop: '12px' }}>
                Structuring attractive retailer margins (₹2 – ₹4 per bottle on 1L) and cash-and-carry introductory bonuses that motivate shopkeepers to display your brand prominently.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">02</div>
              <h3>2. Dealer Pitch Collateral</h3>
              <p style={{ marginTop: '12px' }}>
                Equipping your sales team with glossy laminated price cards, dealer profit calculators, sample gift packs, and accredited quality certificates to win stockists.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">03</div>
              <h3>3. Point-of-Sale (POSM) Branding</h3>
              <p style={{ marginTop: '12px' }}>
                Providing branded acrylic refrigerator trays, vibrant shop entrance sun-pack boards, standees, and eye-level shelf talkers that catch the eye of walk-in shoppers.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">04</div>
              <h3>4. Institutional B2B Penetration</h3>
              <p style={{ marginTop: '12px' }}>
                Structuring contracted supply agreements with high-volume hotels, caterers, banquet halls, colleges, and IT parks for regular recurring deliveries.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">05</div>
              <h3>5. Local Launch Publicity</h3>
              <p style={{ marginTop: '12px' }}>
                Coordinating digital geo-targeted social campaigns, local outdoor presence, and launch event hydration sponsorships to build rapid district familiarity.
              </p>
            </div>

            <div className="editorial-card">
              <div className="card-num">06</div>
              <h3>6. Secondary Sales Optimization</h3>
              <p style={{ marginTop: '12px' }}>
                Tracking weekly re-order rates across delivery routes, identifying high-performing retailer clusters, and resolving route stock-outs quickly.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. FINAL CTA */}
      <CTASection
        title="Ready to Build Your Go-To-Market Strategy?"
        subtitle="Let's structure the dealer schemes and retail collateral that will drive immediate sales in your market."
        primaryBtnText="Start Your Brand Application"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Discuss Sales Setup"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
