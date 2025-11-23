import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  contrast?: boolean;
}

export const Section: React.FC<SectionProps> = ({ children, className = '', id, contrast = false }) => {
  return (
    <section 
      id={id} 
      className={`py-20 md:py-32 px-6 md:px-12 ${contrast ? 'bg-brand-gray' : 'bg-brand-black'} border-b border-brand-border ${className}`}
    >
      <div className="max-w-6xl mx-auto">
        {children}
      </div>
    </section>
  );
};