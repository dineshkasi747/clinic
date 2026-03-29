import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-charcoal pt-[80px] pb-5 relative">
      {/* Top separator line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gold/30" />

      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12">
        {/* Changed to 3 Columns on lg screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Intro & Socials */}
          <div className="flex flex-col">
            <Link to="/" className="font-serif text-[22px] font-semibold text-white mb-4">
              DR. SANDEEP
            </Link>
            <p className="font-sans text-[14px] text-white/60 mb-6 max-w-[280px]">
              Visakhapatnam's premier destination for advanced dermatology, hair, and laser treatments.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
              <a href="#" className="text-white/60 hover:text-gold transition-colors duration-300">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigate & Treatments (Merged for 3 Col Layout) */}
          <div className="flex flex-row space-x-[60px]">
            <div className="flex flex-col">
              <h4 className="font-sans text-[11px] font-semibold text-gold uppercase tracking-[0.2em] mb-6">Navigate</h4>
              <div className="flex flex-col space-y-[8px]">
                {['Home', 'About', 'Services', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                  <Link key={item} to={`/${item === 'Home' ? '' : item.toLowerCase()}`} className="font-sans text-[14px] text-white/70 hover:text-gold transition-colors duration-300 w-max">
                    {item}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="flex flex-col">
              <h4 className="font-sans text-[11px] font-semibold text-gold uppercase tracking-[0.2em] mb-6">Treatments</h4>
              <div className="flex flex-col space-y-[8px]">
                {['Skin Treatments', 'Laser Treatments', 'Hair Treatments', 'Hair Transplant', 'Cosmetology', 'Anti-Aging'].map((item) => (
                  <Link key={item} to="/services" className="font-sans text-[14px] text-white/70 hover:text-gold transition-colors duration-300 w-max">
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Reach Us */}
          <div className="flex flex-col">
            <h4 className="font-sans text-[11px] font-semibold text-gold uppercase tracking-[0.2em] mb-6">Reach Us</h4>
            <div className="flex flex-col space-y-4">
              <p className="font-sans text-[14px] text-white/70 leading-relaxed">
                Dr. Sandeep Skin Hair & Laser Clinic<br />
                Gajuwaka, Visakhapatnam<br />
                Andhra Pradesh
              </p>
              <div className="flex flex-col space-y-2">
                <a href="tel:+916309618889" className="font-sans text-[14px] text-white/70 hover:text-gold transition-colors duration-300 w-max">+91 63096 18889</a>
                <a href="https://wa.me/916309618889" className="font-sans text-[14px] text-white/70 hover:text-gold transition-colors duration-300 w-max">WhatsApp Us</a>
              </div>
              
              <div className="mt-2 w-full max-w-[250px]">
                 <div className="flex justify-between py-[6px]">
                   <span className="font-sans text-[13px] text-white/50">Mon - Sat</span>
                   <span className="font-sans text-[13px] text-white/80">10:00 AM - 8:00 PM</span>
                 </div>
                 <div className="flex justify-between py-[6px]">
                   <span className="font-sans text-[13px] text-white/50">Sunday</span>
                   <span className="font-sans text-[13px] text-white/80">10:00 AM - 2:00 PM</span>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 border-t border-gold/15">
          <p className="font-sans text-[12px] text-white/40">
            &copy; {new Date().getFullYear()} Dr. Sandeep Skin Hair & Laser Clinic. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
