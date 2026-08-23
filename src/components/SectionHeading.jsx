import React from 'react';

export default function SectionHeading({ 
  eyebrow, 
  title, 
  description, 
  center = false, 
  dark = false,
  goldEyebrow = false,
  id
}) {
  return (
    <div className={`section-header ${center ? 'text-center' : ''}`} id={id}>
      {eyebrow && (
        <span className={`eyebrow ${goldEyebrow ? 'gold' : ''}`}>
          {eyebrow}
        </span>
      )}
      <h2>{title}</h2>
      {description && (
        <p className="section-desc">{description}</p>
      )}
    </div>
  );
}
