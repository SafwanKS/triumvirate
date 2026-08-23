import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  ArrowRight,
  Droplets,
  Layers,
  Sparkles,
  Award,
  ShieldCheck
} from 'lucide-react';
import { COMPANY_INFO, NAVIGATION_LINKS } from '../data/companyData';
import logoImg from '../../assets/logo.png';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenSubmenu(null);
  }, [location.pathname]);

  const toggleSubmenu = (label) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  return (
    <>
      {/* Top Corporate Contact Bar */}
      {/* <div className="top-bar" id="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-badge">
            <span>LLPIN: {COMPANY_INFO.llpin}</span>
            <span style={{ margin: '0 8px', opacity: 0.4 }}>|</span>
            <span>Registered in Thrissur, Kerala</span>
          </div>
          <div className="top-bar-contact">
            <a href={`tel:${COMPANY_INFO.contact.primaryPhone.replace(/\s+/g, '')}`} className="top-bar-item">
              <Phone size={13} />
              <span>{COMPANY_INFO.contact.primaryPhone}</span>
            </a>
            <a href={`tel:${COMPANY_INFO.contact.secondaryPhone.replace(/\s+/g, '')}`} className="top-bar-item">
              <Phone size={13} />
              <span>{COMPANY_INFO.contact.secondaryPhone}</span>
            </a>
            <a href={`mailto:${COMPANY_INFO.contact.email}`} className="top-bar-item">
              <Mail size={13} />
              <span>{COMPANY_INFO.contact.email}</span>
            </a>
          </div>
        </div>
      </div> */}

      {/* Main Sticky Header */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="main-header">
        <div className="container header-inner">
          {/* Logo / Brand Name */}
          <Link to="/#" className="brand-logo" id="header-brand-logo">
            <div className="brand-emblem">
              <img src={logoImg} alt="Triumvirate logo" className="brand-logo-img" />
            </div>
            <div className="brand-text">
              <span className="brand-name">TRIUMVIRATE</span>
              {/* <span className="brand-tagline">MARKETING LLP</span> */}
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-menu" id="desktop-nav">
            {NAVIGATION_LINKS.map((link) => {
              if (link.children) {
                return (
                  <div key={link.label} className="nav-item">
                    <button
                      className={`nav-link has-dropdown ${location.pathname.startsWith(link.path) ? 'active' : ''}`}
                      aria-haspopup="true"
                    >
                      <span>{link.label}</span>
                      <ChevronDown size={14} />
                    </button>
                    <div className="dropdown-menu">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="dropdown-item"
                        >
                          <span className="dropdown-title">
                            {child.label}
                            {child.path.includes('sparkling') || child.path.includes('alkaline') ? (
                              <span style={{ fontSize: '0.65rem', padding: '1px 5px', background: '#FEF3C7', color: '#92400E', borderRadius: '3px' }}>
                                Soon
                              </span>
                            ) : null}
                          </span>
                          <span className="dropdown-desc">{child.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }
              return (
                <div key={link.label} className="nav-item">
                  <Link
                    to={link.path}
                    className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                  >
                    {link.label}
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Header Action Buttons */}
          <div className="header-actions">
            {/* <Link to="/contact" className="btn btn-outline btn-sm" id="header-talk-btn">
              Talk to Us
            </Link> */}
            {/* <Link to="/start-your-brand" className="btn btn-gold btn-sm" id="header-start-brand-btn">
              Start Your Brand
            </Link> */}

            {/* Mobile Menu Trigger */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-nav-backdrop"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="mobile-nav-drawer" id="mobile-nav-drawer">
            <div className="mobile-nav-header">
              <div className="brand-logo">
                <div className="brand-emblem">
                  <img src={logoImg} alt="Triumvirate logo" className="brand-logo-img" />
                </div>
                <div className="brand-text">
                  <span className="brand-name">TRIUMVIRATE</span>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                style={{ padding: '4px' }}
              >
                <X size={24} />
              </button>
            </div>

            <div className="mobile-nav-list">
              {NAVIGATION_LINKS.map((link) => {
                if (link.children) {
                  const isOpen = openSubmenu === link.label;
                  return (
                    <div key={link.label} className="mobile-nav-item">
                      <div
                        className="mobile-nav-link"
                        onClick={() => toggleSubmenu(link.label)}
                        style={{ cursor: 'pointer' }}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          size={18}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'none',
                            transition: 'transform 0.2s ease'
                          }}
                        />
                      </div>
                      {isOpen && (
                        <div className="mobile-sub-list">
                          {link.children.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className="mobile-sub-link"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <div key={link.label} className="mobile-nav-item">
                    <Link to={link.path} className="mobile-nav-link">
                      {link.label}
                    </Link>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/start-your-brand" className="btn btn-gold btn-block">
                Start Your Brand
              </Link>
              <Link to="/contact" className="btn btn-primary btn-block">
                Contact Office
              </Link>
              <div style={{ marginTop: '16px', fontSize: '0.8rem', color: 'var(--c-text-muted)', lineHeight: '1.4' }}>
                <p style={{ fontWeight: 600, color: 'var(--c-forest)' }}>Phone Consultation:</p>
                <p>+91 98464 42012</p>
                <p>+91 99475 31100</p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
