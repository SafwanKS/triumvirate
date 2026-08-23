import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Hero({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  breadcrumbs = [],
  image,
  imageAlt,
  contain,
  dark = true,
  badgeText,
  compact = false,
  id = "page-hero"
}) {
  return (
    <section className={`page-hero ${dark ? 'page-hero-dark' : ''} ${compact ? 'section-sm' : ''}`} id={id}>
      <div className="water-bg-pattern" />
      <div className="container">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                <span className="breadcrumbs-sep">/</span>
                {crumb.path ? (
                  <Link to={crumb.path}>{crumb.label}</Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <div className={image ? "page-hero-grid" : "hero-full"}>
          <div>
            <div className="hero-meta">
              {eyebrow && (
                <span className={`eyebrow ${dark ? 'gold' : ''}`}>
                  {eyebrow}
                </span>
              )}
              {badgeText && (
                <span className="badge badge-gold">
                  <ShieldCheck size={13} />
                  <span>{badgeText}</span>
                </span>
              )}
            </div>

            <h1>{title}</h1>

            {subtitle && (
              <p className="lead" style={{ marginTop: '16px', maxWidth: '720px' }}>
                {subtitle}
              </p>
            )}

            {(primaryAction || secondaryAction) && (
              <div className="hero-actions">
                {primaryAction && (
                  <Link
                    to={primaryAction.path}
                    className={`btn ${primaryAction.variant === 'gold' ? 'btn-gold' : 'btn-primary'}`}
                  >
                    <span>{primaryAction.label}</span>
                    <ArrowRight size={18} className="btn-icon" />
                  </Link>
                )}
                {secondaryAction && (
                  <Link
                    to={secondaryAction.path}
                    className={`btn ${dark ? 'btn-outline-white' : 'btn-outline'}`}
                  >
                    <span>{secondaryAction.label}</span>
                  </Link>
                )}
              </div>
            )}
          </div>

          {image && (
            <div className="hero-visual-frame">
              <img
                src={image}
                alt={imageAlt || title}
                className={`hero-visual-img ${contain ? 'contain' : ''}`}
                loading="eager"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
