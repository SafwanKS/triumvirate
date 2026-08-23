import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items, allowCategoryFilter = false, initialCategory = "All" }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  const categories = ["All", ...Array.from(new Set(items.map(item => item.category).filter(Boolean)))];

  const filteredItems = selectedCategory === "All" 
    ? items 
    : items.filter(item => item.category === selectedCategory);

  const toggleAccordion = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <div className="faq-container" id="faq-component">
      {allowCategoryFilter && categories.length > 2 && (
        <div className="filter-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => {
                setSelectedCategory(cat);
                setOpenIndex(0);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="accordion-group">
        {filteredItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index} 
              className={`accordion-item ${isOpen ? 'open' : ''}`}
              id={`faq-item-${index}`}
            >
              <button
                className="accordion-header"
                onClick={() => toggleAccordion(index)}
                aria-expanded={isOpen}
              >
                <span>{item.q}</span>
                <div className="accordion-icon">
                  <ChevronDown size={18} />
                </div>
              </button>
              {isOpen && (
                <div className="accordion-body">
                  <p>{item.a}</p>
                  {item.category && (
                    <div style={{ marginTop: '12px', fontSize: '0.75rem', color: 'var(--c-forest)', fontWeight: 600 }}>
                      Category: {item.category}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
