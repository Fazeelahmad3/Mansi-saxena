
import React from 'react';

const SkillBar: React.FC<{ name: string, level: string }> = ({ name, level }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center text-sm font-bold uppercase tracking-widest">
      <span className="text-white">{name}</span>
      <span className="text-[#00FF6A]">{level}</span>
    </div>
    <div className="h-2 w-full bg-white/5 relative overflow-hidden">
      <div 
        className="absolute top-0 left-0 h-full bg-[#00FF6A] transition-all duration-1000 ease-out neon-shadow"
        style={{ width: level }}
      ></div>
    </div>
  </div>
);

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-[#111111]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-[#00FF6A] font-bold text-4xl uppercase tracking-tighter">
              Education & <span className="text-white">Experience</span>
            </h2>
            <div className="space-y-6">
              <div className="border-l-2 border-[#00FF6A] pl-6 py-2">
                <h4 className="text-white font-bold uppercase text-sm tracking-widest">LITTROI & 13 Dreams</h4>
                <p className="text-[#00FF6A] text-xs font-bold">Graphic Designer (2024 - Present)</p>
              </div>
              <div className="border-l-2 border-[#00FF6A]/60 pl-6 py-2">
                <h4 className="text-white font-bold uppercase text-sm tracking-widest">Mahatma Jyotiba Phule Rohilkhand University</h4>
                <p className="text-[#00FF6A] text-xs font-bold">BCA, Computer Application (2022 - 2025)</p>
              </div>
              <div className="border-l-2 border-[#00FF6A]/30 pl-6 py-2">
                <h4 className="text-white font-bold uppercase text-sm tracking-widest">Zuno by foundit</h4>
                <p className="text-[#00FF6A] text-xs font-bold">Campus Ambassador (2024 - 2025)</p>
              </div>
              <div className="border-l-2 border-[#00FF6A]/10 pl-6 py-2">
                <h4 className="text-white font-bold uppercase text-sm tracking-widest">St. Maria Goretti Inter College</h4>
                <p className="text-[#00FF6A] text-xs font-bold">Intermediate, Commerce (2021)</p>
              </div>
            </div>
            
            <p className="text-[#B0B0B0] text-sm pt-4">
              Consistently expanding my technical skill set and applying creative problem-solving to real-world design challenges.
            </p>
          </div>

          <div className="bg-[#0D0D0D] p-12 border border-white/5 shadow-2xl space-y-8">
            <h3 className="text-white font-bold uppercase tracking-widest text-center mb-6">Core Competencies</h3>
            <SkillBar name="UI/UX Design" level="90%" />
            <SkillBar name="Figma & Adobe XD" level="95%" />
            <SkillBar name="Graphic Design" level="88%" />
            <SkillBar name="CSS / Web Layouts" level="80%" />
            <SkillBar name="Canva Professional" level="98%" />
            <SkillBar name="Event Management" level="85%" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
