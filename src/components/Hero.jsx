import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const heroVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};

const childVariant = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const imageVariant = {
  hidden: { opacity: 0, scale: 0.96, x: 20 },
  visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.35 } },
};

export default function Hero({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  breadcrumbs = [],
  image,
  sideContent,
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
          <motion.nav
            className="breadcrumbs"
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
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
          </motion.nav>
        )}

        <div className={image || sideContent ? "page-hero-grid" : "hero-full"}>
          {/* Left / Main Content — staggered reveal */}
          <motion.div
            variants={heroVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="hero-meta" variants={childVariant}>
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
            </motion.div>

            <motion.h1 variants={childVariant}>{title}</motion.h1>

            {subtitle && (
              <motion.p className="lead" style={{ marginTop: '16px', maxWidth: '720px' }} variants={childVariant}>
                {subtitle}
              </motion.p>
            )}

            {(primaryAction || secondaryAction) && (
              <motion.div className="hero-actions" variants={childVariant}>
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
              </motion.div>
            )}
          </motion.div>

          {sideContent ? (
            <div>{sideContent}</div>
          ) : image ? (
            <motion.div
              className="hero-visual-frame"
              variants={imageVariant}
              initial="hidden"
              animate="visible"
            >
              <img
                src={image}
                alt={imageAlt || title}
                className={`hero-visual-img ${contain ? 'contain' : ''}`}
                loading="eager"
              />
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
