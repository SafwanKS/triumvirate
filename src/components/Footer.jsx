import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
  Droplet,
  Compass
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

import Logo from '../../assets/logo.png'

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" id="main-footer">
      <div className="container footer-top-grid">
        {/* Brand Information */}
        <div className="footer-brand">
          <div className="brand-logo">
            <div className="brand-emblem"><img src={Logo} alt="Logo" /></div>
            <div className="brand-text">
              <span className="brand-name">TRIUMVIRATE</span>
              {/* <span className="brand-tagline" style={{ color: 'var(--c-gold)' }}>MARKETING LLP</span> */}
            </div>
          </div>
          <p className="footer-brand-desc">
            Building, launching, and scaling consumer beverage brands through end-to-end business solutions, turnkey product coordination, and route-to-market distribution.
          </p>
          <div style={{ marginTop: '6px' }}>
            <span className="footer-llpin-badge">
              <ShieldCheck size={14} />
              <span>LLPIN: {COMPANY_INFO.llpin}</span>
            </span>
          </div>
        </div>

        {/* Column 1: Solutions */}
        <div>
          <h4 className="footer-col-title">Turnkey Solutions</h4>
          <div className="footer-links">
            <Link to="/solutions" className="footer-link">Solutions Overview</Link>
            <Link to="/solutions/brand-launch" className="footer-link">Brand Launch Model</Link>
            <Link to="/solutions/brand-development" className="footer-link">Brand Development</Link>
            <Link to="/solutions/product-development" className="footer-link">Product & Packaging</Link>
            <Link to="/solutions/marketing-sales" className="footer-link">Marketing & Sales</Link>
            <Link to="/distribution" className="footer-link">Distribution Support</Link>
          </div>
        </div>

        {/* Column 2: Products */}
        <div>
          <h4 className="footer-col-title">Beverage Portfolio</h4>
          <div className="footer-links">
            <Link to="/products/drinking-water" className="footer-link">Packaged Drinking Water</Link>
            <Link to="/products/added-mineral-water" className="footer-link">Added Mineral Water</Link>
            <Link to="/products/soda" className="footer-link">Carbonated Club Soda</Link>
            <Link to="/products/20l-water-jars" className="footer-link">20L Water Jars</Link>
            <Link to="/products/sparkling-water" className="footer-link">
              Sparkling Water <span style={{ fontSize: '0.7rem', color: 'var(--c-gold)' }}>(Soon)</span>
            </Link>
            <Link to="/products/alkaline-water" className="footer-link">
              Alkaline Water <span style={{ fontSize: '0.7rem', color: 'var(--c-gold)' }}>(Soon)</span>
            </Link>
          </div>
        </div>

        {/* Column 3: Business & Partnerships */}
        <div>
          <h4 className="footer-col-title">Opportunities</h4>
          <div className="footer-links">
            <Link to="/start-your-brand" className="footer-link">Start Your Water Brand</Link>
            <Link to="/business-opportunity" className="footer-link">Business Opportunity</Link>
            <Link to="/dealership" className="footer-link">Territory Dealership</Link>
            <Link to="/distributor" className="footer-link">Distributor Network</Link>
            <Link to="/resources" className="footer-link">Resources & Insights</Link>
            <Link to="/faq" className="footer-link">Frequently Asked Questions</Link>
          </div>
        </div>

        {/* Column 4: Registered Office & Contact */}
        <div>
          <h4 className="footer-col-title">Registered Office</h4>
          <div className="footer-contact-list">
            <div className="footer-contact-item">
              <MapPin size={18} />
              <span>
                {COMPANY_INFO.address.line1},<br />
                {COMPANY_INFO.address.landmark},<br />
                {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} – {COMPANY_INFO.address.pincode}, India.
              </span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} />
              <div>
                {/* <a href={`tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`} style={{ display: 'block' }}>
                  {COMPANY_INFO.contact.primaryPhone}
                </a> */}
                <a href={`tel:${COMPANY_INFO.contact.secondaryPhone.replace(/\s+/g, '')}`} style={{ display: 'block', marginTop: '2px' }}>
                  {COMPANY_INFO.contact.secondaryPhone}
                </a>
              </div>
            </div>
            <div className="footer-contact-item">
              <Mail size={16} />
              <a href={`mailto:${COMPANY_INFO.contact.email}`}>
                {COMPANY_INFO.contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Legal & Regulatory Disclaimer Bar */}
      <div className="footer-legal-bar">
        <div className="container footer-legal-inner">
          <div>
            © {currentYear} {COMPANY_INFO.name}. All Rights Reserved. Developed by Safwan.
          </div>
          <div className="footer-bottom-links">
            <Link to="/about">About Us</Link>
            <span>•</span>
            <Link to="/manufacturer">Manufacturer</Link>
            <span>•</span>
            <Link to="/faq">Compliance & FAQ</Link>
            <span>•</span>
            <Link to="/contact">Contact Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
