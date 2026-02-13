import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                Let's Create <span className="text-gradient">Magic</span> Together
              </h2>
              <p className="text-lg text-muted-foreground font-light max-w-md">
                Ready to elevate your next event? Fill out the form and our premium planners will get in touch within 24 hours.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-brand-pink group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest">Call Us</p>
                  <p className="text-xl font-bold">+254 700 000 000</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-brand-cyan group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest">Email Us</p>
                  <p className="text-xl font-bold">hello@eventsplanners.ke</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 glass rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-widest">Location</p>
                  <p className="text-xl font-bold">Westlands, Nairobi, KE</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-10 rounded-[2.5rem] relative group">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Full Name</label>
                  <Input 
                    placeholder="Enter your name" 
                    className="bg-brand-dark/50 border-white/10 focus:border-brand-pink transition-colors rounded-xl h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Email Address</label>
                  <Input 
                    type="email" 
                    placeholder="name@email.com" 
                    className="bg-brand-dark/50 border-white/10 focus:border-brand-pink transition-colors rounded-xl h-12"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Event Type</label>
                <select className="flex h-12 w-full rounded-xl border border-white/10 bg-brand-dark/50 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink">
                  <option>Wedding</option>
                  <option>Corporate Gala</option>
                  <option>Private Party</option>
                  <option>Concert</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">Message</label>
                <Textarea 
                  placeholder="Tell us about your dream event..." 
                  className="bg-brand-dark/50 border-white/10 focus:border-brand-pink transition-colors rounded-xl min-h-[150px]"
                />
              </div>
              <Button type="button" className="w-full btn-premium btn-premium-primary h-14 text-lg">
                Send Magic ✨
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
