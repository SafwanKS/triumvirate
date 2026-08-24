import React from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  MapPin,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Store,
  Building2,
  Hotel,
  Users2,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import WaterDistribution from '../../assets/water-distribution.jpg';

export default function Distribution() {
  return (
    <div id="distribution-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Supply Chain & Territory Logistics"
        title="Distribution Architecture and Route-to-Market Networks."
        subtitle="Structuring resilient dealer territories, primary-to-secondary distribution corridors, and local delivery routes to keep shelves consistently stocked."
        breadcrumbs={[
          { label: 'Distribution' }
        ]}
        primaryAction={{ label: 'Apply For Dealership', path: '/dealership', variant: 'gold' }}
        secondaryAction={{ label: 'Join Distributor Network', path: '/distributor' }}
        // image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
        image={WaterDistribution}
        imageAlt="Distribution Supply Chain and Route Logistics"
      />

      {/* 2. DISTRIBUTION ECOSYSTEM DIAGRAM */}
      <AnimatedSection as="section" className="section" id="distribution-nodes" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Channel Hierarchy"
            title="The 3-Tier Distribution Architecture"
            description="How products flow seamlessly from bottling lines to regional hubs, territory stockists, and retail outlets."
            center={true}
          />

          <div className="distribution-node-grid" style={{ marginTop: '36px' }}>
            <div className="node-card" style={{ borderTop: '4px solid var(--c-forest)' }}>
              <div className="node-header">
                <div className="node-icon-box"><Building2 size={22} /></div>
                <div>
                  <h4 style={{ color: 'var(--c-forest)' }}>Tier 1: Central Bottling & Logistics Hub</h4>
                  <span style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)' }}>Primary Manufacturing Source</span>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--c-text-muted)' }}>
                Certified automated production lines produce bulk palletized inventory in shrink-wrapped bundles, conducting rigorous laboratory quality clearance prior to primary truck dispatch.
              </p>
            </div>

            <div className="node-card" style={{ borderTop: '4px solid var(--c-gold)' }}>
              <div className="node-header">
                <div className="node-icon-box"><Truck size={22} color="var(--c-gold)" /></div>
                <div>
                  <h4 style={{ color: 'var(--c-text-main)' }}>Tier 2: Territory Stockists & Distributors</h4>
                  <span style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)' }}>District Warehousing & Fleet</span>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--c-text-muted)' }}>
                Authorized regional dealers maintain buffer inventory, manage designated geographic territory routes, and deploy daily small commercial vehicles for neighborhood replenishment.
              </p>
            </div>

            <div className="node-card" style={{ borderTop: '4px solid var(--c-primary-light)' }}>
              <div className="node-header">
                <div className="node-icon-box"><Store size={22} /></div>
                <div>
                  <h4 style={{ color: 'var(--c-forest)' }}>Tier 3: Retail & Institutional Touchpoints</h4>
                  <span style={{ fontSize: '0.78rem', color: 'var(--c-text-muted)' }}>Point of Consumer Sale</span>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--c-text-muted)' }}>
                Kirana stores, supermarkets, restaurants, hotels, bakeries, travel stops, and offices that serve end-consumers with high chilled turnover.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. FOUR CORE RETAIL CHANNELS */}
      <AnimatedSection as="section" className="section section-alt" id="retail-channels" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Target Verticals"
            title="Strategic Market Channels"
            description="Diversified channel coverage ensures steady revenue across retail, hospitality, and bulk delivery."
          />

          <div className="grid-4" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <div style={{ color: 'var(--c-forest)', marginBottom: '10px' }}><Store size={28} /></div>
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>General Trade (Kirana)</h4>
              <p style={{ fontSize: '0.86rem' }}>
                Neighborhood grocery shops, bakeries, and tea stalls offering rapid single-bottle grab-and-go sales.
              </p>
            </div>

            <div className="editorial-card">
              <div style={{ color: 'var(--c-forest)', marginBottom: '10px' }}><Hotel size={28} /></div>
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>HoReCa (Dining & Hotels)</h4>
              <p style={{ fontSize: '0.86rem' }}>
                Restaurants, cafes, caterers, and banquet venues requiring steady weekly deliveries of water, soda, and glass editions.
              </p>
            </div>

            <div className="editorial-card">
              <div style={{ color: 'var(--c-forest)', marginBottom: '10px' }}><Building2 size={28} /></div>
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Modern Trade & Supermarkets</h4>
              <p style={{ fontSize: '0.86rem' }}>
                Multi-outlet supermarket chains taking 6-pack shrink bundles and family pack 2L formats.
              </p>
            </div>

            <div className="editorial-card">
              <div style={{ color: 'var(--c-forest)', marginBottom: '10px' }}><Truck size={28} /></div>
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>20L Jar Direct Routes</h4>
              <p style={{ fontSize: '0.86rem' }}>
                Daily recurring doorstep delivery to corporate offices, clinics, apartments, and commercial complexes.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection
        title="Partner in Distribution With Triumvirate"
        subtitle="Explore territory dealership opportunities or integrate your delivery routes into our network."
        primaryBtnText="Apply for Dealership"
        primaryBtnLink="/dealership"
        secondaryBtnText="Join Distributor Program"
        secondaryBtnLink="/distributor"
      />
    </div>
  );
}
