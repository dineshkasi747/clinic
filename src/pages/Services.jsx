import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCards = [
    {
      title: "Skin Treatments",
      imgUrl: "https://images.unsplash.com/photo-1512496015851-a1fbaf3b79ce?auto=format&fit=crop&w=1200&q=80",
      desc: "Advanced protocols for clearing acne, reducing pigmentation, and restoring your skin's natural luminance.",
      list: ["Acne & Scarring", "Hyperpigmentation", "Skin Brightening"],
      widthClass: "w-full md:w-[60%]"
    },
    {
      title: "Laser Treatments",
      imgUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80",
      desc: "Visakhapatnam's most advanced laser technologies for resurfacing and permanent reduction.",
      list: ["Laser Hair Reduction", "Laser Resurfacing", "Tattoo Removal"],
      widthClass: "w-full md:w-[38%]"
    },
    {
      title: "Hair Treatments",
      imgUrl: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=800&q=80",
      desc: "Clinical solutions to arrest hair fall, stimulate follicles, and improve scalp health.",
      list: ["PRP Therapy", "Advanced GFC", "Dandruff Treatment"],
      widthClass: "w-full md:w-[32%]"
    },
    {
      title: "Hair Transplant",
      imgUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
      desc: "Surgical precision for permanent, natural-looking hair restoration performed by Dr. Sandeep.",
      list: ["FUE Technique", "Eyebrow Transplant", "Beard Restoration"],
      widthClass: "w-full md:w-[32%]"
    },
    {
      title: "Anti-Aging",
      imgUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      desc: "Refine lines, restore volume, and achieve a youthful contour with subtle, expert enhancements.",
      list: ["Botox Injections", "Dermal Fillers", "Thread Lifts"],
      widthClass: "w-full md:w-[32%]"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="bg-ivory min-h-screen"
    >
      {/* SECTION 1 - HERO */}
      <section className="relative w-full flex flex-col items-center justify-center pt-[180px] pb-[120px] min-h-[420px] px-5 text-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1920&q=80")' }} 
        />
        <div className="absolute inset-0 bg-[#1C1C1A]/85" />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-[12px] md:text-[14px] uppercase text-gold tracking-[0.2em] mb-6 font-semibold"
          >
            WHAT WE OFFER
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="font-serif text-[64px] md:text-[96px] text-white font-light leading-[1.05] mb-[24px]"
          >
            Our Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="font-sans text-[17px] md:text-[20px] text-white/70 max-w-[640px] leading-[1.9]"
          >
            Comprehensive, world-class dermatological solutions tailored exclusively to your unique biology.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2 - SERVICES HUB GRID */}
      <section className="py-[120px] max-w-[1200px] mx-auto px-5 md:px-[48px]">
        <div className="flex flex-col space-y-[2%] md:space-y-0">
          
          {/* Top Row (2 items) */}
          <div className="flex flex-col md:flex-row justify-between mb-0 md:mb-[2%] space-y-12 md:space-y-0">
            {serviceCards.slice(0, 2).map((card, idx) => (
              <ServiceDetailsCard key={idx} card={card} heightClass="h-[380px]" index={idx} />
            ))}
          </div>

          {/* Bottom Row (3 items) */}
          <div className="flex flex-col md:flex-row justify-between space-y-12 md:space-y-0">
            {serviceCards.slice(2, 5).map((card, idx) => (
              <ServiceDetailsCard key={idx + 2} card={card} heightClass="h-[280px]" index={idx + 2} />
            ))}
          </div>

        </div>
      </section>
    </motion.div>
  );
};

const ServiceDetailsCard = ({ card, heightClass, index }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className={`${card.widthClass} flex flex-col group cursor-pointer`}
  >
    <div className={`relative overflow-hidden ${heightClass} mb-[28px]`}>
      <img src={card.imgUrl} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
    <div className="flex flex-col px-2">
      <h3 className="font-serif text-[24px] text-charcoal mb-[12px]">{card.title}</h3>
      <p className="font-sans text-[15px] text-[#4A4A48] leading-[1.9] mb-[20px]">{card.desc}</p>
      <ul className="mb-[24px] space-y-[8px]">
        {card.list.map((item, i) => (
          <li key={i} className="font-sans text-[13px] text-[#8A8A88] pl-[12px] border-l-[1px] border-gold">
            {item}
          </li>
        ))}
      </ul>
      <Link to="/contact" className="text-gold font-sans text-[13px] font-semibold uppercase tracking-[0.12em] w-max group/link relative flex items-center">
        Explore Treatment <span className="ml-2 transition-transform duration-300 group-hover/link:translate-x-1.5">→</span>
      </Link>
    </div>
  </motion.div>
);

export default Services;
