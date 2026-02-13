import React from 'react';

const SERVICES = [
  { icon: '💒', title: 'Luxury Weddings', desc: 'Exquisite designs for the most important day of your life.' },
  { icon: '🏢', title: 'Corporate Galas', desc: 'Seamlessly managed large-scale professional networking events.' },
  { icon: '🎂', title: 'Private Parties', desc: 'Intimate celebrations curated with personal touches.' },
  { icon: '🎤', title: 'Concerts & Shows', desc: 'World-class stage setup and artist management.' },
  { icon: '🍽️', title: 'Gourmet Catering', desc: 'Culinary experiences that delight your guests\' palates.' },
  { icon: '🏛️', title: 'Venue Decoration', desc: 'Transforming any space into a magical wonderland.' },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black">Our <span className="text-gradient">Premium</span> Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From concept to execution, we handle every detail with precision and artistic flair.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="service-card p-8 group">
              <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-300 inline-block">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-brand-cyan transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-light leading-relaxed">
                {service.desc}
              </p>
              
              {/* Bottom accent bar */}
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-pink to-brand-cyan scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
