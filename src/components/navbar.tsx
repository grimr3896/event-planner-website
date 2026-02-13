import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md border-b border-white/10 bg-brand-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-black tracking-tighter text-gradient">
              EVENTS PLANNERS KE
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#services" className="nav-link text-sm font-medium hover:text-brand-cyan transition-colors">Services</Link>
            <Link href="#about" className="nav-link text-sm font-medium hover:text-brand-cyan transition-colors">Why Us</Link>
            <Link href="#testimonials" className="nav-link text-sm font-medium hover:text-brand-cyan transition-colors">Testimonials</Link>
            <Link href="#contact" className="nav-link text-sm font-medium hover:text-brand-cyan transition-colors">Contact</Link>
            <Button className="btn-premium btn-premium-primary">
              Book Now
            </Button>
          </div>

          <div className="md:hidden">
            {/* Mobile menu could be implemented with Sheet if needed, keeping it simple for now */}
            <Button variant="ghost" size="icon" className="text-white">
              <span className="sr-only">Open menu</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
