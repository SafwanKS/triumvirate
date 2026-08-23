import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight, Home, HelpCircle } from 'lucide-react';

export default function NotFound() {
  return (
    <div id="not-found-page" className="section" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div style={{ maxWidth: '580px', margin: '0 auto' }}>
          <div className="card-num" style={{ margin: '0 auto 16px auto', fontSize: '3rem' }}>404</div>
          <span className="eyebrow gold">Page Not Found</span>
          <h1 style={{ marginTop: '12px' }}>This Page Could Not Be Located</h1>
          <p style={{ color: 'var(--c-text-muted)', marginTop: '14px', fontSize: '1.05rem' }}>
            The corporate page or document link you requested may have moved or is temporarily unavailable.
          </p>

          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '28px' }}>
            <Link to="/" className="btn btn-primary">
              <Home size={16} className="btn-icon" />
              <span>Return to Homepage</span>
            </Link>
            <Link to="/contact" className="btn btn-outline">
              <HelpCircle size={16} className="btn-icon" />
              <span>Contact Office</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
