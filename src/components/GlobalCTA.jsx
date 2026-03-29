import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const GlobalCTA = () => {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';

  // Do not render universal CTA on contact page since contact already has its own heavy forms
  if (isContactPage) return null;

  return (
    <section className="w-full relative py-[140px] md:py-[180px] bg-charcoal overflow-hidden px-5">
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1629815456258-05187799ce77?auto=format&fit=crop&w=1920&q=80")' }} 
      />
      <div className="absolute inset-0 bg-[#1C1C1A]/85" />
      <div className="relative z-10 max-w-[800px] mx-auto text-center flex flex-col items-center justify-center h-full">
        <motion.h2 
          initial={{ clipPath: 'inset(100% 0 0 0)', y: 20 }}
          whileInView={{ clipPath: 'inset(0% 0 0 0)', y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
          className="font-serif text-[48px] md:text-[80px] font-light text-white tracking-tight-02 leading-[1.1] mb-[32px]"
        >
          Begin Your Transformation
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="font-sans text-[17px] md:text-[19px] text-white/70 leading-[2.0] max-w-[540px] mb-[48px]"
        >
          Book your consultation with Dr. Sandeep today. Available Monday through Sunday in Gajuwaka, Visakhapatnam.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-[20px]"
        >
          <Link to="/contact" className="bg-gold text-charcoal font-sans text-[13px] font-semibold uppercase tracking-[0.12em] px-[40px] py-[16px] hover:bg-pureWhite transition-colors duration-300">
            Book Consultation
          </Link>
          <a href="tel:+916309618889" className="bg-transparent border border-pureWhite text-pureWhite font-sans text-[13px] font-semibold uppercase tracking-[0.12em] px-[40px] py-[16px] hover:border-gold hover:text-gold transition-colors duration-300">
            Call Us Now
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GlobalCTA;
