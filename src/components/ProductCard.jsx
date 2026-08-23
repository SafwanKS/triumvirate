import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

export default function ProductCard({ product }) {
  const isUpcoming = product.status === 'upcoming';

  return (
    <div className="product-card" id={`product-card-${product.id}`}>
      <div className="product-card-media">
        <div className="product-badge-pos">
          {isUpcoming ? (
            <span className="badge badge-upcoming">Upcoming Product</span>
          ) : (
            <span className="badge badge-forest">Active Portfolio</span>
          )}
        </div>
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-card-img"
          loading="lazy"
        />
      </div>

      <div className="product-card-body">
        <span className="eyebrow" style={{ marginBottom: '6px', fontSize: '0.72rem' }}>
          {product.category}
        </span>
        <h3 className="product-card-title">{product.name}</h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--c-text-muted)', lineHeight: '1.5' }}>
          {product.headline}
        </p>

        {product.formats && product.formats.length > 0 && (
          <div className="product-card-formats">
            {product.formats.slice(0, 3).map((fmt, i) => (
              <span key={i} className="format-chip">{fmt}</span>
            ))}
            {product.formats.length > 3 && (
              <span className="format-chip">+{product.formats.length - 3} more</span>
            )}
          </div>
        )}

        <div className="product-card-footer">
          <Link to={product.path} className="text-link">
            <span>Explore Product</span>
            <ArrowRight size={16} />
          </Link>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--c-forest)' }}>
            {isUpcoming ? "In Formulation" : "Turnkey Production"}
          </span>
        </div>
      </div>
    </div>
  );
}
