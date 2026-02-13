import React from 'react';
import { Star } from 'lucide-react';

const REVIEWS = [
  { name: 'Sarah Omari', role: 'Bride', content: 'Our wedding was beyond anything we could have imagined. Every detail was perfect.', rating: 5 },
  { name: 'David Kimani', role: 'CEO, TechFront', content: 'The corporate launch was seamless. Their team is professional and highly creative.', rating: 5 },
  { name: 'Mercy Njeri', role: 'Event Host', content: 'Incredible energy! They turned our backyard into a five-star venue in 24 hours.', rating: 5 },
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-black">Client <span className="text-gradient">Magic</span> Moments</h2>
          <p className="text-muted-foreground">Hear what our satisfied clients say about their premium experiences.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="glass p-10 rounded-[2.5rem] hover:shadow-[0_0_30px_rgba(0,217,255,0.15)] transition-all duration-300 flex flex-col justify-between group">
              <div className="space-y-6">
                <div className="flex text-brand-pink">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-lg italic font-light leading-relaxed text-white/90">
                  "{review.content}"
                </p>
              </div>
              <div className="mt-10 border-t border-white/10 pt-6">
                <h4 className="font-bold text-xl group-hover:text-brand-cyan transition-colors">{review.name}</h4>
                <p className="text-sm text-muted-foreground">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
