import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Store,
  MapPin,
  DollarSign,
  Truck,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  FileText,
  Building2,
  Users2
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import DealershipImg from '../../assets/dealership.jpg'

export default function Dealership() {
  return (
    <div id="dealership-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Retail Channel Partnership"
        title="Become an Authorized Territory Dealer."
        subtitle="Secure exclusive distribution rights for high-turnover packaged drinking water, club soda, and mineral beverages in your designated territory or town."
        breadcrumbs={[
          { label: 'Dealership' }
        ]}
        primaryAction={{ label: 'Apply For Dealership', path: '#dealer-form', variant: 'gold' }}
        secondaryAction={{ label: 'Review Products', path: '/products' }}
        // image="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
        image={DealershipImg}
        imageAlt="Dealership and FMCG Route Distribution"
      />

      {/* 2. DEALERSHIP BENEFITS */}
      <AnimatedSection as="section" className="section" id="dealer-benefits" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Commercial Advantages"
            title="Why Partner as a Triumvirate Authorized Dealer?"
            description="We equip our territory dealers with competitive margins, protected territory allocations, and ongoing promotional support."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <div style={{ color: 'var(--c-forest)', marginBottom: '10px' }}><MapPin size={28} /></div>
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Territory Exclusivity</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Defined geographic allocation prevents internal price-cutting and protects your long-term dealer investments.
              </p>
            </div>

            <div className="editorial-card">
              <div style={{ color: 'var(--c-forest)', marginBottom: '10px' }}><DollarSign size={28} /></div>
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Attractive Trade Margins</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Structured wholesale margins and volume-linked trade rebates that ensure healthy cash returns on daily turnover.
              </p>
            </div>

            <div className="editorial-card">
              <div style={{ color: 'var(--c-forest)', marginBottom: '10px' }}><Store size={28} /></div>
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Retail POSM Branding</h4>
              <p style={{ fontSize: '0.9rem' }}>
                Receive point-of-sale display racks, sun-pack shop boards, and launch marketing collateral to drive shopkeeper acceptance.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. DEALER APPLICATION FORM SECTION */}
      <AnimatedSection as="section" className="section section-alt" id="dealer-form" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Application Process</span>
              <h2>Dealership Onboarding Requirements</h2>
              <p style={{ marginTop: '14px' }}>
                We are actively appointing authorized dealers across Kerala and neighboring South Indian districts. Prospective partners should possess:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Adequate covered storage space for minimum buffer inventory (200 - 500 crates).</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>At least one dedicated light commercial delivery vehicle or three-wheeler auto for daily shop routes.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Valid GST registration and local commercial trade license.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span>Working capital capability for advance stock procurement and revolving credit cycles.</span>
                </div>
              </div>
            </div>

            <div className="editorial-card" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', color: 'var(--c-forest)' }}>Dealership Application Form</h3>
              <ContactForm defaultSubject="Dealership Application" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection
        title="Have Questions About Dealership Allocation?"
        subtitle="Speak directly with our regional distribution manager to check territory availability in your town."
        primaryBtnText="Contact Corporate Office"
        primaryBtnLink="/contact"
        secondaryBtnText="Explore Products"
        secondaryBtnLink="/products"
      />
    </div>
  );
}
