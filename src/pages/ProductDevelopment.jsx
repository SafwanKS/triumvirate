import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Factory,
  Boxes,
  ShieldCheck,
  Droplet,
  Settings
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';

import WaterBottle from '../../assets/bottle-without-sticker.jfif'

export default function ProductDevelopment() {
  return (
    <div id="product-development-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Industrial Engineering & Packaging"
        title="Bottle Selection, Packaging Systems, and Production Coordination."
        subtitle="Bridging the gap between creative visual concepts and industrial manufacturing reality—ensuring high-speed line compatibility, structural integrity, and exquisite shelf appeal."
        breadcrumbs={[
          { label: 'Solutions', path: '/solutions' },
          { label: 'Product & Packaging' }
        ]}
        primaryAction={{ label: 'Configure Your Packaging', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Explore Products', path: '/products' }}
        image={WaterBottle}
        imageAlt="Bottle Moulds and Packaging Systems"
      />

      {/* 2. BOTTLE FORMATS & SKU PLANNING */}
      <AnimatedSection as="section" className="section" id="bottle-formats" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Format Matrix"
            title="Comprehensive Bottle Formats & Packaging Specifications"
            description="We support a full spectrum of consumer, dining, and bulk institutional beverage formats."
          />

          <div className="grid-4" style={{ marginTop: '36px' }}>
            <div className="editorial-card">
              <span className="badge badge-forest" style={{ marginBottom: '10px' }}>Compact On-The-Go</span>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)' }}>250ml & 300ml</h3>
              <p style={{ fontSize: '0.88rem', marginTop: '8px' }}>
                Pocket and handbag sizes popular for corporate events, boardrooms, flights, and catering banquets.
              </p>
              <div style={{ marginTop: '14px', fontSize: '0.8rem', color: 'var(--c-text-muted)', borderTop: '1px solid var(--c-border-light)', paddingTop: '10px' }}>
                Preform: 11.5g – 13.5g | Neck: 28mm / 30mm
              </div>
            </div>

            <div className="editorial-card">
              <span className="badge badge-gold" style={{ marginBottom: '10px' }}>High-Velocity Retail</span>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)' }}>500ml Standard</h3>
              <p style={{ fontSize: '0.88rem', marginTop: '8px' }}>
                The quintessential impulse purchase SKU in general grocery stores, chilled display chillers, and transit spots.
              </p>
              <div style={{ marginTop: '14px', fontSize: '0.8rem', color: 'var(--c-text-muted)', borderTop: '1px solid var(--c-border-light)', paddingTop: '10px' }}>
                Preform: 14g – 16g | Neck: 28mm PCO
              </div>
            </div>

            <div className="editorial-card">
              <span className="badge badge-forest" style={{ marginBottom: '10px' }}>Daily Volume Driver</span>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)' }}>1000ml (1 Litre)</h3>
              <p style={{ fontSize: '0.88rem', marginTop: '8px' }}>
                The core volume driver for travel, home consumption, dining tables, and restaurant table service.
              </p>
              <div style={{ marginTop: '14px', fontSize: '0.8rem', color: 'var(--c-text-muted)', borderTop: '1px solid var(--c-border-light)', paddingTop: '10px' }}>
                Preform: 18g – 21g | Neck: 28mm / 30mm
              </div>
            </div>

            <div className="editorial-card">
              <span className="badge badge-forest" style={{ marginBottom: '10px' }}>Bulk Institutional</span>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--c-forest)' }}>20 Litre Bulk Jars</h3>
              <p style={{ fontSize: '0.88rem', marginTop: '8px' }}>
                Heavy-duty sanitized polycarbonate/PET jars for corporate offices, hospitals, and recurring residential delivery.
              </p>
              <div style={{ marginTop: '14px', fontSize: '0.8rem', color: 'var(--c-text-muted)', borderTop: '1px solid var(--c-border-light)', paddingTop: '10px' }}>
                BPA-safe PC/PET | Tamper-proof tear cap
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. PACKAGING SUBSTRATES & LABEL TECHNOLOGIES */}
      <AnimatedSection as="section" className="section section-alt" id="label-substrates" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            <div>
              <span className="eyebrow">Substrate Engineering</span>
              <h2>Matching Label Technology to Brand Tier</h2>
              <p style={{ marginTop: '16px' }}>
                The choice of label substrate determines not only the visual luxury of your bottle but also the manufacturing cost per unit and the mechanical application speed on industrial labeling conveyors.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
                <div className="editorial-card" style={{ padding: '20px' }}>
                  <h4 style={{ color: 'var(--c-forest)', marginBottom: '6px' }}>BOPP Wrap-Around Labels (High Velocity)</h4>
                  <p style={{ fontSize: '0.88rem' }}>
                    The industry standard for high-volume 500ml and 1L lines. Cost-effective, glossy, moisture-resistant, and applied at speeds exceeding 150-300 bottles per minute with hot-melt glue.
                  </p>
                </div>

                <div className="editorial-card" style={{ padding: '20px' }}>
                  <h4 style={{ color: 'var(--c-forest)', marginBottom: '6px' }}>Full-Body PVC / PET-G Shrink Sleeves (Premium)</h4>
                  <p style={{ fontSize: '0.88rem' }}>
                    Provides 360-degree top-to-bottom graphic coverage conforming tightly to complex curved bottle contours, featuring metallic inks and matte varnish contrasts.
                  </p>
                </div>

                <div className="editorial-card" style={{ padding: '20px' }}>
                  <h4 style={{ color: 'var(--c-forest)', marginBottom: '6px' }}>Transparent Pressure-Sensitive Film (Ultra-Luxury)</h4>
                  <p style={{ fontSize: '0.88rem' }}>
                    Delivers a "no-label" pristine floating visual effect, ideal for premium Added Mineral and Glass bottled editions.
                  </p>
                </div>
              </div>
            </div>

            <div className="hero-visual-frame">
              <img
                src="https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80"
                alt="Label Substrates and Bottle Geometry"
                className="hero-visual-img"
                style={{ height: '480px' }}
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. PRODUCTION WORKFLOW */}
      <AnimatedSection as="section" className="section section-dark" id="production-workflow" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Manufacturing Protocol"
            title="The Technical Production & Bottling Workflow"
            description="How we coordinate manufacturing runs with certified bottling operations."
            goldEyebrow={true}
          />

          <div className="process-flow-horizontal" style={{ marginTop: '36px' }}>
            <div className="process-flow-item">
              <div className="process-flow-num">01</div>
              <div className="process-flow-title">Preform & Cap Specs</div>
              <div className="process-flow-desc">Locking in raw material weights, neck finish tolerances, and tamper seal standards.</div>
            </div>

            <div className="process-flow-item">
              <div className="process-flow-num">02</div>
              <div className="process-flow-title">Cylinder Engraving</div>
              <div className="process-flow-desc">Etching high-definition rotogravure printing cylinders for label substrate conversion.</div>
            </div>

            <div className="process-flow-item">
              <div className="process-flow-num">03</div>
              <div className="process-flow-title">Line Pilot Run</div>
              <div className="process-flow-desc">Conducting pilot blow-moulding and high-speed filling tests to verify label alignment.</div>
            </div>

            <div className="process-flow-item">
              <div className="process-flow-num">04</div>
              <div className="process-flow-title">Quality Batch Sign-Off</div>
              <div className="process-flow-desc">Laboratory verification of TDS, microbiological safety, torque seal, and barcode scanning.</div>
            </div>

            <div className="process-flow-item highlight">
              <div className="process-flow-num" style={{ color: 'var(--c-gold)' }}>05</div>
              <div className="process-flow-title">Commercial Dispatch</div>
              <div className="process-flow-desc">Shrink-wrapping in 12/24 pack bundles and palletizing for direct dealer delivery.</div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 5. FINAL CTA */}
      <CTASection
        title="Ready to Engineer Your Bottle Packaging?"
        subtitle="Let's select the optimal moulds, preforms, and label substrates for your upcoming brand launch."
        primaryBtnText="Configure Your Brand"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Discuss Packaging Specs"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
