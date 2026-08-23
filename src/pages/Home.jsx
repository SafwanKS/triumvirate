import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Droplets,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Truck,
  Factory,
  PackageCheck,
  Zap,
  Activity,
  Award,
  Filter,
  Check,
  Building2,
  Recycle,
  Leaf,
  Layers,
  FileCheck,
  PhoneCall,
  ChevronRight,
  Calculator,
  Compass,
  Briefcase,
  HeartPulse,
  Flame,
  Globe2,
  CheckCheck
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import {
  COMPANY_INFO,
  PRODUCTS_CATALOG,
  PROJECT_INVESTMENT_DATA,
  TURNKEY_SERVICES,
  FAQ_ITEMS
} from '../data/companyData';

import HeroBg from '../../assets/hero-bg.png'
import BottleImg from '../../assets/bottle-image.png'
import Bottles from '../../assets/bottles.png'
import SparklingCan from "../../assets/sparkling-water-can.png"
import AlkalineCan from "../../assets/alkalin-water-can.png"

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [dailyCases, setDailyCases] = useState(150);

  const homeFaqs = FAQ_ITEMS.slice(0, 8);

  const categories = [
    { id: 'all', label: 'All Beverages' },
    // { id: 'drinking-water', label: 'Packaged Drinking Water' },
    // { id: 'added-mineral-water', label: 'Added Mineral Water' },
    // { id: 'soda', label: 'Carbonated Club Soda (Fizz)' },
    // { id: '20l-water-jars', label: '20L Bulk Water Jars' },
    { id: 'upcoming', label: 'Upcoming Innovations' }
  ];

  const filteredProducts = PRODUCTS_CATALOG.filter(product => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'upcoming') return product.status === 'upcoming';
    return product.id === activeCategory;
  });

  // Calculate estimated monthly dealer turnover
  const monthlyCases = dailyCases * 26; // 26 working days
  const avgCasePrice = 180; // approximate wholesale crate value INR
  const estimatedMonthlyTurnover = monthlyCases * avgCasePrice;
  const estimatedMargin = Math.round(estimatedMonthlyTurnover * 0.16); // ~16% trade margin

  return (
    <div id="home-page">
      <section className="nature-hero" id="home-hero-section">
        <img
          src={HeroBg}
          alt="Pristine mountain stream and lush natural water origin"
          className="nature-hero-bg"
          loading="eager"
        />
        <div className="nature-hero-overlay" />
        <div className="nature-hero-mist" />

        <div className="container nature-hero-content">
          <div className="nature-hero-grid">

            {/* LEFT SIDE: Brand Essence, Slogan & Natural Purity Badges */}
            <div className="nature-hero-left">
              <div className="nature-hero-badge">
                <Droplets size={15} />
                <span>NATURAL MINERAL WATER • REFRESHED BY NATURE</span>
              </div>

              <h1>PURE BY NATURE. <br /> PERFECT FOR LIFE.</h1>

              <p className="hero-lead">
                Sourced from deep within protected natural springs, Triumvirate Natural Mineral Water is untouched by pollution and rich in essential minerals. Every drop is a promise of purity, refreshed by nature.
              </p>

              <div className="hero-actions">
                <a href="#beverage-collection" className="btn btn-gold btn-lg">
                  <span>Explore Beverages</span>
                  <ArrowRight size={18} className="btn-icon" />
                </a>
                <Link to="/dealership" className="btn btn-outline-white btn-lg">
                  <span>Become a Stockist</span>
                </Link>
              </div>

              <div className="nature-hero-pills">
                <div className="purity-pill-item">
                  <div className="purity-pill-dot"><Check size={12} /></div>
                  <span><strong>Naturally Pure</strong> — Sourced from protected deep spring aquifers</span>
                </div>
                <div className="purity-pill-item">
                  <div className="purity-pill-dot"><Check size={12} /></div>
                  <span><strong>Mineral Rich</strong> — Naturally contains Magnesium & Potassium</span>
                </div>
                <div className="purity-pill-item">
                  <div className="purity-pill-dot"><Check size={12} /></div>
                  <span><strong>Eco-Friendly Bottle</strong> — 100% recyclable food-grade virgin PET</span>
                </div>
              </div>
            </div>
            <div className="nature-hero-center">
              <div className="bottle-frame">
                <img
                  src={Bottles}
                  alt="Triumvirate Pure Packaged Drinking Water Bottle"
                  className="hero-bottle-image"
                />
              </div>
            </div>

            {/* RIGHT SIDE: Product Specifications & Turnkey Incubation Highlight */}
            {/* <div className="nature-hero-right">
              <div className="hero-specs-card">
                <div className="hero-specs-header">
                  <span className="eyebrow gold">Product Specifications</span>
                  <h3 style={{ color: '#FFFFFF', fontSize: '1.25rem' }}>Signature Beverage Profile</h3>
                </div>

                <div className="hero-specs-grid">
                  <div className="hero-spec-item">
                    <div className="hero-spec-label">pH Balance</div>
                    <div className="hero-spec-val gold">7.2 – 7.6</div>
                  </div>
                  <div className="hero-spec-item">
                    <div className="hero-spec-label">Purification</div>
                    <div className="hero-spec-val">8-Stage RO + UV</div>
                  </div>
                  <div className="hero-spec-item">
                    <div className="hero-spec-label">Mineral Balance</div>
                    <div className="hero-spec-val gold">Mg + K Enriched</div>
                  </div>
                  <div className="hero-spec-item">
                    <div className="hero-spec-label">SKU Formats</div>
                    <div className="hero-spec-val">250ml – 20L</div>
                  </div>
                </div>

                <div className="hero-sub-promo">
                  <div className="hero-sub-promo-title">Commercial Bottling Project</div>
                  <div className="hero-sub-promo-desc">
                    ₹10.10 Crore scalable manufacturing facility with 100% buy back guarantee and automated production technology.
                  </div>
                </div>

                <a href="#investment-overview" className="btn btn-gold btn-block">
                  <span>View Project Investment Details</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div> */}

          </div>
        </div>
      </section>

      {/* =========================================================================
          2. PRO STATS TICKER BAR (AUTHENTIC SPECS)
          ========================================================================= */}
      <section className="pro-stats-ticker">
        <div className="container">
          <div className="ticker-grid">
            <div className="ticker-item">
              <div className="ticker-value">8-Stage</div>
              <div className="ticker-label">Precision Purification</div>
              <div className="ticker-sub">Multi-barrier RO, sub-micron filtration & controlled ozonation</div>
            </div>
            <div className="ticker-item">
              <div className="ticker-value">7.4 pH</div>
              <div className="ticker-label">Balanced Mineral Profile</div>
              <div className="ticker-sub">Infused with essential food-grade Magnesium (Mg²⁺) & Potassium (K⁺)</div>
            </div>
            <div className="ticker-item">
              <div className="ticker-value">100%</div>
              <div className="ticker-label">Recyclable PET & Cans</div>
              <div className="ticker-sub">BPA-safe virgin resin containers with tamper-proof seal closures</div>
            </div>
            <div className="ticker-item">
              <div className="ticker-value">₹10.10 Cr</div>
              <div className="ticker-label">Scalable Project Scope</div>
              <div className="ticker-sub">Automated multi-SKU manufacturing with 100% Buy Back Guarantee</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FOUR PILLARS OF NATURAL PURITY STRIP
          ========================================================================= */}
      <section className="trust-strip">
        <div className="container trust-strip-inner">
          <div className="trust-item">
            <div className="trust-icon-box"><Droplets size={24} /></div>
            <div>
              <div className="trust-title">Naturally Pure</div>
              <div className="trust-desc">Sourced from deep protected springs, untouched by pollution</div>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box"><Activity size={24} /></div>
            <div>
              <div className="trust-title">Mineral Rich</div>
              <div className="trust-desc">Naturally contains essential minerals for a healthier, active you</div>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box"><Sparkles size={24} /></div>
            <div>
              <div className="trust-title">Refreshing Taste</div>
              <div className="trust-desc">Crisp, clean, smooth palate and thirst-quenching relief in every sip</div>
            </div>
          </div>

          <div className="trust-item">
            <div className="trust-icon-box"><HeartPulse size={24} /></div>
            <div>
              <div className="trust-title">Good For You</div>
              <div className="trust-desc">Stay hydrated. Stay healthy. Stay natural. Everyday vitality.</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. PRIMARY SHOWCASE: THE BEVERAGE COLLECTION & PRODUCT GALLERY
          ========================================================================= */}
      <section className="section" id="beverage-collection">
        <div className="container">
          <SectionHeading
            eyebrow="The Beverage Collection"
            title="Pristine Water & Refreshing Beverages For Every Occasion"
            description="Explore our commercial portfolio engineered for exceptional taste, microbiological purity, and modern retail shelf presence."
            center={true}
          />

          {/* Interactive Category Filter Tabs */}
          <div className="product-filter-bar">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`filter-pill-btn ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Product Cards Grid */}
          <div className="grid-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/products" className="btn btn-outline btn-lg">
              <span>View Full Technical Specifications & Formats</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. UPCOMING INNOVATIONS: SLEEK CANS SHOWCASE (SPARKLING & ALKALINE)
          ========================================================================= */}
      <section className="section section-dark" id="upcoming-innovations">
        <div className="container">
          <SectionHeading
            eyebrow="Upcoming Product Innovations"
            title="Pure Hydration. Elevated."
            description="Choose what refreshes you. Sparkling Energy or Alkaline Balance. Experience our next-generation beverages packaged in sleek 330ml infinitely recyclable aluminium cans."
            goldEyebrow={true}
            center={true}
          />

          <div className="innovations-showcase-container">
            {/* 1. SPARKLING WATER: Image Left, Details Right */}
            <div className="innovation-product-card sparkling" id="card-sparkling-water">
              <div className="innovation-media-col">
                <img
                  src={SparklingCan}
                  alt="Triumvirate Sparkling Water 330ml Sleek Aluminium Can"
                  className="innovation-media-img"
                />
                <div className="innovation-media-overlay"></div>
                <div className="innovation-media-badge-top">
                  <span className="can-pill-tag emerald">
                    <Sparkles size={14} />
                    <span>Micro-Effervescent</span>
                  </span>
                </div>
                <div className="innovation-media-badge-bottom">
                  <span className="can-pill-tag glass-dark">330ml Sleek Can</span>
                  <span className="can-pill-tag emerald">0 Sugar • 0 Cal</span>
                </div>
              </div>

              <div className="innovation-content-col">
                <div>
                  <div className="innovation-header-row">
                    <div>
                      <span className="eyebrow" style={{ color: '#16A34A' }}>Naturally Carbonated</span>
                      <h3 className="innovation-title">Triumvirate Sparkling Water</h3>
                    </div>
                    <span className="can-pill-tag emerald" style={{ fontSize: '0.78rem' }}>Coming Soon</span>
                  </div>

                  <p className="innovation-lead-text">
                    Pure & refreshing naturally sparkling water crafted to elevate every sip.
                  </p>

                  <p className="innovation-desc">
                    Engineered with gentle micro-effervescence and crisp mountain mineral notes. Designed to cleanse the palate between culinary courses, enhance cocktail blends, and provide a sophisticated zero-calorie non-alcoholic refresher for fine restaurants, luxury lounges, and conscious everyday consumers.
                  </p>

                  <div className="innovation-specs-grid">
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>Packaging:</strong> 330ml Sleek Aluminium Can</span>
                    </div>
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>Carbonation:</strong> 2.8–3.2 GV Micro-Bubbles</span>
                    </div>
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>Nutrition:</strong> 0 Sugar • 0 Calories • Pure</span>
                    </div>
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#16A34A" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>Channels:</strong> Fine Dining, Cafes & Retail</span>
                    </div>
                  </div>
                </div>

                <div className="innovation-actions-row">
                  <div style={{ fontSize: '0.84rem', color: 'var(--c-text-muted)', fontWeight: 600 }}>
                    100% Infinitely Recyclable Eco-Can
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Link to="/contact" className="btn btn-outline btn-sm">
                      <span>Pre-Book Dealership</span>
                    </Link>
                    <Link to="/products/sparkling-water" className="btn btn-primary btn-sm" style={{ background: '#16A34A', borderColor: '#16A34A' }}>
                      <span>View Specifications</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. ALKALINE WATER: Details Left, Image Right */}
            <div className="innovation-product-card reversed alkaline" id="card-alkaline-water">
              <div className="innovation-content-col">
                <div>
                  <div className="innovation-header-row">
                    <div>
                      <span className="eyebrow" style={{ color: '#0284C7' }}>Ionized Alkaline Water</span>
                      <h3 className="innovation-title">Triumvirate Alkaline Water (pH 8.5+)</h3>
                    </div>
                    <span className="can-pill-tag blue" style={{ fontSize: '0.78rem' }}>pH 8.5+ Ionized</span>
                  </div>

                  <p className="innovation-lead-text">
                    Ionized alkaline water formulated to balance, hydrate, and rejuvenate.
                  </p>

                  <p className="innovation-desc">
                    Engineered to counteract dietary acidity, optimize metabolic equilibrium, and deliver superior cellular hydration. Enriched with bio-available electrolytes (Magnesium Mg²⁺ and Potassium K⁺) for active fitness recovery, sustained mental focus, and everyday bodily wellness with a silky smooth finish.
                  </p>

                  <div className="innovation-specs-grid">
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>pH Target:</strong> Stable pH 8.5 to 9.0 Baseline</span>
                    </div>
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>Electrolytes:</strong> Infused Mg²⁺ & K⁺ Minerals</span>
                    </div>
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>Format:</strong> 330ml Glacier Matte Aluminium Can</span>
                    </div>
                    <div className="innovation-spec-item">
                      <CheckCircle2 size={16} color="#0284C7" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span><strong>Benefits:</strong> Cellular Hydration & Vitality</span>
                    </div>
                  </div>
                </div>

                <div className="innovation-actions-row">
                  <div style={{ fontSize: '0.84rem', color: 'var(--c-text-muted)', fontWeight: 600 }}>
                    UV-Protected Ionized Canning
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Link to="/contact" className="btn btn-outline btn-sm">
                      <span>Pre-Book Dealership</span>
                    </Link>
                    <Link to="/products/alkaline-water" className="btn btn-primary btn-sm" style={{ background: '#0284C7', borderColor: '#0284C7' }}>
                      <span>View 5 Wellness Pillars</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="innovation-media-col">
                <img
                  src={AlkalineCan}
                  alt="Triumvirate Alkaline Water pH 8.5+ 330ml Sleek Can"
                  className="innovation-media-img"
                />
                <div className="innovation-media-overlay"></div>
                <div className="innovation-media-badge-top">
                  <span className="can-pill-tag blue">
                    <Zap size={14} />
                    <span>Electrolyte Infused</span>
                  </span>
                </div>
                <div className="innovation-media-badge-bottom">
                  <span className="can-pill-tag glass-dark">330ml Sleek Can</span>
                  <span className="can-pill-tag blue">pH 8.5+ Alkaline</span>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Wellness Pillars Strip */}
          <div className="wellness-strip-grid">
            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Activity size={22} /></div>
              <div className="wellness-label">Balances Body pH (pH 8.5+)</div>
            </div>
            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Droplets size={22} /></div>
              <div className="wellness-label">Better Cellular Hydration</div>
            </div>
            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Sparkles size={22} /></div>
              <div className="wellness-label">Rich in Essential Minerals</div>
            </div>
            <div className="wellness-box">
              <div className="wellness-icon-wrap"><Zap size={22} /></div>
              <div className="wellness-label">Boosts Daily Energy & Focus</div>
            </div>
            <div className="wellness-box">
              <div className="wellness-icon-wrap"><HeartPulse size={22} /></div>
              <div className="wellness-label">Supports Overall Wellness</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. COMMERCIAL PROJECT OVERVIEW & INVESTMENT OPPORTUNITY (₹10.10 CRORE)
          ========================================================================= */}
      <section className="section section-alt" id="investment-overview">
        <div className="container">
          <SectionHeading
            eyebrow="Commercial Manufacturing Project"
            title="TRIUMVIRATE ADDED MINERAL WATER — Project Overview & Investment"
            description="A modern, scalable and profitable business opportunity in the rapidly expanding packaged water and carbonated beverage industry with state-of-the-art automated production technology."
            center={true}
          />

          <div className="project-investment-board">
            {/* Top Bar with Total Investment Badge */}
            <div className="investment-board-header">
              <div className="investment-header-left">
                <span className="eyebrow gold">Commercial Manufacturing Setup</span>
                <h3>Project Overview: Pure Water. Pure Trust.</h3>
                <p>Comprehensive turnkey manufacturing blueprint covering land, infrastructure, machinery, and daily earnings.</p>
              </div>
              <div className="investment-total-badge">
                <div className="investment-total-label">Total Project Investment</div>
                <div className="investment-total-val">{PROJECT_INVESTMENT_DATA.totalInvestment}</div>
              </div>
            </div>

            {/* Gold Ribbon: 100% Buy Back Guarantee */}
            <div className="buyback-guarantee-ribbon">
              <ShieldCheck size={20} />
              <span>{PROJECT_INVESTMENT_DATA.buyBackGuarantee} • High Return Potential</span>
            </div>

            {/* Board Body: Left Breakup Table, Right Capacity & Earnings */}
            <div className="investment-board-body">

              {/* Left Column: Investment Breakup */}
              <div className="investment-card-panel">
                <div className="investment-panel-title">
                  <Building2 size={20} />
                  <span>1. Project Investment Breakup</span>
                </div>
                <table className="investment-table">
                  <tbody>
                    {PROJECT_INVESTMENT_DATA.investmentBreakup.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.particular}</td>
                        <td>{item.amount}</td>
                      </tr>
                    ))}
                    <tr className="total-row">
                      <td>TOTAL PROJECT COST</td>
                      <td>₹10,10,00,000 (10.10 Cr)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Right Column: Capacity, Earnings & Projections */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* 2. Production Capacity */}
                <div className="investment-card-panel">
                  <div className="investment-panel-title">
                    <Factory size={20} />
                    <span>2. Production Capacity (8 Hours / Day)</span>
                  </div>
                  <table className="investment-table">
                    <tbody>
                      {PROJECT_INVESTMENT_DATA.productionCapacity8Hours.map((cap, idx) => (
                        <tr key={idx}>
                          <td>{cap.product}</td>
                          <td>{cap.capacity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 3. Estimated Earnings */}
                <div className="investment-card-panel">
                  <div className="investment-panel-title">
                    <TrendingUp size={20} />
                    <span>3. Estimated Earnings (Per Day)</span>
                  </div>
                  <table className="investment-table">
                    <tbody>
                      {PROJECT_INVESTMENT_DATA.estimatedEarningsPerDay.map((earn, idx) => (
                        <tr key={idx} className={earn.isTotal ? 'total-row' : ''}>
                          <td>{earn.product}</td>
                          <td>{earn.dailyEarnings}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>

            </div>

            {/* 4. Business Projection 3-Column Banner */}
            <div style={{ padding: '0 40px 32px', background: '#FAFAF8' }}>
              <div style={{ fontWeight: 800, color: 'var(--c-forest)', marginBottom: '8px', fontSize: '1rem' }}>
                4. Business Revenue Projection Timeline:
              </div>
              <div className="projection-3col-grid">
                <div className="proj-kpi-card">
                  <div className="proj-kpi-label">Daily Earnings</div>
                  <div className="proj-kpi-val">{PROJECT_INVESTMENT_DATA.businessProjection.daily}</div>
                  <div className="proj-kpi-sub">Across 8-hour production shift</div>
                </div>
                <div className="proj-kpi-card">
                  <div className="proj-kpi-label">Monthly Gross (24 Working Days)</div>
                  <div className="proj-kpi-val" style={{ color: 'var(--c-gold-dark)' }}>{PROJECT_INVESTMENT_DATA.businessProjection.monthly24Days}</div>
                  <div className="proj-kpi-sub">High operational liquidity</div>
                </div>
                <div className="proj-kpi-card">
                  <div className="proj-kpi-label">Annual Projected Turnover</div>
                  <div className="proj-kpi-val" style={{ color: 'var(--c-forest)' }}>{PROJECT_INVESTMENT_DATA.businessProjection.annual}</div>
                  <div className="proj-kpi-sub">Scalable multi-year returns</div>
                </div>
              </div>
            </div>

            {/* Bottom Contact & Action Bar */}
            <div className="investment-footer-bar">
              <div className="investment-hotline">
                <PhoneCall size={22} color="var(--c-gold)" />
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase' }}>For Investment & Project Enquiries:</div>
                  <a href="tel:+919947531100">+91 99475 31100</a> &nbsp;|&nbsp; <a href="tel:+919846442012">+91 98464 42012</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <Link to="/contact" className="btn btn-gold">
                  <span>Request Full Project Report</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          7. BOTTLE SKU FORMATS & PACKAGING MATRIX
          ========================================================================= */}
      <section className="section" id="bottle-formats">
        <div className="container">
          <SectionHeading
            eyebrow="Packaging Configurations"
            title="Engineered Formats For Every Consumption Channel"
            description="From pocket-sized event bottles to heavy-duty recurring bulk jars, our container geometries are optimized for ergonomics, shelf display, and logistics durability."
            center={true}
          />

          <div className="format-grid">
            <div className="format-card">
              <div className="format-icon-wrap"><Droplets size={26} /></div>
              <div className="format-size">250ml / 300ml</div>
              <div className="format-name">Pocket & Event SKU</div>
              <div className="format-desc">Ultra-compact bottle designed for conferences, airline catering, weddings, and boardroom hospitality.</div>
              <div className="format-use-case">Events & HoReCa</div>
            </div>

            <div className="format-card featured">
              <div className="format-card-tag">Most Popular</div>
              <div className="format-icon-wrap"><Droplets size={26} /></div>
              <div className="format-size">500ml</div>
              <div className="format-name">On-The-Go Retail</div>
              <div className="format-desc">High-velocity convenience format for travelers, gym enthusiasts, retail supermarkets, and transit hubs.</div>
              <div className="format-use-case">Daily FMCG Retail</div>
            </div>

            <div className="format-card">
              <div className="format-icon-wrap"><Droplets size={26} /></div>
              <div className="format-size">1000ml (1L)</div>
              <div className="format-name">Dining & Family Table</div>
              <div className="format-desc">The industry standard volume format for restaurants, cafes, home dining, and long-distance travel hydration.</div>
              <div className="format-use-case">Restaurants & Homes</div>
            </div>

            <div className="format-card">
              <div className="format-icon-wrap"><Droplets size={26} /></div>
              <div className="format-size">2000ml (2L)</div>
              <div className="format-name">Road Trip & Transit</div>
              <div className="format-desc">High-capacity bottle for extended journeys, family weekend outings, and budget-conscious long-distance transit.</div>
              <div className="format-use-case">Highway & Travel</div>
            </div>

            <div className="format-card">
              <div className="format-icon-wrap"><Building2 size={26} /></div>
              <div className="format-size">20 Litres</div>
              <div className="format-name">Bulk Refill Jar</div>
              <div className="format-desc">Heavy-duty food-grade polycarbonate / heavy PET jar with dust seal for corporate offices and daily residential delivery.</div>
              <div className="format-use-case">Office & Residential</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. WATER CHEMISTRY & MINERAL PROFILE ANALYZER
          ========================================================================= */}
      <section className="section section-alt" id="water-chemistry">
        <div className="container">
          <SectionHeading
            eyebrow="Water Science & Purity"
            title="Laboratory Grade Balance In Every Drop"
            description="Our water is scientifically refined to maintain an optimal Total Dissolved Solids (TDS) range and delicate mineral equilibrium for clean hydration."
            center={true}
          />

          <div className="chemistry-panel">
            {/* Sidebar Summary */}
            <div className="chemistry-sidebar">
              <div>
                <span className="badge badge-gold">Lab Certified Profile</span>
                <h3>The Taste of Pure Balance</h3>
                <p>
                  Purified water without vital minerals tastes flat. Triumvirate reintroduces precisely measured concentrations of essential electrolytes after 8-stage RO filtration to achieve a crisp, refreshing, smooth palate.
                </p>
                <div className="chemistry-badge-list">
                  <div className="chemistry-badge-item">
                    <CheckCircle2 size={16} color="var(--c-gold)" />
                    <span>Total Dissolved Solids: 75 – 120 mg/L</span>
                  </div>
                  <div className="chemistry-badge-item">
                    <CheckCircle2 size={16} color="var(--c-gold)" />
                    <span>Microbiologically Zero-Defect Batch Tested</span>
                  </div>
                  <div className="chemistry-badge-item">
                    <CheckCircle2 size={16} color="var(--c-gold)" />
                    <span>No Artificial Additives or Chemical Aftertaste</span>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)' }}>
                  Certified in compliance with Bureau of Indian Standards (IS 14543) and FSSAI manufacturing parameters.
                </div>
              </div>
            </div>

            {/* Mineral Breakdown Content */}
            <div className="chemistry-content">
              <div className="mineral-row-grid">

                <div className="mineral-row">
                  <div className="mineral-info">
                    <span className="mineral-name">Magnesium</span>
                    <span className="mineral-formula">Mg²⁺ • Essential Electrolyte</span>
                  </div>
                  <div className="mineral-bar-wrap">
                    <div className="mineral-bar-track">
                      <div className="mineral-bar-fill" style={{ width: '85%' }} />
                    </div>
                    <span className="mineral-bar-benefit">Supports muscle function & cellular energy metabolism</span>
                  </div>
                  <div className="mineral-val-badge">8.2 mg/L</div>
                </div>

                <div className="mineral-row">
                  <div className="mineral-info">
                    <span className="mineral-name">Potassium</span>
                    <span className="mineral-formula">K⁺ • Cellular Balance</span>
                  </div>
                  <div className="mineral-bar-wrap">
                    <div className="mineral-bar-track">
                      <div className="mineral-bar-fill" style={{ width: '70%' }} />
                    </div>
                    <span className="mineral-bar-benefit">Maintains hydration balance and smooth nervous response</span>
                  </div>
                  <div className="mineral-val-badge">4.5 mg/L</div>
                </div>

                <div className="mineral-row">
                  <div className="mineral-info">
                    <span className="mineral-name">Calcium</span>
                    <span className="mineral-formula">Ca²⁺ • Vital Mineral</span>
                  </div>
                  <div className="mineral-bar-wrap">
                    <div className="mineral-bar-track">
                      <div className="mineral-bar-fill" style={{ width: '60%' }} />
                    </div>
                    <span className="mineral-bar-benefit">Imparts clean crispness and supports bone structure</span>
                  </div>
                  <div className="mineral-val-badge">12.0 mg/L</div>
                </div>

                <div className="mineral-row">
                  <div className="mineral-info">
                    <span className="mineral-name">Natural pH Level</span>
                    <span className="mineral-formula">Alkaline Neutral Equilibrium</span>
                  </div>
                  <div className="mineral-bar-wrap">
                    <div className="mineral-bar-track">
                      <div className="mineral-bar-fill" style={{ width: '75%' }} />
                    </div>
                    <span className="mineral-bar-benefit">Smooth, non-acidic finish gentle on digestion</span>
                  </div>
                  <div className="mineral-val-badge">7.4 pH</div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. LUXURY HORECA & CORPORATE PRIVATE LABEL SUPPLY
          ========================================================================= */}
      <section className="section" id="horeca-private-label">
        <div className="container">
          <div className="horeca-banner">
            <div className="horeca-glow" />

            <div className="horeca-content">
              <span className="eyebrow gold">Custom Hospitality Solutions</span>
              <h2>Custom Branded Water For Hotels, Restaurants & Corporate Boards</h2>
              <p>
                Elevate your guest experience with bespoke, co-branded packaged drinking water and glass bottled mineral water. We design and deliver custom-labelled bottles tailored to your corporate visual standards.
              </p>

              <div className="horeca-features">
                <div className="horeca-feature-item">
                  <Sparkles size={18} />
                  <span>Custom label foil stamping & high-clarity shrink sleeves</span>
                </div>
                <div className="horeca-feature-item">
                  <Sparkles size={18} />
                  <span>Flint glass & ultra-premium square PET bottle options</span>
                </div>
                <div className="horeca-feature-item">
                  <Sparkles size={18} />
                  <span>Flexible batch sizes & scheduled weekly hospitality replenishment</span>
                </div>
                <div className="horeca-feature-item">
                  <Sparkles size={18} />
                  <span>FSSAI co-packing statutory compliance pre-configured</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-gold btn-lg">
                  <span>Inquire For HoReCa Supply</span>
                  <ArrowRight size={16} />
                </Link>
                <Link to="/solutions/product-development" className="btn btn-outline-white btn-lg">
                  <span>View Packaging Capabilities</span>
                </Link>
              </div>
            </div>

            <div className="horeca-card-box">
              <div className="horeca-box-title">Tailored For Leading Venues:</div>
              <div className="horeca-client-types">
                <span className="client-tag">5-Star Luxury Resorts</span>
                <span className="client-tag">Boutique Heritage Cafes</span>
                <span className="client-tag">Corporate Boardrooms</span>
                <span className="client-tag">Luxury Wedding Banquets</span>
                <span className="client-tag">Executive Airline Lounges</span>
                <span className="client-tag">Fine Dining Steakhouses</span>
                <span className="client-tag">Premier Fitness Clubs</span>
              </div>
              <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
                Direct factory-to-property scheduled dispatch ensures freshness, zero stockouts, and competitive per-unit wholesale rates.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          10. TURNKEY BUSINESS INCUBATION (ZERO FACTORY CAPEX BRAND LAUNCH)
          ========================================================================= */}
      <section className="section section-dark" id="incubation-services">
        <div className="container">
          <SectionHeading
            eyebrow="Turnkey Business Incubation"
            title="Launch Your Own Packaged Water Brand With Zero Factory Capex"
            description="Beyond our own signature beverage lines, Triumvirate acts as a complete business incubator for entrepreneurs, distributors, and investors looking to enter the high-growth bottled water industry."
            goldEyebrow={true}
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            <div className="editorial-card editorial-card-dark">
              <div className="card-num">01</div>
              <h3 style={{ color: '#FFFFFF' }}>Brand Identity & Strategy</h3>
              <p style={{ marginTop: '12px' }}>
                We structure your brand positioning, clearable trademarks, logo systems, typography, and distinctive visual architecture tailored to your target region.
              </p>
              <div style={{ marginTop: '20px' }}>
                <Link to="/solutions/brand-development" className="text-link gold">
                  <span>Brand Development Track</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="editorial-card editorial-card-dark">
              <div className="card-num">02</div>
              <h3 style={{ color: '#FFFFFF' }}>Bottle Mould & Label Engineering</h3>
              <p style={{ marginTop: '12px' }}>
                Custom preforms, bottle shapes, neck finishes, tamper-evident caps, and high-impact BOPP / shrink sleeve label designs that stand out on retail shelves.
              </p>
              <div style={{ marginTop: '20px' }}>
                <Link to="/solutions/product-development" className="text-link gold">
                  <span>Packaging Track</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            <div className="editorial-card editorial-card-dark">
              <div className="card-num">03</div>
              <h3 style={{ color: '#FFFFFF' }}>Bottling & Compliance Setup</h3>
              <p style={{ marginTop: '12px' }}>
                We connect you with certified bottling plants, quality testing protocols, FSSAI statutory standards, and secondary packaging carton specifications.
              </p>
              <div style={{ marginTop: '20px' }}>
                <Link to="/solutions/brand-launch" className="text-link gold">
                  <span>Production Coordination</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/start-your-brand" className="btn btn-gold btn-lg">
              <span>Use the Interactive Brand Launch Wizard</span>
              <ArrowRight size={18} className="btn-icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          11. DEALERSHIP OPPORTUNITY & PROFIT ESTIMATOR
          ========================================================================= */}
      <section className="section" id="dealership-opportunity">
        <div className="container">
          <SectionHeading
            eyebrow="Commercial Partnership"
            title="Join Our Regional Distribution & Dealership Network"
            description="We are expanding distribution across Kerala and South India. Partner with us as a territory stockist or regional distributor for high-turnover beverage lines."
            center={true}
          />

          <div className="dealership-calculator-card" style={{ marginBottom: '40px' }}>
            <div className="calc-grid">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Calculator size={20} color="var(--c-forest)" />
                  <span className="eyebrow">Interactive Turnover Estimator</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '14px' }}>Territory Stockist Potential</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--c-text-muted)', marginBottom: '24px' }}>
                  Adjust the slider to preview potential monthly volume and commercial gross throughput based on standard retail route deliveries in a typical district territory.
                </p>

                <div className="calc-slider-group">
                  <div className="calc-label-row">
                    <span className="calc-label-text">Target Daily Case Dispatch:</span>
                    <span className="calc-current-val">{dailyCases} Cases / Day</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="500"
                    step="10"
                    value={dailyCases}
                    onChange={(e) => setDailyCases(Number(e.target.value))}
                    className="calc-slider"
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--c-text-muted)', marginTop: '4px' }}>
                    <span>50 Cases (Local Ward)</span>
                    <span>250 Cases (Town Hub)</span>
                    <span>500 Cases (Full District)</span>
                  </div>
                </div>

                <div style={{ fontSize: '0.82rem', color: 'var(--c-text-muted)' }}>
                  * Figures are indicative projections based on standard FMCG multi-pack pricing and average 26-day operational schedules. Actual returns depend on local retail density and route efficiency.
                </div>
              </div>

              <div className="calc-output-box">
                <div className="calc-output-label">Estimated Monthly Turnover</div>
                <div className="calc-output-num">₹{estimatedMonthlyTurnover.toLocaleString('en-IN')}</div>

                <div className="calc-breakdown-row">
                  <span>Monthly Case Volume</span>
                  <strong style={{ color: '#FFFFFF' }}>{monthlyCases.toLocaleString('en-IN')} Cases</strong>
                </div>
                <div className="calc-breakdown-row">
                  <span>Estimated Trade Gross Margin</span>
                  <strong style={{ color: 'var(--c-gold)' }}>~₹{estimatedMargin.toLocaleString('en-IN')} / mo</strong>
                </div>

                <Link to="/dealership" className="btn btn-gold btn-block" style={{ marginTop: '8px' }}>
                  <span>Apply For Authorized Dealership</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="editorial-card" style={{ borderTop: '3px solid var(--c-gold)' }}>
              <span className="badge badge-gold" style={{ marginBottom: '14px' }}>Territory Stockist</span>
              <h3>Authorized Dealership</h3>
              <p style={{ marginTop: '12px', fontSize: '0.94rem' }}>
                Become an authorized stockist for Triumvirate Packaged Drinking Water, Added Mineral Water, Club Soda, and 20L bulk jars in your designated city or pin code.
              </p>
              <ul style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" />
                  <span>Attractive trade margins & fast inventory turnover</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" />
                  <span>Protected territory boundaries and retail support</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" />
                  <span>Point-of-sale branding and merchant marketing kits</span>
                </li>
              </ul>
              <div style={{ marginTop: '24px' }}>
                <Link to="/dealership" className="btn btn-gold btn-block">
                  <span>Apply for Dealership</span>
                </Link>
              </div>
            </div>

            <div className="editorial-card" style={{ borderTop: '3px solid var(--c-forest)' }}>
              <span className="badge badge-forest" style={{ marginBottom: '14px' }}>Regional Logistics Hub</span>
              <h3>Super-Stockist & Distributor</h3>
              <p style={{ marginTop: '12px', fontSize: '0.94rem' }}>
                Designed for established FMCG distribution companies with logistics infrastructure, warehousing, and extensive retail, supermarket, and HoReCa accounts.
              </p>
              <ul style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" />
                  <span>Bulk container pricing & volume performance rebates</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" />
                  <span>Direct factory dispatch & scheduled logistics pipelines</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem' }}>
                  <CheckCircle2 size={16} color="var(--c-forest)" />
                  <span>Priority access to new beverage product launches</span>
                </li>
              </ul>
              <div style={{ marginTop: '24px' }}>
                <Link to="/distributor" className="btn btn-outline btn-block">
                  <span>Apply as Super-Stockist</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          12. SUSTAINABILITY & CIRCULAR PACKAGING
          ========================================================================= */}
      <section className="section section-alt" id="sustainability">
        <div className="container">
          <SectionHeading
            eyebrow="Environmental Stewardship"
            title="Purity In Product. Responsibility In Packaging."
            description="We operate with a commitment to sustainable beverage manufacturing, lightweight bottle engineering, and circular container return models."
            center={true}
          />

          <div className="sustainability-grid">
            <div className="sustainability-card">
              <div className="sustainability-icon"><Recycle size={24} /></div>
              <div className="sustainability-title">100% Recyclable rPET & Cans</div>
              <div className="sustainability-text">All PET beverage containers and sleek aluminium cans are manufactured using recyclable materials compatible with modern circular recycling streams.</div>
            </div>

            <div className="sustainability-card">
              <div className="sustainability-icon"><Leaf size={24} /></div>
              <div className="sustainability-title">Lightweight Preform Design</div>
              <div className="sustainability-text">Optimized grammage reduces virgin polymer usage per bottle by up to 18% without sacrificing structural rigidity or stackability.</div>
            </div>

            <div className="sustainability-card">
              <div className="sustainability-icon"><Truck size={24} /></div>
              <div className="sustainability-title">Circular 20L Jar Lifecycle</div>
              <div className="sustainability-text">Heavy-duty 20-litre commercial jars are sanitized in a multi-stage automated cycle, providing dozens of reuse trips and zero single-use waste.</div>
            </div>

            <div className="sustainability-card">
              <div className="sustainability-icon"><Factory size={24} /></div>
              <div className="sustainability-title">Zero Wastewater Effluent</div>
              <div className="sustainability-text">Production rejects from primary reverse osmosis are channeled toward secondary cleaning and facility greenbelt irrigation.</div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          13. FREQUENTLY ASKED QUESTIONS (FAQ)
          ========================================================================= */}
      <section className="section" id="home-faq">
        <div className="container">
          <SectionHeading
            eyebrow="Common Inquiries"
            title="Frequently Asked Questions"
            description="Clear answers regarding our beverage products, purification parameters, dealership terms, and turnkey brand incubation."
            center={true}
          />

          <div style={{ maxWidth: '880px', margin: '0 auto' }}>
            <FAQAccordion items={homeFaqs} />
            <div style={{ textAlign: 'center', marginTop: '28px' }}>
              <Link to="/faq" className="text-link">
                <span>View all 25+ detailed questions & answers</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          14. FINAL MASTER CTA BANNER
          ========================================================================= */}
      <CTASection
        title="Experience Purity or Partner in Beverage Manufacturing"
        subtitle="Connect with TRIUMVIRATE MARKETING LLP in Thrissur, Kerala for beverage distribution, dealership allocation, or commercial manufacturing investment."
        primaryBtnText="Explore Beverage Portfolio"
        primaryBtnLink="/products"
        secondaryBtnText="Invest in Manufacturing"
        secondaryBtnLink="/contact"
      />
    </div>
  );
}
