import { useEffect, useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ImgComparisonSlider } from '@img-comparison-slider/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Link } from 'react-router-dom';

const AnimatedCounter = ({ from, to, duration, formatStr }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  useEffect(() => {
    if (!isInView) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeProgress * (to - from) + from));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}{formatStr}</span>;
}

const ServiceCard = ({ title, imgUrl, index, widthClass, heightClass }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, rotate: 1.5 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.1 }}
      className={`group relative overflow-hidden ${widthClass} ${heightClass}`}
    >
      <img src={imgUrl} alt={title} className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1A]/85 to-transparent h-[45%] mt-auto" />
      <div className="absolute bottom-0 left-0 p-6 flex flex-col items-start w-full">
        <h3 className="font-serif text-[28px] font-medium text-pureWhite mb-1">
          {title}
          <span className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-2 text-gold absolute">→</span>
        </h3>
        <div className="w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-[40px]" />
      </div>
    </motion.div>
  );
}

const Home = () => {
  const [activeThumb, setActiveThumb] = useState(0);

  const beforeAfterData = [
    { before: 'https://images.unsplash.com/photo-1512496015851-a1fbaf3b79ce?auto=format&fit=crop&w=800&q=80', after: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80', title: 'Acne Treatment' },
    { before: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80', after: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80', title: 'Skin Pigmentation' },
    { before: 'https://images.unsplash.com/photo-1607503873903-14be4e1121d4?auto=format&fit=crop&w=800&q=80', after: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&w=800&q=80', title: 'Laser Resurfacing' },
    { before: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=800&q=80', after: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80', title: 'Cosmetology' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-ivory"
    >
      {/* SECTION 1 - HERO */}
      <section className="relative w-full h-[100vh] flex flex-col md:flex-row overflow-hidden bg-ivory">
        <div className="relative w-full md:w-[55%] h-[50vh] md:h-full flex flex-col justify-center px-5 md:px-0 md:pl-[80px] lg:pl-[120px] pt-[160px] pb-0 z-10 bg-ivory">
          
          <motion.p 
            className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-4"
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
          >
            VISAKHAPATNAM'S TRUSTED DERMATOLOGIST
          </motion.p>

          <div className="font-serif font-light text-[42px] md:text-[64px] lg:text-[108px] text-charcoal leading-[1.1] tracking-tight-03">
            <div className="overflow-hidden">
              <motion.div initial={{ y: 120 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1], delay: 0.4 }}>
                Your Skin.
              </motion.div>
            </div>
            <div className="overflow-hidden">
              <motion.div initial={{ y: 120 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1], delay: 0.55 }}>
                Deserves
              </motion.div>
            </div>
            <div className="overflow-hidden">
              <motion.div initial={{ y: 120 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1], delay: 0.7 }}>
                Excellence.
              </motion.div>
            </div>
          </div>

          <motion.div className="w-[80px] h-[1px] bg-gold mt-6 mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.9 }} />

          <motion.p className="font-sans text-[17px] text-[#4A4A48] leading-[2.0] max-w-[400px] mb-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.0 }}>
            Expert skin, hair and laser treatments by Dr. Sandeep MD DVL.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.1 }}>
            <Link to="/contact" className="group inline-flex items-center text-charcoal font-sans text-[13px] font-semibold uppercase tracking-[0.12em] relative">
              Book Consultation
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1.5">→</span>
              <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-gold scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          </motion.div>
        </div>

        <motion.div className="hidden md:block absolute left-[55%] top-0 w-[1px] h-full bg-gold/40 z-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.8 }} />

        <div className="relative w-full md:w-[45%] h-[50vh] md:h-full overflow-hidden">
          <motion.div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")' }} animate={{ scale: [1.0, 1.08] }} transition={{ duration: 10, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }} />
        </div>
      </section>

      {/* SECTION 2 - FLOATING STATISTICS */}
      <section className="relative z-20 mt-[-60px] max-w-[800px] mx-auto px-5 xl:px-0">
        <div className="bg-pureWhite shadow-[0_20px_60px_rgba(28,28,26,0.10)] px-6 py-[48px] md:px-[64px] flex flex-wrap md:flex-nowrap flex-row justify-center md:justify-between items-center gap-6">
          <div className="flex flex-col items-center w-[40%] md:w-auto">
            <span className="font-serif text-[64px] text-gold font-normal leading-none mb-2"><AnimatedCounter from={0} to={1000} duration={1500} formatStr="+" /></span>
            <span className="font-sans text-[12px] text-charcoal uppercase tracking-[0.15em] text-center">Patients</span>
          </div>
          <div className="hidden md:block w-[1px] h-[40px] bg-gold" />
          <div className="flex flex-col items-center w-[40%] md:w-auto">
            <span className="font-serif text-[64px] text-gold font-normal leading-none mb-2"><AnimatedCounter from={0} to={10} duration={1500} formatStr="+" /></span>
            <span className="font-sans text-[12px] text-charcoal uppercase tracking-[0.15em] text-center">Years Experience</span>
          </div>
          <div className="hidden md:block w-[1px] h-[40px] bg-gold" />
          <div className="flex flex-col items-center w-full mt-6 md:mt-0 md:w-auto">
            <span className="font-serif text-[64px] text-gold font-normal leading-none mb-2"><AnimatedCounter from={0} to={4} duration={1000} formatStr=".9★" /></span>
            <span className="font-sans text-[12px] text-charcoal uppercase tracking-[0.15em] text-center">Google Rating</span>
          </div>
        </div>
      </section>

      {/* SECTION 3 - SERVICES - EDITORIAL ASYMMETRIC GRID */}
      <section className="py-[120px] max-w-[1200px] mx-auto px-5 md:px-[48px] overflow-hidden bg-ivory">
        <div className="mb-[32px]">
          <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">TREATMENTS</h5>
          <h2 className="font-serif text-[72px] text-charcoal font-normal leading-tight max-w-[600px] mb-[32px]">What We Treat</h2>
          <p className="font-sans text-[17px] text-[#4A4A48] max-w-[600px] leading-[2.0]">We bring international standards of skin, hair, and laser care exclusively to Visakhapatnam.</p>
        </div>

        <div className="flex flex-col space-y-[2%] md:space-y-0">
          <div className="flex flex-col md:flex-row justify-between mb-0 md:mb-[2%] space-y-4 md:space-y-0">
            <ServiceCard title="Skin Treatments" imgUrl="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80" index={1} widthClass="w-full md:w-[60%]" heightClass="h-[480px]" />
            <ServiceCard title="Laser Treatments" imgUrl="/hydrafacial.jpeg" index={2} widthClass="w-full md:w-[38%]" heightClass="h-[480px]" />
          </div>
          <div className="flex flex-col md:flex-row justify-between space-y-4 md:space-y-0">
            <ServiceCard title="Hair Treatments" imgUrl="https://images.unsplash.com/photo-1620331311520-246422fd82f9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" index={3} widthClass="w-full md:w-[32%]" heightClass="h-[320px]" />
            <ServiceCard title="Hair Transplant" imgUrl="/hair.jpg" index={4} widthClass="w-full md:w-[32%]" heightClass="h-[320px]" />
            <ServiceCard title="Anti-Aging" imgUrl="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" index={5} widthClass="w-full md:w-[32%]" heightClass="h-[320px]" />
          </div>
        </div>
      </section>

      {/* SECTION 4 - ABOUT - CINEMATIC SPLIT */}
      <section className="relative w-full bg-charcoal min-h-[700px] flex flex-col md:flex-row mt-12 overflow-hidden"
        style={{ clipPath: 'polygon(0 80px, 100% 0, 100% 100%, 0 100%)' }}
      >
        <div className="relative w-full md:w-[55%] min-h-[500px] md:min-h-[700px]">
          <motion.div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url("/dr-sandeep.jpg")' }}
            animate={{ scale: [1.0, 1.05] }}
            transition={{ duration: 12, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal w-[30%] right-0 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent h-[25%] bottom-0 mt-auto" />
          
          <motion.div 
            initial={{ x: '100%' }}
            whileInView={{ x: '100%' }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-0 bg-charcoal hidden"
          />
        </div>
        <div className="w-full md:w-[45%] bg-charcoal px-5 md:pl-[48px] md:pr-[64px] py-[80px] md:py-[140px] flex flex-col">
          <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">ABOUT</h5>
          <h2 className="font-serif text-[56px] text-pureWhite font-normal leading-[1.1] mb-[24px]">Meet Dr. Sandeep</h2>
          <div className="w-[60px] h-[1px] bg-gold mb-[32px]" />
          <p className="font-sans text-[17px] text-pureWhite/65 leading-[2.0] mb-[48px]">
            Driven by a commitment to perfection, Dr. Sandeep brings world-class dermatological solutions backed by deep clinical expertise to Visakhapatnam.
          </p>
          <div className="space-y-[12px] mb-[48px]">
            <p className="font-sans text-[14px] text-pureWhite/80 pl-[12px] border-l-[2px] border-gold">MBBS, 2012 — NTR Health University</p>
            <p className="font-sans text-[14px] text-pureWhite/80 pl-[12px] border-l-[2px] border-gold">MD Dermatology, 2018 — NTR Health University</p>
            <p className="font-sans text-[14px] text-pureWhite/80 pl-[12px] border-l-[2px] border-gold">Only Laser Clinic in Gajuwaka</p>
            <p className="font-sans text-[14px] text-pureWhite/80 pl-[12px] border-l-[2px] border-gold">1000+ Patients Treated.</p>
          </div>
          <Link to="/about" className="group inline-flex items-center text-gold font-sans text-[13px] font-semibold uppercase tracking-[0.12em] relative w-max">
            Read the full story
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            <span className="absolute -bottom-1 left-0 w-full h-[1px] bg-gold scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />
          </Link>
        </div>
      </section>

      {/* SECTION 5 - BEFORE AND AFTER - CINEMATIC */}
      <section className="bg-ivory pt-[140px] pb-[100px]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-[48px] flex flex-col items-center">
          <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px] text-center">REAL RESULTS</h5>
          <h2 className="font-serif text-[80px] text-charcoal font-light leading-tight text-center mb-[32px]">Before & After</h2>
          <p className="font-sans text-[17px] text-[#4A4A48] text-center mb-[40px]">Every result is from a real patient of Dr. Sandeep's clinic.</p>

          <div className="w-full max-w-[900px] h-auto mx-auto shadow-2xl relative">
            <ImgComparisonSlider hover="hover" className="w-full h-[300px] md:h-[560px] object-cover rounded-none focus:outline-none">
              <img slot="first" src={beforeAfterData[activeThumb].before} className="w-full h-full object-cover" />
              <img slot="second" src={beforeAfterData[activeThumb].after} className="w-full h-full object-cover" />
              <div slot="handle" className="flex items-center justify-center w-[2px] h-full bg-gold absolute top-0 -ml-[1px]">
                 <div className="w-[44px] h-[44px] rounded-full bg-gold flex items-center justify-center cursor-ew-resize shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
                 </div>
              </div>
            </ImgComparisonSlider>
            <div className="absolute bottom-4 left-4 bg-charcoal/80 text-pureWhite font-sans text-[11px] uppercase p-2 tracking-widest z-10 pointer-events-none">BEFORE</div>
            <div className="absolute bottom-4 right-4 bg-charcoal/80 text-pureWhite font-sans text-[11px] uppercase p-2 tracking-widest z-10 pointer-events-none">AFTER</div>
          </div>

          <div className="w-full max-w-[900px] mx-auto mt-[64px]">
            <Swiper spaceBetween={20} slidesPerView={2} breakpoints={{ 640: { slidesPerView: 3 }, 1024: { slidesPerView: 4.5 } }} className="px-1 py-1">
              {beforeAfterData.map((item, idx) => (
                <SwiperSlide key={idx} onClick={() => setActiveThumb(idx)} className="cursor-pointer">
                  <div className={`relative w-full h-[240px] md:w-[200px] md:h-[240px] overflow-hidden transition-all duration-300 ${activeThumb === idx ? 'border-[3px] border-gold border-solid scale-[0.98]' : 'hover:opacity-80'}`}>
                    <img src={item.after} alt={item.title} className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 w-full bg-charcoal/90 text-pureWhite text-center py-2 font-sans text-[11px] tracking-wider uppercase">{item.title}</div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* SECTION 6 - TESTIMONIALS - PULL QUOTE STYLE */}
      <section className="bg-blush pt-[160px] pb-[160px] px-5">
        <div className="max-w-[700px] mx-auto flex flex-col items-center">
          <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px] text-center">PATIENT STORIES</h5>
          <h2 className="font-serif text-[72px] text-charcoal font-normal leading-tight text-center mb-[80px]">What Our Patients Say</h2>
          
          <div className="space-y-[80px] w-full">
            {[1, 2, 3].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="relative w-full text-center"
              >
                <div className="absolute top-0 left-[-40px] md:left-[-60px] font-serif text-[120px] font-light text-gold/20 leading-none -z-10 select-none">“</div>
                <p className="font-serif text-[24px] md:text-[28px] italic font-light text-charcoal leading-[1.6] max-w-[600px] mx-auto">
                  "{i === 0 ? "The exact attention to detail and personalized care I received completely changed my skin. It feels like a high-end experience from the moment you walk in." : i === 1 ? "Dr. Sandeep transformed my approach to skin health. The laser treatments are the most advanced in the city, and the results speak for themselves." : "I trust no one else with my skin. The calmness, the expertise, and the genuinely phenomenal results are why I keep coming back."}"
                </p>
                <div className="w-[40px] h-[1px] bg-gold mx-auto mt-[24px] mb-[24px]" />
                <p className="font-sans text-[13px] uppercase tracking-[0.1em] text-charcoal mb-[12px]"><span className="opacity-0">—</span> PATIENT NAME, Service</p>
                <div className="flex justify-center space-x-1">
                  {[...Array(5)].map((_, j) => (
                     <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill="#C9A96E" xmlns="http://www.w3.org/2000/svg"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 - PROCESS (Instead of Video since none available) */}
      <section className="bg-ivory pt-[100px] pb-[100px] px-5 overflow-hidden">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="font-serif text-[64px] font-normal text-charcoal mb-[80px]">How It Works</h2>
          <div className="flex flex-col md:flex-row justify-between items-start space-y-16 md:space-y-0 relative">
            <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[1px] border-t border-dashed border-gold/40 z-0" />
            
            {[
              { num: '01', title: 'Consultation', desc: 'A thorough and deeply personalized skin analysis to understand your unique needs.' },
              { num: '02', title: 'Treatment', desc: 'Execution using Visakhapatnam’s most advanced laser and clinical technology.' },
              { num: '03', title: 'Transformation', desc: 'Guided aftercare bringing out the excellence your skin truly deserves.' }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative z-10 w-full md:w-[30%] flex flex-col items-center flex-1"
              >
                <div className="font-serif text-[120px] font-light text-gold/20 absolute -top-[40px] md:-top-[60px] select-none pointer-events-none">{step.num}</div>
                <h3 className="font-serif text-[28px] font-medium text-charcoal mt-[40px] md:mt-[60px] mb-[16px] bg-ivory px-4">{step.title}</h3>
                <p className="font-sans text-[17px] text-[#4A4A48] leading-[2.0] bg-ivory px-4">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default Home;
