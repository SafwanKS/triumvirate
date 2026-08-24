import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Building2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Globe2,
  FileText
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import AnimatedSection from '../components/AnimatedSection';
import { COMPANY_INFO } from '../data/companyData';

import ContactImg from '../../assets/contact-us.avif'

export default function Contact() {
  return (
    <div id="contact-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Corporate Communications"
        title="Contact Triumvirate Marketing LLP."
        subtitle="Connect with our corporate office in Thrissur, Kerala for turnkey water brand incubation, commercial dealership allocations, project investments, or bulk hospitality supply."
        breadcrumbs={[
          { label: 'Contact Us' }
        ]}
        // badgeText={`LLPIN: ${COMPANY_INFO.llpin}`}
        primaryAction={{ label: 'WhatsApp Us Directly', path: `https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Triumvirate%20Marketing%20LLP,%20I%20would%20like%20to%20inquire%20about%20your%20services.`, variant: 'gold' }}
        secondaryAction={{ label: 'Start Your Brand Wizard', path: '/start-your-brand' }}
        // image="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80"
        image={ContactImg}
        imageAlt="Triumvirate Marketing LLP Corporate Office"
      />

      {/* 2. CONTACT DETAILS & FORM */}
      <AnimatedSection as="section" className="section" id="contact-grid" direction="up" duration={0.65}>
        <div className="container">
          <div className="grid-asymmetric-left">
            {/* Office Credentials & Channels */}
            <div>
              <span className="eyebrow">Direct Touchpoints</span>
              <h2>Corporate Registry & Office</h2>
              <p style={{ marginTop: '12px', color: 'var(--c-text-muted)', fontSize: '0.94rem' }}>
                Our leadership and commercial management team is available for scheduled in-person consultations in Thrissur, telephone discussions, and digital project scoping.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
                {/* Address Card */}
                <div className="editorial-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div style={{ color: 'var(--c-forest)', flexShrink: 0, marginTop: '4px' }}>
                      <MapPin size={22} />
                    </div>
                    <div>
                      <strong style={{ color: 'var(--c-forest)', fontSize: '1rem', display: 'block', marginBottom: '4px' }}>Registered Office</strong>
                      <p style={{ fontSize: '0.9rem', color: 'var(--c-text-main)', lineHeight: 1.5 }}>
                        <strong>{COMPANY_INFO.name}</strong><br />
                        {COMPANY_INFO.address.line1}, {COMPANY_INFO.address.landmark}<br />
                        {COMPANY_INFO.address.city}, {COMPANY_INFO.address.state} – {COMPANY_INFO.address.pincode}, India.
                      </p>
                      <span style={{ fontSize: '0.8rem', color: 'var(--c-text-muted)', display: 'block', marginTop: '6px' }}>
                        LLPIN: {COMPANY_INFO.llpin}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Telephone Card */}
                <div className="editorial-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div style={{ color: 'var(--c-forest)', flexShrink: 0, marginTop: '4px' }}>
                      <PhoneCall size={22} />
                    </div>
                    <div>
                      <strong style={{ color: 'var(--c-forest)', fontSize: '1rem', display: 'block', marginBottom: '4px' }}>Hotlines & Direct Inquiries</strong>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.92rem' }}>
                        <a href="tel:+919947531100" style={{ color: 'var(--c-forest)', fontWeight: 700 }}>
                          +91 99475 31100
                        </a>
                        <a href="tel:+919846442012" style={{ color: 'var(--c-forest)', fontWeight: 700 }}>
                          +91 98464 42012
                        </a>
                      </div>
                      <div style={{ marginTop: '10px' }}>
                        <a
                          href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Triumvirate%20Marketing%20LLP,%20I%20would%20like%20to%20inquire%20about%20your%20services.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="badge badge-gold"
                          style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                          <MessageSquare size={12} />
                          <span>WhatsApp Business Direct</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Email Card */}
                <div className="editorial-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div style={{ color: 'var(--c-forest)', flexShrink: 0, marginTop: '4px' }}>
                      <Mail size={22} />
                    </div>
                    <div>
                      <strong style={{ color: 'var(--c-forest)', fontSize: '1rem', display: 'block', marginBottom: '4px' }}>Email Communications</strong>
                      <p style={{ fontSize: '0.9rem', color: 'var(--c-text-main)' }}>
                        <a href={`mailto:${COMPANY_INFO.contact.email}`} style={{ color: 'var(--c-forest)', textDecoration: 'underline' }}>
                          {COMPANY_INFO.contact.email}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hours Card */}
                <div className="editorial-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                    <div style={{ color: 'var(--c-forest)', flexShrink: 0, marginTop: '4px' }}>
                      <Clock size={22} />
                    </div>
                    <div>
                      <strong style={{ color: 'var(--c-forest)', fontSize: '1rem', display: 'block', marginBottom: '4px' }}>Operating Hours</strong>
                      <p style={{ fontSize: '0.88rem', color: 'var(--c-text-muted)' }}>
                        Monday – Saturday: 9:00 AM – 6:30 PM IST<br />
                        Sunday: Closed for routine distribution dispatch
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Form Card */}
            <div className="editorial-card" style={{ background: 'var(--c-surface)', border: '1px solid var(--c-border)' }}>
              <span className="eyebrow gold">Electronic Enquiry</span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '6px', color: 'var(--c-forest)' }}>Send a Direct Business Message</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-muted)', marginBottom: '20px' }}>
                Select your inquiry stream below to ensure your message is routed to the designated project partner.
              </p>

              <ContactForm defaultSubject="Commercial Dealership Enquiry" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. GOOGLE MAPS / REGIONAL REACH STRIP */}
      <AnimatedSection as="section" className="section section-alt" id="regional-presence" direction="up" duration={0.65}>
        <div className="container">
          <SectionHeading
            eyebrow="Distribution Reach"
            title="Strategic Operational Base in Central Kerala"
            description="Our headquarters in Thrissur provides immediate logistics connectivity across national highways, serving all 14 districts of Kerala and neighboring Southern states."
            center={true}
          />

          <div className="grid-3" style={{ marginTop: '32px' }}>
            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>Kerala Central Corridor</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-muted)' }}>
                Direct factory-to-depot transit lines spanning Thrissur, Ernakulam (Kochi), Palakkad, and Malappuram districts.
              </p>
            </div>

            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>North Kerala Logistics</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-muted)' }}>
                Dedicated distributor supply routes connecting Kozhikode, Kannur, Wayanad, and Kasaragod retail networks.
              </p>
            </div>

            <div className="editorial-card">
              <h4 style={{ color: 'var(--c-forest)', marginBottom: '8px' }}>South Kerala & Interstate</h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--c-text-muted)' }}>
                Scheduled commercial logistics pipelines serving Kottayam, Alappuzha, Kollam, Thiruvananthapuram, and Tamil Nadu border hubs.
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
