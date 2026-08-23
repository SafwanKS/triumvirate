import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { LAUNCH_JOURNEY_STEPS } from '../data/companyData';

export default function ProcessTimeline({ steps = LAUNCH_JOURNEY_STEPS, dark = false }) {
  return (
    <div className="timeline-track" id="process-timeline-track">
      {steps.map((item, idx) => (
        <div key={idx} className="timeline-step">
          <div className="timeline-marker">
            {String(idx + 1).padStart(2, '0')}
          </div>
          <div className="timeline-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <span className="timeline-stage-tag">{item.step || `Milestone ${idx + 1}`}</span>
              {item.duration && (
                <span className="badge badge-gold" style={{ fontSize: '0.72rem' }}>
                  {item.duration}
                </span>
              )}
            </div>
            <h3 style={{ fontSize: '1.25rem', margin: '6px 0 10px 0' }}>{item.title}</h3>
            <p style={{ fontSize: '0.96rem' }}>{item.desc}</p>
            
            {item.deliverables && (
              <div className="timeline-deliverables">
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--c-forest)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <CheckCircle2 size={13} color="var(--c-gold)" /> Deliverables:
                </span>
                {Array.isArray(item.deliverables) ? (
                  item.deliverables.map((deliv, dIdx) => (
                    <span key={dIdx} className="deliverable-pill">{deliv}</span>
                  ))
                ) : (
                  <span className="deliverable-pill">{item.deliverables}</span>
                )}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
