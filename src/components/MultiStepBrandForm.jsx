import React, { useState } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  CheckCircle2, 
  ShieldCheck, 
  Send,
  Droplet,
  Layers,
  Sparkles,
  MapPin,
  Briefcase,
  Truck
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function MultiStepBrandForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  const [formData, setFormData] = useState({
    // Step 1: Personal Details
    fullName: '',
    phone: '',
    email: '',
    currentOccupation: 'Business Owner',
    
    // Step 2: Location
    targetState: 'Kerala',
    targetDistrict: '',
    territoryType: 'District-wide distribution',
    
    // Step 3: Business Model & Readiness
    businessReadiness: 'Actively planning within 3 months',
    investmentTier: '₹5 Lakhs – ₹15 Lakhs (Turnkey Brand Launch)',
    timeline: 'Within 60 - 90 days',
    
    // Step 4: Product Selection
    products: ['Packaged Drinking Water (500ml & 1L)'],
    
    // Step 5: Brand Services Needed
    brandServices: ['Complete Brand Naming & Logo Design', 'Label & Packaging Engineering'],
    
    // Step 6: Distribution Setup
    distributionStrategy: 'Appoint local grocery & retail dealers',
    targetChannels: ['General Kirana / Retail Stores', 'Restaurants / HoReCa'],
    
    // Step 7: Notes & Review
    additionalNotes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleToggleProduct = (productName) => {
    setFormData(prev => {
      const exists = prev.products.includes(productName);
      if (exists) {
        return { ...prev, products: prev.products.filter(p => p !== productName) };
      } else {
        return { ...prev, products: [...prev.products, productName] };
      }
    });
  };

  const handleToggleService = (serviceName) => {
    setFormData(prev => {
      const exists = prev.brandServices.includes(serviceName);
      if (exists) {
        return { ...prev, brandServices: prev.brandServices.filter(s => s !== serviceName) };
      } else {
        return { ...prev, brandServices: [...prev.brandServices, serviceName] };
      }
    });
  };

  const handleToggleChannel = (channelName) => {
    setFormData(prev => {
      const exists = prev.targetChannels.includes(channelName);
      if (exists) {
        return { ...prev, targetChannels: prev.targetChannels.filter(c => c !== channelName) };
      } else {
        return { ...prev, targetChannels: [...prev.targetChannels, channelName] };
      }
    });
  };

  const nextStep = () => {
    if (currentStep === 1) {
      if (!formData.fullName || !formData.phone || !formData.email) {
        alert('Please provide your name, phone number, and email address.');
        return;
      }
    }
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 350, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 750);
  };

  if (submitted) {
    return (
      <div className="wizard-container" style={{ padding: '60px 40px', textAlign: 'center' }}>
        <div style={{ width: '64px', height: '64px', background: 'var(--c-forest)', color: 'var(--c-gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px auto' }}>
          <CheckCircle2 size={36} />
        </div>
        <span className="eyebrow gold">Application Initialized</span>
        <h2>Your Brand Launch Blueprint Request Has Been Received</h2>
        <p style={{ maxWidth: '640px', margin: '14px auto 30px auto', fontSize: '1.05rem' }}>
          Thank you, <strong>{formData.fullName}</strong>. Your project outline for <strong>{formData.targetDistrict || formData.targetState}</strong> has been logged with Triumvirate Marketing LLP. Our senior incubation coordinator will review your product and packaging preferences and contact you via <strong>{formData.phone}</strong>.
        </p>

        <div style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)', padding: '24px', maxWidth: '600px', margin: '0 auto 30px auto', textAlign: 'left' }}>
          <h4 style={{ color: 'var(--c-forest)', marginBottom: '10px' }}>Summary of Application</h4>
          <p style={{ fontSize: '0.88rem', margin: '4px 0' }}><strong>Contact:</strong> {formData.fullName} ({formData.phone})</p>
          <p style={{ fontSize: '0.88rem', margin: '4px 0' }}><strong>Target Market:</strong> {formData.targetDistrict}, {formData.targetState}</p>
          <p style={{ fontSize: '0.88rem', margin: '4px 0' }}><strong>Products:</strong> {formData.products.join(', ') || 'Drinking Water'}</p>
          <p style={{ fontSize: '0.88rem', margin: '4px 0' }}><strong>Timeline:</strong> {formData.timeline}</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
          <button onClick={() => { setSubmitted(false); setCurrentStep(1); }} className="btn btn-outline">
            Submit Another Project
          </button>
          <a href={`tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`} className="btn btn-primary">
            Call Office: {COMPANY_INFO.contact.primaryPhone}
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="wizard-container" id="brand-launch-wizard">
      {/* Wizard Header with Step Progress */}
      <div className="wizard-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span className="eyebrow gold" style={{ marginBottom: '4px' }}>Turnkey Launch Program</span>
            <h3 style={{ color: '#FFFFFF', margin: 0 }}>Start Your Water Brand Application</h3>
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--c-gold)', fontWeight: 700 }}>
            Step {currentStep} of {totalSteps}
          </div>
        </div>

        <div className="wizard-progress-bar">
          {Array.from({ length: totalSteps }).map((_, idx) => {
            const stepNum = idx + 1;
            let statusClass = '';
            if (stepNum === currentStep) statusClass = 'active';
            if (stepNum < currentStep) statusClass = 'completed';
            return <div key={idx} className={`wizard-step-segment ${statusClass}`} />;
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="wizard-body">
          {/* STEP 1: Personal / Contact */}
          {currentStep === 1 && (
            <div>
              <div className="wizard-step-title">Step 1: Contact & Entrepreneur Profile</div>
              <div className="wizard-step-subtitle">
                Please provide your primary details so our brand coordination team can correspond with you directly.
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Full Name <span className="required">*</span></label>
                  <input 
                    type="text" 
                    name="fullName" 
                    value={formData.fullName} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Ramesh Varma" 
                    className="form-control" 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone / WhatsApp Number <span className="required">*</span></label>
                  <input 
                    type="tel" 
                    name="phone" 
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    placeholder="+91 98464 00000" 
                    className="form-control" 
                    required 
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Email Address <span className="required">*</span></label>
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email} 
                    onChange={handleInputChange} 
                    placeholder="ramesh@example.com" 
                    className="form-control" 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Current Background</label>
                  <select 
                    name="currentOccupation" 
                    value={formData.currentOccupation} 
                    onChange={handleInputChange} 
                    className="form-control"
                  >
                    <option value="Business Owner / Entrepreneur">Business Owner / Entrepreneur</option>
                    <option value="FMCG Distributor / Stockist">FMCG Distributor / Stockist</option>
                    <option value="Retail Store Owner">Retail Store Owner</option>
                    <option value="NRI / Returning Professional">NRI / Returning Professional</option>
                    <option value="Corporate Professional">Corporate Professional</option>
                    <option value="Investor">Private Investor</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Business Location */}
          {currentStep === 2 && (
            <div>
              <div className="wizard-step-title">Step 2: Target Geographic Market</div>
              <div className="wizard-step-subtitle">
                Define the primary state, district, and territory radius where your brand will be launched and distributed.
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Primary State</label>
                  <input 
                    type="text" 
                    name="targetState" 
                    value={formData.targetState} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Kerala / Tamil Nadu / Karnataka" 
                    className="form-control" 
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Target District / City <span className="required">*</span></label>
                  <input 
                    type="text" 
                    name="targetDistrict" 
                    value={formData.targetDistrict} 
                    onChange={handleInputChange} 
                    placeholder="e.g. Thrissur, Ernakulam, Kozhikode, Palakkad" 
                    className="form-control" 
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Territory Scope & Scope of Operation</label>
                <div className="wizard-selection-grid">
                  {[
                    { id: 'Local City / Taluk', desc: 'Focusing on single city & immediate suburbs (15-25km radius)' },
                    { id: 'District-wide distribution', desc: 'Complete district coverage with 15-30 dealer routes' },
                    { id: 'Multi-District / Regional Hub', desc: 'Regional supply across 3-4 adjoining districts' },
                    { id: 'Statewide FMCG Footprint', desc: 'High-scale institutional and statewide retail distribution' }
                  ].map((item) => (
                    <div 
                      key={item.id} 
                      className={`wizard-option-card ${formData.territoryType === item.id ? 'selected' : ''}`}
                      onClick={() => setFormData(p => ({ ...p, territoryType: item.id }))}
                    >
                      <div className="wizard-option-title">{item.id}</div>
                      <div className="wizard-option-desc">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Business Readiness & Timeline */}
          {currentStep === 3 && (
            <div>
              <div className="wizard-step-title">Step 3: Investment Scale & Launch Timeline</div>
              <div className="wizard-step-subtitle">
                Understanding your planned rollout velocity helps us allocate production slots and packaging cylinders accurately.
              </div>

              <div className="form-group">
                <label className="form-label">Target Launch Timeline</label>
                <div className="wizard-selection-grid">
                  {[
                    { id: 'Immediate (Within 30 - 45 days)', desc: 'Fast-track pilot launch with ready-to-fill formulations' },
                    { id: 'Within 60 - 90 days', desc: 'Standard turnkey timeline including custom label mould development' },
                    { id: '3 - 6 Months', desc: 'Strategic planning, funding allocation and route setup phase' },
                    { id: 'Exploratory Feasibility Study', desc: 'Evaluating market potential prior to capital commitment' }
                  ].map((item) => (
                    <div 
                      key={item.id} 
                      className={`wizard-option-card ${formData.timeline === item.id ? 'selected' : ''}`}
                      onClick={() => setFormData(p => ({ ...p, timeline: item.id }))}
                    >
                      <div className="wizard-option-title">{item.id}</div>
                      <div className="wizard-option-desc">{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group" style={{ marginTop: '20px' }}>
                <label className="form-label">Illustrative Project Budget / Working Capital Allocation</label>
                <select 
                  name="investmentTier" 
                  value={formData.investmentTier} 
                  onChange={handleInputChange} 
                  className="form-control"
                >
                  <option value="₹3 Lakhs – ₹7 Lakhs (Entry Pilot Batch)">₹3 Lakhs – ₹7 Lakhs (Entry Pilot Batch)</option>
                  <option value="₹7 Lakhs – ₹15 Lakhs (Standard District Brand Launch)">₹7 Lakhs – ₹15 Lakhs (Standard District Brand Launch)</option>
                  <option value="₹15 Lakhs – ₹35 Lakhs (Multi-SKU Expansion & Fleet Setup)">₹15 Lakhs – ₹35 Lakhs (Multi-SKU Expansion & Fleet Setup)</option>
                  <option value="₹35 Lakhs+ (Regional Scale & Institutional Supply)">₹35 Lakhs+ (Regional Scale & Institutional Supply)</option>
                </select>
                <div className="form-note">
                  * Budget allocations are illustrative and tailored based on chosen SKU quantities, packaging cylinders, and working capital inventory.
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Product Selection */}
          {currentStep === 4 && (
            <div>
              <div className="wizard-step-title">Step 4: Product Portfolio & SKU Mix</div>
              <div className="wizard-step-subtitle">
                Select one or more beverage formats you intend to launch under your brand name.
              </div>

              <div className="wizard-selection-grid">
                {[
                  { name: 'Packaged Drinking Water (250ml / 500ml / 1L)', desc: 'High-volume everyday retail bottles with multi-stage purification.' },
                  { name: 'Added Mineral Water (Premium PET / Glass)', desc: 'Enriched mineral formulation for executive dining and premium stores.' },
                  { name: 'Carbonated Club Soda (300ml / 600ml / 750ml)', desc: 'Crisp high-effervescence carbonated soda for retail & hospitality.' },
                  { name: '20L Bulk Water Jars', desc: 'Heavy-duty recurring delivery model for offices, institutions, and homes.' },
                  { name: 'Upcoming Sparkling / Alkaline Water', desc: 'Upcoming niche lines for upscale lifestyle and specialty distribution.' }
                ].map((item) => {
                  const selected = formData.products.includes(item.name);
                  return (
                    <div 
                      key={item.name} 
                      className={`wizard-option-card ${selected ? 'selected' : ''}`}
                      onClick={() => handleToggleProduct(item.name)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div className="wizard-option-title">{item.name}</div>
                        {selected && <CheckCircle2 size={18} color="var(--c-forest)" />}
                      </div>
                      <div className="wizard-option-desc">{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Brand & Creative Requirements */}
          {currentStep === 5 && (
            <div>
              <div className="wizard-step-title">Step 5: Brand Identity & Packaging Engineering</div>
              <div className="wizard-step-subtitle">
                Choose the design, compliance, and packaging coordination deliverables required from Triumvirate.
              </div>

              <div className="wizard-selection-grid">
                {[
                  { name: 'Brand Naming & Trademark Verification', desc: 'Bespoke brand name creation, search audit, and class checks.' },
                  { name: 'Logo & Visual Identity System', desc: 'Logomark, typography hierarchy, corporate colors, and visual manual.' },
                  { name: 'Label & Packaging Artworks', desc: 'Mechanical print-ready label files for BOPP or Shrink sleeves.' },
                  { name: 'Bottle Mould Selection & Preform Specs', desc: 'Optimizing container geometry, neck finish, and cap colorway.' },
                  { name: 'Regulatory & Mandatory Declarations', desc: 'FSSAI, BIS, barcode, and batch printing compliance checks.' }
                ].map((item) => {
                  const selected = formData.brandServices.includes(item.name);
                  return (
                    <div 
                      key={item.name} 
                      className={`wizard-option-card ${selected ? 'selected' : ''}`}
                      onClick={() => handleToggleService(item.name)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div className="wizard-option-title">{item.name}</div>
                        {selected && <CheckCircle2 size={18} color="var(--c-forest)" />}
                      </div>
                      <div className="wizard-option-desc">{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 6: Distribution & Go-to-Market */}
          {currentStep === 6 && (
            <div>
              <div className="wizard-step-title">Step 6: Route-to-Market & Sales Channels</div>
              <div className="wizard-step-subtitle">
                Identify the primary retail channels you wish to penetrate with your brand.
              </div>

              <div className="wizard-selection-grid">
                {[
                  { name: 'General Kirana / Neighborhood Retail Stores', desc: 'Everyday high-frequency impulse purchase points.' },
                  { name: 'Supermarkets & Modern Trade Outlets', desc: 'Multi-pack family bundles and premium shelf placement.' },
                  { name: 'Hotels, Restaurants & Banquet Venues (HoReCa)', desc: 'High-volume recurring dining and event supply.' },
                  { name: 'Corporate Offices & IT Campuses', desc: 'Institutional bulk jars and branded 500ml boardroom bottles.' },
                  { name: 'Highway Eateries & Transit Hubs', desc: 'High-margin fast chilled hydration grab-and-go points.' }
                ].map((item) => {
                  const selected = formData.targetChannels.includes(item.name);
                  return (
                    <div 
                      key={item.name} 
                      className={`wizard-option-card ${selected ? 'selected' : ''}`}
                      onClick={() => handleToggleChannel(item.name)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div className="wizard-option-title">{item.name}</div>
                        {selected && <CheckCircle2 size={18} color="var(--c-forest)" />}
                      </div>
                      <div className="wizard-option-desc">{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 7: Review & Submission */}
          {currentStep === 7 && (
            <div>
              <div className="wizard-step-title">Step 7: Final Review & Consultation Submission</div>
              <div className="wizard-step-subtitle">
                Please verify your details below before transmitting your application to Triumvirate Marketing LLP.
              </div>

              <div style={{ background: 'var(--c-bg)', border: '1px solid var(--c-border)', padding: '24px', marginBottom: '24px' }}>
                <div className="form-grid-2" style={{ marginBottom: '12px' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--c-text-muted)', fontWeight: 700 }}>Entrepreneur</span>
                    <p style={{ fontWeight: 700, color: 'var(--c-forest)' }}>{formData.fullName} ({formData.phone})</p>
                    <p style={{ fontSize: '0.85rem' }}>{formData.email}</p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--c-text-muted)', fontWeight: 700 }}>Target Market</span>
                    <p style={{ fontWeight: 700, color: 'var(--c-forest)' }}>{formData.targetDistrict}, {formData.targetState}</p>
                    <p style={{ fontSize: '0.85rem' }}>{formData.territoryType}</p>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--c-border-light)', paddingTop: '12px', marginTop: '12px' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--c-text-muted)', fontWeight: 700 }}>Selected Product Categories:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                    {formData.products.map((p, i) => (
                      <span key={i} className="deliverable-pill" style={{ background: '#FFFFFF' }}>{p}</span>
                    ))}
                  </div>
                </div>

                <div style={{ borderTop: '1px solid var(--c-border-light)', paddingTop: '12px', marginTop: '12px' }}>
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--c-text-muted)', fontWeight: 700 }}>Required Services:</span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                    {formData.brandServices.map((s, i) => (
                      <span key={i} className="deliverable-pill" style={{ background: '#FFFFFF' }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Additional Project Details / Specific Questions</label>
                <textarea 
                  name="additionalNotes" 
                  value={formData.additionalNotes} 
                  onChange={handleInputChange} 
                  placeholder="Mention any existing brand ideas, specific plant locations, or target launch requirements..."
                  className="form-control"
                />
              </div>

              <div className="disclaimer-box">
                <strong>Corporate Assurance:</strong> All project discussions, brand concepts, and territory blueprints shared with TRIUMVIRATE MARKETING LLP are held under strict commercial confidentiality.
              </div>
            </div>
          )}
        </div>

        {/* Wizard Footer Controls */}
        <div className="wizard-footer">
          {currentStep > 1 ? (
            <button 
              type="button" 
              onClick={prevStep} 
              className="btn btn-outline"
            >
              <ArrowLeft size={16} />
              <span>Back</span>
            </button>
          ) : <div />}

          {currentStep < totalSteps ? (
            <button 
              type="button" 
              onClick={nextStep} 
              className="btn btn-primary"
            >
              <span>Continue to Step {currentStep + 1}</span>
              <ArrowRight size={16} className="btn-icon" />
            </button>
          ) : (
            <button 
              type="submit" 
              className="btn btn-gold"
              disabled={loading}
            >
              <span>{loading ? "Submitting Application..." : "Submit Brand Launch Blueprint"}</span>
              <Send size={16} className="btn-icon" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
