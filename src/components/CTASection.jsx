import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Mail, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import AnimatedSection, { StaggerContainer, AnimatedItem } from './AnimatedSection';

export default function CTASection({
  title = "Ready to Launch Your Packaged Drinking Water Brand?",
  subtitle = "Partner with Triumvirate Marketing LLP for end-to-end turnkey launch execution, packaging engineering, bottling coordination, and route-to-market distribution.",
  primaryBtnText = "Start Your Water Brand",
  primaryBtnLink = "/start-your-brand",
  secondaryBtnText = "Schedule Consultation",
  secondaryBtnLink = "/contact",
  variant = "dark",
  id = "cta-section"
}) {
  return (
    <AnimatedSection
      as="section"
      direction="up"
      duration={0.65}
      className={`cta-banner ${variant === 'forest' ? 'cta-banner-forest' : ''}`}
      id={id}
    >
      <StaggerContainer as="div" className="container cta-banner-inner" stagger={0.12} delay={0.1}>
        <AnimatedItem as="div">
          <span className="eyebrow gold">Direct Business Incubation</span>
          <h2>{title}</h2>
          <p>{subtitle}</p>

          <div className="cta-contact-strip">
            <div className="cta-contact-item">
              <Phone size={16} />
              <span>{COMPANY_INFO.contact.secondaryPhone}</span>
            </div>
            <div className="cta-contact-item">
              <Mail size={16} />
              <span>{COMPANY_INFO.contact.email}</span>
            </div>
          </div>
        </AnimatedItem>

        <AnimatedItem as="div" className="cta-banner-actions">
          <Link to={primaryBtnLink} className="btn btn-gold btn-lg">
            <span>{primaryBtnText}</span>
            <ArrowRight size={18} className="btn-icon" />
          </Link>
          <Link to={secondaryBtnLink} className="btn btn-outline-white btn-lg">
            <span>{secondaryBtnText}</span>
          </Link>
          <div style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '6px', textAlign: 'center' }}>
            Direct coordination from Arattupuzha, Thrissur, Kerala
          </div>
        </AnimatedItem>
      </StaggerContainer>
    </AnimatedSection>
  );
}
