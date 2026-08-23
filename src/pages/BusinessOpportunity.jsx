import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  DollarSign,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Layers,
  Building2,
  Briefcase,
  Truck,
  AlertCircle,
  Factory,
  PackageCheck,
  Zap,
  PhoneCall,
  Check,
  Calculator
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import { PROJECT_INVESTMENT_DATA, COMPANY_INFO } from '../data/companyData';

import InvestmentImg from '../../assets/investment.avif'

export default function BusinessOpportunity() {
  const [shiftCount, setShiftCount] = useState(1);

  // Calculate earnings based on shift multiplier
  const dailyEarnings = PROJECT_INVESTMENT_DATA.estimatedEarningsPerDay.find(e => e.isTotal)?.rawVal || 98750;
  const scaledDaily = dailyEarnings * shiftCount;
  const scaledMonthly = scaledDaily * 24;
  const scaledAnnual = scaledDaily * 288;

  return (
    <div id="business-opportunity-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Commercial Venture & Investment Framework"
        title="TRIUMVIRATE ADDED MINERAL WATER — Project Overview & Investment"
        subtitle="A modern, scalable and profitable business opportunity in the growing packaged water and carbonated beverage industry with state-of-the-art automated production technology."
        breadcrumbs={[
          { label: 'Business Opportunity' }
        ]}
        // badgeText={`Total Investment: ${PROJECT_INVESTMENT_DATA.totalInvestment} • 100% Buy Back Guarantee`}
        primaryAction={{ label: 'Request Full Project DPR', path: '/contact', variant: 'gold' }}
        secondaryAction={{ label: 'Explore Dealership Network', path: '/dealership' }}
        // image="https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=900&q=80"
        image={InvestmentImg}
        imageAlt="Triumvirate Added Mineral Water Commercial Bottling Facility"
      />

      {/* 2. PROJECT INVESTMENT BOARD (₹10.10 CRORE BLUEPRINT) */}
      <section className="section" id="project-investment-blueprint">
        <div className="container">
          <SectionHeading
            eyebrow="Commercial Bottling Project"
            title="Comprehensive Project Overview & Financial Architecture"
            description="Pure Water. Pure Trust. A turnkey manufacturing setup covering land, infrastructure, high-tech automated machinery, distribution fleet, and working capital."
            center={true}
          />

          <div className="project-investment-board">
            {/* Top Board Header */}
            <div className="investment-board-header">
              <div className="investment-header-left">
                <span className="eyebrow gold">Commercial Manufacturing Setup</span>
                <h3>{PROJECT_INVESTMENT_DATA.title}</h3>
                <p>{PROJECT_INVESTMENT_DATA.tagline}</p>
              </div>
              <div className="investment-total-badge">
                <div className="investment-total-label">Total Project Investment</div>
                <div className="investment-total-val">{PROJECT_INVESTMENT_DATA.totalInvestment}</div>
              </div>
            </div>

            {/* Gold Ribbon: 100% Buy Back Guarantee */}
            <div className="buyback-guarantee-ribbon">
              <ShieldCheck size={20} />
              <span>{PROJECT_INVESTMENT_DATA.buyBackGuarantee} • Fully Secured Commercial Venture</span>
            </div>

            {/* Board Body: Left Breakup Table, Right Capacity & Earnings */}
            <div className="investment-board-body">

              {/* Left Column: Investment Breakup Table */}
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

              {/* Right Column: Capacity & Estimated Earnings */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* 2. Production Capacity (8 Hours / Day) */}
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

                {/* 3. Estimated Earnings (Per Day) */}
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

            {/* 4. Business Projections Timeline */}
            <div style={{ padding: '0 40px 32px', background: '#FAFAF8' }}>
              <div style={{ fontWeight: 800, color: 'var(--c-forest)', marginBottom: '8px', fontSize: '1rem' }}>
                4. Projected Business Revenue Timeline:
              </div>
              <div className="projection-3col-grid">
                <div className="proj-kpi-card">
                  <div className="proj-kpi-label">Daily Earnings (8h Shift)</div>
                  <div className="proj-kpi-val">{PROJECT_INVESTMENT_DATA.businessProjection.daily}</div>
                  <div className="proj-kpi-sub">Across water, soda & jar lines</div>
                </div>
                <div className="proj-kpi-card">
                  <div className="proj-kpi-label">Monthly Gross (24 Working Days)</div>
                  <div className="proj-kpi-val" style={{ color: 'var(--c-gold-dark)' }}>{PROJECT_INVESTMENT_DATA.businessProjection.monthly24Days}</div>
                  <div className="proj-kpi-sub">Predictable liquidity cycle</div>
                </div>
                <div className="proj-kpi-card">
                  <div className="proj-kpi-label">Annual Projected Turnover</div>
                  <div className="proj-kpi-val" style={{ color: 'var(--c-forest)' }}>{PROJECT_INVESTMENT_DATA.businessProjection.annual}</div>
                  <div className="proj-kpi-sub">High ROI long-term asset</div>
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
                  <span>Inquire with Directors</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. WHY INVEST IN THIS PROJECT */}
      <section className="section section-alt" id="why-invest">
        <div className="container">
          <SectionHeading
            eyebrow="Key Strategic Advantages"
            title="Why Invest in the Triumvirate Bottling Project?"
            description="Robust macro-economic drivers and risk-mitigated manufacturing infrastructure create a compelling commercial proposition."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '36px' }}>
            {PROJECT_INVESTMENT_DATA.whyInvest.map((reason, idx) => (
              <div key={idx} className="editorial-card">
                <div className="card-num">0{idx + 1}</div>
                <h4 style={{ color: 'var(--c-forest)', fontSize: '1.15rem', marginBottom: '8px' }}>Strategic Pillar 0{idx + 1}</h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--c-text-main)', lineHeight: 1.55 }}>
                  {reason}
                </p>
              </div>
            ))}
            <div className="editorial-card" style={{ background: 'var(--c-forest)', color: '#FFFFFF' }}>
              <div className="card-num" style={{ color: 'var(--c-gold)' }}>06</div>
              <h4 style={{ color: 'var(--c-gold)', fontSize: '1.15rem', marginBottom: '8px' }}>100% Buy Back Security</h4>
              <p style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.55 }}>
                Secured output agreement and structured off-take channels provide strong cash flow resilience from day one of commercial bottling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCTION SCALABILITY SIMULATOR */}
      <section className="section" id="scalability-simulator">
        <div className="container">
          <div className="dealership-calculator-card">
            <div className="calc-grid">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Calculator size={20} color="var(--c-forest)" />
                  <span className="eyebrow">Shift Expansion Simulator</span>
                </div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '14px' }}>Multi-Shift Operational Capacity</h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--c-text-muted)', marginBottom: '24px' }}>
                  The ₹6.00 Crore automated machinery line is engineered for multi-shift scaling. Adjust shifts to simulate 16-hour or 24-hour peak summer production runs.
                </p>

                <div className="calc-slider-group">
                  <div className="calc-label-row">
                    <span className="calc-label-text">Operating Shifts:</span>
                    <span className="calc-current-val">{shiftCount} Shift{shiftCount > 1 ? 's' : ''} ({shiftCount * 8} Hours / Day)</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="3"
                    step="1"
                    value={shiftCount}
                    onChange={(e) => setShiftCount(Number(e.target.value))}
                    className="calc-slider"
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--c-text-muted)', marginTop: '4px' }}>
                    <span>1 Shift (8h Standard)</span>
                    <span>2 Shifts (16h Double)</span>
                    <span>3 Shifts (24h Peak Continuous)</span>
                  </div>
                </div>

                <div style={{ fontSize: '0.82rem', color: 'var(--c-text-muted)' }}>
                  * Capacity includes 4,500 boxes soda, 450 boxes water, and 2,000 bulk jars per 8h baseline shift.
                </div>
              </div>

              <div className="calc-output-box">
                <div className="calc-output-label">Projected Daily Gross Output</div>
                <div className="calc-output-num">₹{scaledDaily.toLocaleString('en-IN')}</div>

                <div className="calc-breakdown-row">
                  <span>Monthly Revenue (24 Days)</span>
                  <strong style={{ color: '#FFFFFF' }}>₹{scaledMonthly.toLocaleString('en-IN')}</strong>
                </div>
                <div className="calc-breakdown-row">
                  <span>Annual Revenue Projection</span>
                  <strong style={{ color: 'var(--c-gold)' }}>₹{scaledAnnual.toLocaleString('en-IN')}</strong>
                </div>

                <Link to="/contact" className="btn btn-gold btn-block" style={{ marginTop: '8px' }}>
                  <span>Request In-Person Presentation</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

          <div className="disclaimer-box" style={{ marginTop: '36px' }}>
            <strong>Statutory Investment Notice:</strong> The Detailed Project Report (DPR), financial projections, capacity data, and technical specifications are curated by TRIUMVIRATE MARKETING LLP. Formal investor discussions, statutory approvals, and off-take contracts are executed through registered corporate agreements at our Thrissur office.
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <CTASection
        title="Ready to Discuss the Triumvirate Bottling Investment Opportunity?"
        subtitle="Schedule a formal meeting with the partners of TRIUMVIRATE MARKETING LLP in Thrissur, Kerala."
        primaryBtnText="Connect with Management"
        primaryBtnLink="/contact"
        secondaryBtnText="Explore Dealership Network"
        secondaryBtnLink="/dealership"
      />
    </div>
  );
}
