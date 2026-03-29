import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-400 ${
          scrolled
            ? 'h-[64px] bg-pureWhite/90 backdrop-blur-[20px] border-b border-gold/20'
            : 'h-[80px] bg-pureWhite/60 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 h-full flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="z-50">
            <span
              className="font-serif text-[22px] font-semibold transition-colors duration-400"
              style={{ color: mobileMenuOpen ? '#f5f0eb' : '#5c3d2e' }}
            >
              DR. SANDEEP
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="group relative text-[13px] font-sans font-medium uppercase tracking-[0.15em] transition-colors duration-300"
                style={{ color: '#7a5c45' }}
                onMouseEnter={e => e.currentTarget.style.color = '#b8935a'}
                onMouseLeave={e => e.currentTarget.style.color = '#7a5c45'}
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-full h-[1px] bg-gold scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="inline-block bg-gold text-pureWhite font-sans font-semibold text-[13px] uppercase tracking-[0.12em] px-6 py-3 transition-colors duration-300 hover:bg-charcoal"
            >
              Book Consultation
            </Link>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden z-50 flex flex-col justify-center items-center w-8 h-8 space-y-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`block w-[20px] h-[1.5px] bg-gold transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-[7.5px]' : ''}`} />
            <span className={`block w-[20px] h-[1.5px] bg-gold transition-opacity ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`block w-[20px] h-[1.5px] bg-gold transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-[7.5px]' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 flex flex-col justify-center items-center"
            style={{ backgroundColor: '#3b2314' }}
          >
            <div className="flex flex-col items-center space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-[48px] font-light transition-colors duration-300"
                    style={{ color: '#f5f0eb' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#b8935a'}
                    onMouseLeave={e => e.currentTarget.style.color = '#f5f0eb'}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;