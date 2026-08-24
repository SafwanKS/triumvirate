import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Droplets,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Filter
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ProductCard from '../components/ProductCard';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';
import { PRODUCTS_CATALOG } from '../data/companyData';

import Bottles from '../../assets/bottles.png'


export default function Products() {
  const [filter, setFilter] = useState('all');

  const filteredProducts = PRODUCTS_CATALOG.filter(p => {
    if (filter === 'available') return p.status === 'available';
    if (filter === 'upcoming') return p.status === 'upcoming';
    return true;
  });

  return (
    <div id="products-page">
      {/* 1. HERO */}
      <Hero
        eyebrow="Beverage Portfolio"
        title="Pure Hydration. Refined Refreshment."
        subtitle="Explore Triumvirate's commercial beverage and packaged water product portfolio—available for regional dealership, direct supply, and turnkey private brand incubation."
        breadcrumbs={[
          { label: 'Products' }
        ]}
        primaryAction={{ label: 'Start Your Water Brand', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Apply For Dealership', path: '/dealership' }}
        image={Bottles}
        contain={true}
        imageAlt="Triumvirate Beverage Portfolio"
      />

      {/* 2. PRODUCT CATALOG FILTER & GRID */}
      <AnimatedSection as="section" className="section" id="catalog-section" direction="up" duration={0.65}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '36px' }}>
            <div>
              <span className="eyebrow">Complete Portfolio</span>
              <h2>Beverage & Hydration Solutions</h2>
            </div>

            {/* Filter Tabs */}
            <div className="filter-tabs" style={{ margin: 0 }}>
              <button
                className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Products ({PRODUCTS_CATALOG.length})
              </button>
              <button
                className={`filter-tab ${filter === 'available' ? 'active' : ''}`}
                onClick={() => setFilter('available')}
              >
                Active Commercial ({PRODUCTS_CATALOG.filter(p => p.status === 'available').length})
              </button>
              <button
                className={`filter-tab ${filter === 'upcoming' ? 'active' : ''}`}
                onClick={() => setFilter('upcoming')}
              >
                Upcoming Innovations ({PRODUCTS_CATALOG.filter(p => p.status === 'upcoming').length})
              </button>
            </div>
          </div>

          <div className="grid-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="disclaimer-box" style={{ marginTop: '48px' }}>
            <strong>Portfolio Classification Notice:</strong> Active portfolio lines (Packaged Drinking Water, Added Mineral Water, Soda, and 20L Jars) are currently in active production and commercial distribution. Upcoming products (Sparkling Water and Alkaline Water) are currently undergoing formulation, pilot testing, and bottle mould fabrication, and will be launched upon completion of statutory standards.
          </div>
        </div>
      </AnimatedSection>

      {/* 3. FINAL CTA */}
      <CTASection
        title="Interested in Stocking or Customizing These Products?"
        subtitle="Connect with our commercial office in Thrissur, Kerala for bulk supply, dealership allocations, or custom private brand bottling."
        primaryBtnText="Start Your Own Brand"
        primaryBtnLink="/start-your-brand"
        secondaryBtnText="Dealership Inquiries"
        secondaryBtnLink="/dealership"
      />
    </div>
  );
}
