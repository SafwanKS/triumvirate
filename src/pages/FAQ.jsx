import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, 
  Search, 
  Sparkles, 
  ArrowRight, 
  Layers, 
  CheckCircle2
} from 'lucide-react';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import AnimatedSection from '../components/AnimatedSection';
import { FAQ_ITEMS } from '../data/companyData';

export default function FAQ() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique categories from FAQ_ITEMS
  const categories = Array.from(new Set(FAQ_ITEMS.map(item => item.category)));

  const filteredFaqs = FAQ_ITEMS.filter(faq => {
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div id="faq-page">
      {/* 1. HERO */}
      <Hero 
        eyebrow="Corporate Knowledge Base"
        title="Frequently Asked Questions."
        subtitle="Detailed insights into turnkey brand incubation, bottle moulds, contract bottling coordination, dealership allocation, and statutory compliance standards."
        breadcrumbs={[
          { label: 'FAQ' }
        ]}
        primaryAction={{ label: 'Start Your Brand', path: '/start-your-brand', variant: 'gold' }}
        secondaryAction={{ label: 'Contact Us', path: '/contact' }}
      />

      {/* 2. FILTER & SEARCH CONTROLS */}
      <AnimatedSection as="section" className="section" id="faq-content" direction="up" duration={0.65}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto 40px auto' }}>
            {/* Search Input */}
            <div className="search-box" style={{ position: 'relative', marginBottom: '24px' }}>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search questions by keyword (e.g. 'mould', 'FSSAI', 'dealership', 'timeline')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '44px', height: '52px', fontSize: '1rem' }}
              />
              <Search size={20} color="var(--c-text-muted)" style={{ position: 'absolute', left: '16px', top: '16px' }} />
            </div>

            {/* Category Filter Tabs */}
            <div className="filter-tabs" style={{ justifyContent: 'center' }}>
              <button 
                className={`filter-tab ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('all')}
              >
                All Questions ({FAQ_ITEMS.length})
              </button>
              {categories.map(cat => (
                <button 
                  key={cat}
                  className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Render Accordion */}
          <div className="container-narrow">
            {filteredFaqs.length > 0 ? (
              <FAQAccordion items={filteredFaqs} />
            ) : (
              <div className="editorial-card" style={{ textAlign: 'center', padding: '40px' }}>
                <HelpCircle size={36} color="var(--c-text-muted)" style={{ margin: '0 auto 12px auto' }} />
                <h3>No Matching Questions Found</h3>
                <p style={{ color: 'var(--c-text-muted)', marginTop: '8px' }}>
                  Try searching with different terms or reset your category filter.
                </p>
                <button 
                  className="btn btn-outline" 
                  style={{ marginTop: '16px' }}
                  onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </AnimatedSection>

      {/* 3. FINAL CTA */}
      <CTASection 
        title="Have a Question Not Answered Here?"
        subtitle="Our incubation consultants are happy to review your specific project requirements directly."
        primaryBtnText="Contact Our Team"
        primaryBtnLink="/contact"
        secondaryBtnText="Start Your Brand Application"
        secondaryBtnLink="/start-your-brand"
      />
    </div>
  );
}
