import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function ContactForm({ defaultInterest = "General Business Enquiry" }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    location: '',
    businessType: 'New Entrepreneur / Startup',
    interestedIn: defaultInterest,
    estimatedRequirement: 'Packaged Drinking Water (250ml - 1L)',
    message: ''
  });

  const [status, setStatus] = useState({ submitted: false, error: false, message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) {
      setStatus({ submitted: false, error: true, message: 'Please complete all required fields (Name, Phone, and Email).' });
      return;
    }

    setLoading(true);
    // Simulate direct corporate form dispatch
    setTimeout(() => {
      setLoading(false);
      setStatus({ 
        submitted: true, 
        error: false, 
        message: 'Thank you. Your consultation request has been submitted directly to Triumvirate Marketing LLP. Our business development team will contact you within 24 business hours.' 
      });
      setFormData({
        name: '',
        company: '',
        phone: '',
        email: '',
        location: '',
        businessType: 'New Entrepreneur / Startup',
        interestedIn: defaultInterest,
        estimatedRequirement: 'Packaged Drinking Water (250ml - 1L)',
        message: ''
      });
    }, 600);
  };

  return (
    <div className="editorial-card" id="corporate-contact-form-container" style={{ background: '#FFFFFF' }}>
      <span className="eyebrow">Direct Consultation</span>
      <h3 style={{ marginBottom: '8px' }}>Send a Business Enquiry</h3>
      <p style={{ marginBottom: '24px', fontSize: '0.92rem' }}>
        Connect with our corporate office in Arattupuzha, Thrissur for turnkey brand launch, contract packaging, or territory distribution inquiries.
      </p>

      {status.submitted && (
        <div className="form-alert success">
          <CheckCircle2 size={20} />
          <div>
            <strong>Enquiry Successfully Received</strong>
            <p style={{ fontSize: '0.85rem', marginTop: '2px' }}>{status.message}</p>
          </div>
        </div>
      )}

      {status.error && (
        <div className="form-alert error">
          <AlertCircle size={20} />
          <div>
            <strong>Incomplete Form Submission</strong>
            <p style={{ fontSize: '0.85rem', marginTop: '2px' }}>{status.message}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Full Name <span className="required">*</span></label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="e.g. Rajesh Menon"
              className="form-control"
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Company / Venture Name</label>
            <input 
              type="text" 
              name="company" 
              value={formData.company} 
              onChange={handleChange} 
              placeholder="e.g. Menon Beverages (or Proposed)"
              className="form-control" 
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Phone Number <span className="required">*</span></label>
            <input 
              type="tel" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              placeholder="+91 98765 43210"
              className="form-control"
              required 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address <span className="required">*</span></label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="name@example.com"
              className="form-control"
              required 
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Target Location / District</label>
            <input 
              type="text" 
              name="location" 
              value={formData.location} 
              onChange={handleChange} 
              placeholder="e.g. Thrissur / Ernakulam / Palakkad"
              className="form-control" 
            />
          </div>

          <div className="form-group">
            <label className="form-label">Business Background</label>
            <select 
              name="businessType" 
              value={formData.businessType} 
              onChange={handleChange} 
              className="form-control"
            >
              <option value="New Entrepreneur / Startup">New Entrepreneur / Startup</option>
              <option value="Existing FMCG Distributor">Existing FMCG Distributor</option>
              <option value="Retailer / Supermarket Owner">Retailer / Supermarket Owner</option>
              <option value="Hospitality / HoReCa Partner">Hospitality / HoReCa Partner</option>
              <option value="Investor / Business Group">Investor / Business Group</option>
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Interested In</label>
            <select 
              name="interestedIn" 
              value={formData.interestedIn} 
              onChange={handleChange} 
              className="form-control"
            >
              <option value="Start Your Own Water Brand">Start Your Own Water Brand (Turnkey)</option>
              <option value="Dealership Opportunity">Dealership / Stockist Partnership</option>
              <option value="Distributor Network">Distributor Network Application</option>
              <option value="Contract Packaging & Bottling">Contract Packaging & Bottling</option>
              <option value="Bulk 20L Water Jar Supply">Bulk 20L Water Jar Supply</option>
              <option value="General Corporate Enquiry">General Corporate Enquiry</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Primary Product Focus</label>
            <select 
              name="estimatedRequirement" 
              value={formData.estimatedRequirement} 
              onChange={handleChange} 
              className="form-control"
            >
              <option value="Packaged Drinking Water (250ml - 1L)">Packaged Drinking Water (250ml - 1L)</option>
              <option value="Added Mineral Water">Added Mineral Water</option>
              <option value="Carbonated Club Soda">Carbonated Club Soda</option>
              <option value="20L Bulk Water Jars">20L Bulk Water Jars</option>
              <option value="Upcoming Sparkling / Alkaline Water">Upcoming Sparkling / Alkaline Water</option>
              <option value="Complete Multi-Product Portfolio">Complete Multi-Product Portfolio</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Project Details / Message</label>
          <textarea 
            name="message" 
            value={formData.message} 
            onChange={handleChange} 
            placeholder="Share specific details regarding your proposed timeline, target market, or queries..."
            className="form-control"
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary btn-block"
          disabled={loading}
        >
          <span>{loading ? "Transmitting..." : "Submit Business Enquiry"}</span>
          <Send size={16} className="btn-icon" />
        </button>

        <div className="form-note" style={{ textAlign: 'center', marginTop: '12px' }}>
          By submitting, you agree to direct confidential communication from TRIUMVIRATE MARKETING LLP.
        </div>
      </form>
    </div>
  );
}
