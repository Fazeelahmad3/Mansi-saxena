
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D0D0D] py-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#00FF6A] rounded-full flex items-center justify-center font-bold text-black text-sm">M</div>
            <span className="text-xl font-bold tracking-tight text-white">Mansi.S</span>
          </div>

          <p className="text-[#B0B0B0] text-sm">
            © {currentYear} Mansi Saxena. Professional Portfolio. Pursuing excellence in design.
          </p>

          <div className="flex space-x-6">
            <a href="https://www.linkedin.com/in/mansi-saxenaaa1542" target="_blank" className="text-sm text-[#B0B0B0] hover:text-[#00FF6A] transition-colors">LinkedIn</a>
            <a href="#" className="text-sm text-[#B0B0B0] hover:text-[#00FF6A] transition-colors">Portfolio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
