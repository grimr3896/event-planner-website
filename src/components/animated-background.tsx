import React from 'react';

export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-0 left-0 w-full h-full bg-[#0a0e27]" />
      
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-pink/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-brand-cyan/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob [animation-delay:2s]" />
      <div className="absolute bottom-1/4 left-1/2 w-[600px] h-[600px] bg-brand-purple/20 rounded-full mix-blend-screen filter blur-[120px] animate-blob [animation-delay:4s]" />
      
      {/* Subtle Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
    </div>
  );
};
