
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#111111]">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 relative group">
          <div className="absolute -bottom-6 -left-6 w-full h-full border-4 border-[#00FF6A] z-0 transition-transform group-hover:-translate-x-2 group-hover:translate-y-2"></div>
          <img 
            src="https://i.ibb.co/jvyPSVPY/grow.jpg" 
            alt="UI/UX Design Process"
            className="relative z-10 w-full aspect-square object-cover shadow-2xl transition-all duration-500 group-hover:scale-[1.01]"
          />
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-transparent border-4 border-[#00FF6A] rounded-[100%] z-20 neon-shadow animate-pulse"></div>
        </div>

        <div className="order-1 lg:order-2 space-y-8">
          <div className="space-y-2">
            <h2 className="text-[#00FF6A] font-bold text-4xl lg:text-5xl uppercase tracking-tighter">
              Professional <span className="text-white">UI/UX & Web Designer</span>
            </h2>
            <div className="w-20 h-1 bg-[#00FF6A]"></div>
          </div>
          <p className="text-[#B0B0B0] text-lg leading-relaxed">
            I am a designer seeking opportunities to apply creativity and technical skills in creating impactful digital experiences. Currently pursuing BCA from MJPRU with a focus on intuitive user experiences and visually stunning designs.
          </p>
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">✨ Core Specializations:</h4>
            <ul className="grid grid-cols-1 gap-2 text-[#B0B0B0]">
              <li className="flex items-center space-x-2"><span className="text-[#00FF6A]">✔</span> <span>UI/UX Design (Figma & Adobe XD)</span></li>
              <li className="flex items-center space-x-2"><span className="text-[#00FF6A]">✔</span> <span>Graphic Design (Photoshop & Canva)</span></li>
              <li className="flex items-center space-x-2"><span className="text-[#00FF6A]">✔</span> <span>Web Development (HTML, CSS & React)</span></li>
              <li className="flex items-center space-x-2"><span className="text-[#00FF6A]">✔</span> <span>Event Planning & Creative Branding</span></li>
            </ul>
          </div>
          <div className="pt-4 flex flex-wrap gap-4">
            <div className="flex items-center space-x-4 px-4 py-2 bg-white/5 rounded-sm">
              <span className="text-[#00FF6A] font-bold text-2xl">BCA</span>
              <span className="text-xs text-white leading-tight">Pursuing<br/>Degree</span>
            </div>
            <div className="flex items-center space-x-4 px-4 py-2 bg-white/5 rounded-sm">
              <span className="text-[#00FF6A] font-bold text-2xl">Creative</span>
              <span className="text-xs text-white leading-tight">Impactful<br/>Designs</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
