import React from 'react';

const STATS = [
  { label: 'Events Delivered', value: '500+' },
  { label: 'Client Satisfaction', value: '98%' },
  { label: 'Years Experience', value: '12+' },
  { label: 'Partner Vendors', value: '50+' },
];

export const Stats = () => {
  return (
    <section id="about" className="py-20 relative bg-brand-deep/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center p-8 glass rounded-3xl hover:bg-brand-purple/20 transition-colors duration-300">
              <div className="text-4xl md:text-5xl font-black text-gradient mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-medium text-muted-foreground tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
