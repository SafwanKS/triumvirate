import React from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  MapPin,
  DollarSign,
  Building2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Boxes
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import Distribution from '../../assets/water-distribution.jpg'


export default function Distributor() {
  return (
    <div id="distributor-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Wholesale & Hub Logistics"
        title="Regional Distributor & Super-Stockist Program."
        subtitle="Scale your wholesale distribution enterprise with full truckload (FTL) beverage supplies, tiered volume incentives, and dedicated supply-chain coordination."
        breadcrumbs={[
          { label: 'Distributor Program' }
        ]}
        primaryAction={{ label: 'Apply For Distributor Rights', path: '#distributor-form', variant: 'gold' }}
        secondaryAction={{ label: 'Explore Products', path: '/products' }}
        // image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
        image={Distribution}
        imageAlt="Regional Beverage Distributor Logistics"
      />

      {/* 2. DISTRIBUTOR RESPONSIBILITIES */}
      <AnimatedSection as="section" className="section" id="distributor-role" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Operational Scope"
            title="The Regional Distributor Advantage"
            description="Super-stockists and multi-district distributors serve as our primary logistical backbone."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Direct Factory Dispatches</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Full-truckload (FTL) direct factory dispatches at base manufacturing transfer rates, maximizing your wholesale trading margins.
              </p>
            </div>

            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Multi-Town Supply Rights</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Manage distribution across multiple sub-dealers, large modern trade retail chains, and institutional catering networks.
              </p>
            </div>

            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Priority Inventory Allocation</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Guaranteed production queue reservation during high-demand summer months and festival periods.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. APPLICATION SECTION */}
      <AnimatedSection as="section" className="section section-alt" id="distributor-form" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Onboarding Criteria</span>
              <h2>Distributor Qualifications</h2>
              <p style={{ marginTop: '14px' }}>
                We seek established FMCG distribution firms with proven route distribution capabilities in their regions.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Central warehouse facility with minimum 1,500 – 3,000 sq.ft covered space.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Logistics fleet capable of receiving FTL dispatches and servicing sub-dealers.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Established network of secondary retail touchpoints in your district.</span>
                </div>
              </div>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--c-forest)' }}>Distributor Application</h3>
              <ContactForm defaultSubject="Regional Distributor Application" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection
        title="Discuss Multi-District Distribution Rights"
        subtitle="Connect directly with our commercial director to review volume tiers and freight routing."
        primaryBtnText="Contact Corporate Office"
        primaryBtnLink="/contact"
        secondaryBtnText="Explore Products"
        secondaryBtnLink="/products"
      />
    </div>
  );
}
