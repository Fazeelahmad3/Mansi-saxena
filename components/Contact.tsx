
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#111111]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-8">
            <h2 className="text-[#00FF6A] font-bold text-lg uppercase tracking-widest">Connect With Me</h2>
            <h3 className="text-5xl md:text-6xl font-extrabold text-white uppercase tracking-tighter">Start a Project</h3>
            <p className="text-[#B0B0B0] text-lg max-w-md">
              Seeking opportunities to apply creativity and technical skills in creating impactful digital experiences. Open to UI/UX and Graphic Design roles.
            </p>
            
            <div className="space-y-6 pt-6">
              {/* LinkedIn */}
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-[#00FF6A] group-hover:bg-[#00FF6A] group-hover:text-black transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-1">LINKEDIN</h4>
                  <a href="https://www.linkedin.com/in/mansi-saxenaaa1542" target="_blank" rel="noopener noreferrer" className="text-[#B0B0B0] font-medium hover:text-[#00FF6A] transition-colors">mansi-saxenaaa1542</a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-[#00FF6A] group-hover:bg-[#00FF6A] group-hover:text-black transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-1">EMAIL</h4>
                  <a href="mailto:mansisaxena1542@gmail.com" className="text-[#B0B0B0] font-medium hover:text-[#00FF6A] transition-colors">mansisaxena1542@gmail.com</a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-[#00FF6A] group-hover:bg-[#00FF6A] group-hover:text-black transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-1">PHONE</h4>
                  <a href="tel:+918958393735" className="text-[#B0B0B0] font-medium hover:text-[#00FF6A] transition-colors">+91 8958393735</a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center space-x-6 group">
                <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-[#00FF6A] group-hover:bg-[#00FF6A] group-hover:text-black transition-all">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase text-xs tracking-widest mb-1">LOCATION</h4>
                  <p className="text-[#B0B0B0] font-medium">Bareilly, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0D0D0D] p-10 md:p-14 border border-white/5 shadow-2xl relative">
            <div className="absolute -top-1 -right-1 w-20 h-20 border-t-4 border-r-4 border-[#00FF6A]"></div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-white text-xs font-bold uppercase tracking-widest ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Mansi Saxena"
                  className="w-full bg-[#161616] border border-white/5 px-6 py-4 text-white focus:outline-none focus:border-[#00FF6A] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-white text-xs font-bold uppercase tracking-widest ml-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="hello@mansi.design"
                  className="w-full bg-[#161616] border border-white/5 px-6 py-4 text-white focus:outline-none focus:border-[#00FF6A] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-white text-xs font-bold uppercase tracking-widest ml-1">What can I help you with?</label>
                <select className="w-full bg-[#161616] border border-white/5 px-6 py-4 text-white focus:outline-none focus:border-[#00FF6A] transition-colors">
                    <option>UI/UX Design Project</option>
                    <option>Web Design & Layout</option>
                    <option>Graphic & Branding</option>
                    <option>Full-time / Freelance Opp</option>
                </select>
              </div>
              <button 
                type="submit"
                className="w-full bg-[#00FF6A] text-black font-bold py-5 uppercase tracking-widest hover:bg-white transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
