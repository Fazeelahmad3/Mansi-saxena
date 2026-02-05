
import React from 'react';

const ProjectCard: React.FC<{ img: string, title: string, category: string, desc: string }> = ({ img, title, category, desc }) => (
  <div className="relative group overflow-hidden bg-[#111111] border border-white/5">
    <img 
      src={img} 
      alt={title}
      className="w-full aspect-[9/16] object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
      <div className="overflow-hidden">
        <span className="inline-block text-[#00FF6A] text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">{category}</span>
      </div>
      <div className="overflow-hidden">
        <h3 className="text-white text-2xl font-bold uppercase transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-75">{title}</h3>
      </div>
      <div className="overflow-hidden">
        <p className="text-white/70 text-sm mt-3 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-150 leading-relaxed">{desc}</p>
      </div>
      <div className="mt-6 transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-200 opacity-0 group-hover:opacity-100">
        <div className="w-16 h-1 bg-[#00FF6A]"></div>
      </div>
    </div>
  </div>
);

const Portfolio: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div className="animate-reveal">
            <h2 className="text-[#00FF6A] text-lg font-bold uppercase tracking-widest mb-2">Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tighter">Impactful Digital Design</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-4 lg:gap-8">
          <ProjectCard 
            img="https://i.ibb.co/jvLQXNvS/web-1.jpg" 
            title="Modern Web UI" 
            category="Web Design" 
            desc="Interactive and sleek web interface designed for maximum engagement and clarity."
          />
          <ProjectCard 
            img="https://i.ibb.co/LzzCnRgq/web-2.jpg" 
            title="Brand Identity" 
            category="Graphic Design" 
            desc="Consistent and bold visual language developed for digital-first brands."
          />
          <ProjectCard 
            img="https://i.ibb.co/8L9X1y50/web-3.jpg" 
            title="App Prototype" 
            category="UI/UX Design" 
            desc="User-centered mobile layouts focusing on seamless navigation and modern aesthetics."
          />
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
