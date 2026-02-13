import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, Diamond, PartyPopper } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="animate-slide-left space-y-8">
            <div className="inline-block px-4 py-1.5 glass rounded-full text-brand-cyan text-sm font-semibold tracking-wider uppercase">
              Premium Event Planning
            </div>
            <h1 className="text-5xl lg:text-7xl font-black leading-tight">
              Craft <span className="text-gradient">Extraordinary</span> Events That Last Forever
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed font-light">
              We transform your vision into breathtaking reality. From high-profile corporate galas to intimate luxury weddings in Nairobi.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="btn-premium btn-premium-primary text-lg">
                Start Planning
              </Button>
              <Button size="lg" variant="outline" className="glass rounded-full px-8 border-white/20 hover:bg-white/10 text-lg">
                View Portfolio
              </Button>
            </div>
          </div>

          <div className="relative animate-slide-right min-h-[400px]">
            {/* Floating Visual Cards */}
            <div className="absolute top-0 right-10 w-64 h-80 glass rounded-3xl animate-float p-6 flex flex-col justify-end gap-3 z-10">
              <div className="bg-brand-pink/20 p-3 rounded-2xl w-fit">
                <PartyPopper className="text-brand-pink w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Vibrant Parties</h3>
              <p className="text-sm opacity-70 italic">"Energy that never fades."</p>
            </div>

            <div className="absolute bottom-10 left-10 w-60 h-72 glass rounded-3xl animate-float [animation-delay:1.5s] p-6 flex flex-col justify-end gap-3 z-20">
              <div className="bg-brand-cyan/20 p-3 rounded-2xl w-fit">
                <Diamond className="text-brand-cyan w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">Luxury Weddings</h3>
              <p className="text-sm opacity-70 italic">"Elegance in every detail."</p>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-52 h-64 glass rounded-3xl animate-float [animation-delay:3s] p-6 flex flex-col justify-end gap-3 z-0 blur-[1px]">
              <div className="bg-white/10 p-3 rounded-2xl w-fit">
                <Sparkles className="text-white w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold">Corporate Events</h3>
              <p className="text-sm opacity-70">Scale with professionalism.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
