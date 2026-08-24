import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Factory,
  ShieldCheck,
  Truck,
  BarChart3,
  Palette,
  FileCheck2,
  Box,
  Compass,
  Megaphone,
  Users2,
  TrendingUp
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';
import { TURNKEY_SERVICES } from '../data/companyData';

import PackingWater from '../../assets/water-bottle-packaging.jpg'

export default function Solutions() {
  const fullSolutionsList = [
    {
      num: "01",
      title: "Business Concept Development",
      desc: "Structuring your business blueprint, evaluating regional demand density, consumer price expectations, and investment readiness.",
      deliverables: ["Market feasibility review", "Capital allocation plan", "SKU volume strategy", "Territory radius mapping"]
    },
    {
      num: "02",
      title: "Market Positioning & Tier Strategy",
      desc: "Defining your unique market space—whether everyday high-velocity volume, premium dining hydration, or institutional bulk supply.",
      deliverables: ["Value proposition matrix", "Competitive benchmarking", "Tier pricing framework", "Channel margin modeling"]
    },
    {
      num: "03",
      title: "Brand Strategy & Architecture",
      desc: "Establishing the core brand ethos, consumer promise, emotional hook, and long-term brand equity pillars.",
      deliverables: ["Brand mission statement", "Brand tone of voice", "Target persona profiles", "Brand extension roadmap"]
    },
    {
      num: "04",
      title: "Brand Naming & Trademark Verification",
      desc: "Generating memorable brand name candidates and conducting class-specific availability checks for legal clearance.",
      deliverables: ["Bespoke brand name discovery", "Class 32 trademark search check", "Phonetic & linguistic evaluation", "Domain & digital handles audit"]
    },
    {
      num: "05",
      title: "Visual Identity & Logo Engineering",
      desc: "Designing iconic logomarks, typography hierarchies, master color palettes, and comprehensive vector identity assets.",
      deliverables: ["Primary & secondary logomarks", "Typography pairing rules", "Corporate color palettes", "Brand guidelines manual"]
    },
    {
      num: "06",
      title: "Bottle Selection & Structural Geometry",
      desc: "Matching optimal preforms, shoulder profiles, grip contours, and neck finishes (28mm / 30mm) for aesthetics and high-speed line filling.",
      deliverables: ["PET/Glass bottle mould catalogue", "Preform grammage specifications", "Cap design & colorway specs", "3D bottle rendering"]
    },
    {
      num: "07",
      title: "Label & Packaging Mechanical Artwork",
      desc: "Engineering high-impact label graphics for BOPP wrap-around or shrink sleeve substrates, calibrated precisely for wet environments.",
      deliverables: ["Production-ready mechanical artworks", "Substrate recommendations", "Cylinder / plate print specs", "Carton & secondary wrap artwork"]
    },
    {
      num: "08",
      title: "Bottling & Production Coordination",
      desc: "Aligning your brand with certified bottling facilities, coordinating pilot test runs, water treatment balances, and batch schedules.",
      deliverables: ["Contract bottling partner alignment", "Pilot batch trial coordination", "Production scheduling framework", "Batch testing protocols"]
    },
    {
      num: "09",
      title: "Regulatory & Statutory Compliance Verification",
      desc: "Navigating mandatory statutory declarations, FSSAI labeling mandates, Bureau of Indian Standards (BIS) parameters, and batch barcode integration.",
      deliverables: ["Statutory label declaration checks", "Mandatory disclaimer formatting", "FSSAI compliance guidance", "GS1 Barcode integration"]
    },
    {
      num: "10",
      title: "Retail Marketing & Launch Collateral",
      desc: "Creating professional sales presentation kits, retail point-of-sale display boards, sample presentation boxes, and retailer launch materials.",
      deliverables: ["Distributor pitch decks", "Point-of-sale display boards", "B2B sample launch kits", "Retail banner artworks"]
    },
    {
      num: "11",
      title: "Secondary Sales & Dealer Strategy",
      desc: "Developing dealer onboarding schemes, introductory retailer discounts, cash-and-carry incentives, and stock turn velocity models.",
      deliverables: ["Retailer margin structures", "Introductory trade schemes", "Sales representative target sheets", "Order replenishment cycles"]
    },
    {
      num: "12",
      title: "Dealer & Stockist Development",
      desc: "Recruiting, onboarding, and structuring dedicated territory stockists who manage daily neighborhood shop deliveries and cash cycles.",
      deliverables: ["Dealer agreement templates", "Territory exclusivity guidelines", "Dealer onboarding manual", "Stock management guidelines"]
    },
    {
      num: "13",
      title: "Regional Distribution Network Support",
      desc: "Establishing primary-to-secondary distribution corridors, freight optimization, and warehouse hub setups across multiple towns.",
      deliverables: ["Route density planning", "Distributor logistics framework", "Buffer stock guidelines", "Primary freight coordination"]
    },
    {
      num: "14",
      title: "Commercial Go-Live & Launch Support",
      desc: "Orchestrating the official first-batch market dispatch, initial retail activation, and immediate feedback loops.",
      deliverables: ["First batch dispatch checklist", "Retailer feedback mechanism", "Quality seal verification", "Launch day coordination"]
    },
    {
      num: "15",
      title: "Ongoing Brand Growth & SKU Line Extensions",
      desc: "Continuous strategic guidance to expand from basic drinking water into Added Minerals, Carbonated Club Soda, and upcoming functional beverages.",
      deliverables: ["SKU line extension planning", "Unit cost optimization reviews", "Geographic territory expansion", "Long-term brand equity advisory"]
    }
  ];

  return (
    <div id="solutions-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Turnkey Incubation Capabilities"
        title="Everything You Need to Build, Launch, and Scale a Water Brand."
        subtitle="From raw business idea and brand naming to certified bottling coordination, packaging engineering, regulatory alignment, and dealer distribution—Triumvirate delivers the complete ecosystem under one roof."
        breadcrumbs={[{ label: 'Solutions' }]}
        primaryAction={{ label: 'Start Your Brand Launch', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Talk With Us', path: '/contact' }}
        // image="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=900&q=80"
        image={PackingWater}
        imageAlt="Packaged Drinking Water Solutions"
      />

      {/* 2. SOLUTIONS OVERVIEW EDITORIAL */}
      <AnimatedSection as="section" className="section" id="solutions-overview" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="The 15 Turnkey Pillars"
            title="A Systematic 15-Point Incubation Framework"
            description="We eliminate trial-and-error by executing every single technical, creative, and commercial step with institutional precision."
            center={true}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '40px' }}>
            {fullSolutionsList.map((sol, index) => (
              <div key={sol.num} className="editorial-card" id={`solution-block-${sol.num}`}>
                <div style={{ display: 'grid', gridTemplateColumns: '80px 1.4fr 1.2fr', gap: '24px', alignItems: 'center' }}>
                  <div className="card-num" style={{ margin: 0, color: 'var(--c-forest)' }}>
                    {sol.num}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.28rem', marginBottom: '8px', color: 'var(--c-forest)' }}>{sol.title}</h3>
                    <p style={{ fontSize: '0.94rem' }}>{sol.desc}</p>
                  </div>
                  <div style={{ background: 'var(--c-bg)', padding: '16px 20px', border: '1px solid var(--c-border-light)' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--c-text-muted)', display: 'block', marginBottom: '6px' }}>
                      Key Deliverables:
                    </span>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.84rem', color: 'var(--c-text-main)' }}>
                      {sol.deliverables.map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <CheckCircle2 size={13} color="var(--c-gold)" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* 3. DEDICATED TRACKS PREVIEW */}
      <AnimatedSection as="section" className="section section-alt" id="sub-solutions" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Deep-Dive Solution Tracks"
            title="Explore Specific Focus Areas"
            description="Learn how our specialized departments coordinate each critical phase of your brand's development."
          />

          <div className="grid-3" style={{ marginTop: '32px' }}>
            <div className="editorial-card">
              <span className="eyebrow">Program 1</span>
              <h3>Turnkey Brand Launch</h3>
              <p style={{ marginTop: '10px', fontSize: '0.92rem' }}>
                The complete start-to-finish package for aspiring brand founders who want a guided path from zero to first commercial truck dispatch.
              </p>
              <div style={{ marginTop: '20px' }}>
                <Link to="/solutions/brand-launch" className="btn btn-outline btn-block">
                  <span>Explore Brand Launch</span>
                </Link>
              </div>
            </div>

            <div className="editorial-card">
              <span className="eyebrow">Program 2</span>
              <h3>Brand & Visual Identity</h3>
              <p style={{ marginTop: '10px', fontSize: '0.92rem' }}>
                World-class brand naming, logomark creation, typography, label hierarchy, and packaging guidelines that command premium shelf value.
              </p>
              <div style={{ marginTop: '20px' }}>
                <Link to="/solutions/brand-development" className="btn btn-outline btn-block">
                  <span>Explore Branding</span>
                </Link>
              </div>
            </div>

            <div className="editorial-card">
              <span className="eyebrow">Program 3</span>
              <h3>Product & Packaging</h3>
              <p style={{ marginTop: '10px', fontSize: '0.92rem' }}>
                Preforms, bottle moulds, closure choices, label substrates, bottling coordination, and secondary corrugated carton specifications.
              </p>
              <div style={{ marginTop: '20px' }}>
                <Link to="/solutions/product-development" className="btn btn-outline btn-block">
                  <span>Explore Packaging</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. FINAL CTA */}
      <CTASection
        title="Start Formulating Your Brand Solutions"
        subtitle="Schedule a consultation with our brand architects to review feasibility and timeline in your target region."
        primaryBtnText="Initiate Project Discussion"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Contact Our Office"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
