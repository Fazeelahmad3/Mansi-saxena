
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0D0D0D]">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#00FF6A]/10 rounded-full blur-[100px] pointer-events-none animate-glow"></div>
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#00FF6A]/5 rounded-full blur-[120px] pointer-events-none animate-glow" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6 lg:text-left">
          <h2 className="text-xl md:text-2xl font-semibold text-[#00FF6A] tracking-widest uppercase animate-reveal stagger-1">
            UI/UX | Graphic & Web Design
          </h2>
          <h1 className="text-6xl md:text-8xl font-extrabold text-white leading-tight animate-focus">
            Mansi <span className="text-[#00FF6A]">Saxena</span>
          </h1>
          <p className="text-[#B0B0B0] text-lg max-w-lg leading-relaxed animate-reveal stagger-2">
            Passionate about crafting intuitive user experiences and visually stunning designs. Proficient in tools like Figma and Canva, adept at translating ideas into compelling visuals.
          </p>
          <p className="text-[#00FF6A] text-sm uppercase tracking-widest font-bold animate-reveal stagger-3">
            Bareilly, Uttar Pradesh, India
          </p>
          <div className="pt-4 animate-reveal stagger-4">
            <a 
              href="#projects" 
              className="shimmer-btn inline-block px-10 py-4 bg-[#00FF6A] text-black font-bold rounded-sm uppercase tracking-widest hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,255,106,0.3)] hover:shadow-[0_0_35px_rgba(0,255,106,0.5)]"
            >
              View My Work
            </a>
          </div>
        </div>

        <div className="relative flex justify-center items-center animate-reveal stagger-2">
          {/* Circular Accents */}
          <div className="absolute w-[320px] h-[320px] md:w-[480px] md:h-[480px] border-2 border-[#00FF6A]/30 rounded-full animate-float"></div>
          <div className="absolute w-[360px] h-[360px] md:w-[520px] md:h-[520px] border border-[#00FF6A]/10 rounded-full animate-float" style={{ animationDirection: 'reverse', animationDuration: '12s' }}></div>
          <div className="absolute top-10 right-10 w-40 h-40 bg-[#00FF6A] rounded-full mix-blend-screen opacity-30 filter blur-2xl animate-glow"></div>
          
          {/* Circle Image with Slim Neon Border */}
          <div className="relative z-10 w-[280px] h-[280px] md:w-[420px] md:h-[420px] group">
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#00FF6A]/80 shadow-[0_0_20px_rgba(0,255,106,0.4)] transition-all duration-500 group-hover:shadow-[0_0_40px_rgba(0,255,106,0.6)] group-hover:border-[#00FF6A]">
              <img 
                src="https://i.ibb.co/qLtJPKrP/SShansi-jfif.jpg" 
                alt="Mansi Saxena Professional"
                className="w-full h-full object-cover brightness-110 transition-all duration-700 group-hover:scale-110"
              />
            </div>
            {/* Spinning ring effect on hover */}
            <div className="absolute -inset-2 border border-[#00FF6A]/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-[spin_10s_linear_infinite]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
