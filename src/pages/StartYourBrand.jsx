import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Factory, 
  HelpCircle,
  PhoneCall
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import MultiStepBrandForm from '../components/MultiStepBrandForm';
import CTASection from '../components/CTASection';
import { COMPANY_INFO } from '../data/companyData';

export default function StartYourBrand() {
  return (
    <div id="start-your-brand-page">
      {/* 1. HERO */}
      <Hero 
        eyebrow="Interactive Project Discovery"
        title="Start Your Water Brand Application."
        subtitle="Complete our 4-step project scoping wizard to outline your target territory, preferred bottle formats, capital readiness, and launch timeline."
        breadcrumbs={[
          { label: 'Start Your Brand' }
        ]}
        badgeText="Turnkey Incubation Program"
        image="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=900&q=80"
        imageAlt="Start Your Water Brand Project Configuration"
      />

      {/* 2. INTERACTIVE WIZARD SECTION */}
      <section className="section" id="brand-wizard-section">
        <div className="container">
          <SectionHeading 
            eyebrow="Scoping Wizard"
            title="Configure Your Packaged Water Venture"
            description="Take 2 minutes to provide key parameters for your brand. Our senior incubation team will review your inputs and prepare a customized feasibility summary."
            center={true}
          />

          <div style={{ marginTop: '36px' }}>
            <MultiStepBrandForm />
          </div>

          <div className="editorial-card" style={{ marginTop: '48px', background: 'var(--c-bg)', border: '1px solid var(--c-border-light)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'center' }}>
              <div>
                <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Prefer an Immediate Phone Discussion?</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--c-text-muted)' }}>
                  You can call our business development desk directly or send a WhatsApp inquiry with your location and project concept.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'flex-start' }}>
                <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="btn btn-primary">
                  <PhoneCall size={16} className="btn-icon" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
                <a 
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Triumvirate%20Marketing%20LLP,%20I%20would%20like%20to%20discuss%20starting%20my%20own%20packaged%20drinking%20water%20brand.`}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-outline"
                >
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
