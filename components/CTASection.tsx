
import React from 'react';

const CTASection: React.FC = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-[#0D0D0D]">
      <div className="absolute inset-0 bg-[#00FF6A]/5 animate-pulse"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FF6A] to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#00FF6A] to-transparent"></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-5xl md:text-7xl font-extrabold text-white uppercase tracking-tighter mb-8 leading-none">
          Ready to start your <br/>
          <span className="text-[#00FF6A] neon-shadow inline-block">Next Digital Venture?</span>
        </h2>
        <p className="text-[#B0B0B0] text-xl mb-12 max-w-2xl mx-auto italic">
          Let's collaborate to build something that doesn't just look great, but actually works for your business.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a 
            href="#contact" 
            className="px-12 py-5 bg-[#00FF6A] text-black font-bold text-xl rounded-sm hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(0,255,106,0.3)]"
          >
            LET'S WORK TOGETHER
          </a>
          <a 
            href="#" 
            className="text-white font-bold hover:text-[#00FF6A] transition-colors flex items-center group"
          >
            DOWNLOAD RESUME
            <svg className="w-5 h-5 ml-2 group-hover:translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
