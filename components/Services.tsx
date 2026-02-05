
import React from 'react';

const expertiseData = [
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>,
    title: "UI/UX Design",
    desc: "Crafting intuitive user interfaces and seamless experiences using Figma, focusing on user-centered design principles."
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>,
    title: "Graphic Design",
    desc: "Translating complex ideas into compelling visuals using Adobe Photoshop and Canva for various digital platforms."
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg>,
    title: "Web Development",
    desc: "Building responsive and modern websites with clean HTML and CSS, with a strong focus on aesthetics and performance."
  },
  {
    icon: <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>,
    title: "Event Planning",
    desc: "Managing and organizing campus events with leadership and coordination skills as a Zuno Campus Ambassador."
  }
];

const ServiceCard: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="w-[350px] mx-4 p-10 bg-[#161616] border border-white/5 group hover:border-[#00FF6A]/50 transition-all duration-500 relative overflow-hidden flex flex-col items-center text-center">
    <div className="w-16 h-16 bg-[#00FF6A]/10 text-[#00FF6A] rounded-full flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#00FF6A]/20 transition-all duration-500 shadow-[0_0_15px_rgba(0,255,106,0)] group-hover:shadow-[0_0_20px_rgba(0,255,106,0.2)]">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-wide group-hover:text-[#00FF6A] transition-colors">{title}</h3>
    <p className="text-[#B0B0B0] text-sm leading-relaxed mb-4 flex-grow">
      {desc}
    </p>
    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#00FF6A]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
  </div>
);

const Services: React.FC = () => {
  const duplicatedExpertise = [...expertiseData, ...expertiseData];

  return (
    <section id="services" className="py-24 bg-[#0D0D0D] overflow-hidden">
      <div className="container mx-auto px-6 mb-16">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold uppercase text-white tracking-tighter">
            My <span className="text-[#00FF6A]">Expertise</span>
          </h2>
          <p className="text-[#B0B0B0] max-w-2xl mx-auto italic">
            Proficient in Figma, Photoshop, Canva, and modern web technologies.
          </p>
          <div className="w-24 h-1 bg-[#00FF6A] mx-auto"></div>
        </div>
      </div>

      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0D0D0D] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0D0D0D] to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee">
          {duplicatedExpertise.map((item, index) => (
            <ServiceCard 
              key={index}
              icon={item.icon}
              title={item.title}
              desc={item.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
