import { motion } from 'framer-motion';

const StarCluster = () => (
  <div className="flex space-x-[2px] mb-4">
    {[...Array(5)].map((_, j) => (
      <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#C9A96E" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
      </svg>
    ))}
  </div>
);

const Testimonials = () => {
  const reviews = [
    { text: "The exact attention to detail and personalized care I received completely changed my skin. It feels like a high-end experience from the moment you walk in.", name: "Aariti Reddy", treat: "Laser Resurfacing" },
    { text: "Dr. Sandeep transformed my approach to skin health. The laser treatments are the most advanced in the city, and the results speak for themselves.", name: "Vikram S.", treat: "Acne Scar Treatment" },
    { text: "I trust no one else with my skin. The calmness, the expertise, and the genuinely phenomenal results are why I keep coming back.", name: "Priya M.", treat: "Anti-Aging Protocols" },
    { text: "Finally an international standard clinic in Vizag. The staff is impeccable and the results are unmatched anywhere else in the state.", name: "Sneha G.", treat: "PRP Hair Therapy" },
    { text: "My skin pigmentation was a huge insecurity for years. The personalized care plan Dr. Sandeep gave me faded it entirely within months.", name: "Rajesh K.", treat: "Chemical Peels" },
    { text: "Never felt this confident before. The clinic aesthetic alone puts you at ease, but the dermatological precision is what keeps you loyal.", name: "Divya N.", treat: "Laser Hair Reduction" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="bg-ivory pt-[140px] min-h-screen pb-[120px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-[48px] text-center mb-[80px]">
        <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">REAL PATIENT STORIES</h5>
        <h1 className="font-serif text-[72px] text-charcoal font-light leading-tight">Patient Reviews</h1>
      </div>

      {/* SECTION 1 - RATING AGGREGATES */}
      <section className="max-w-[1000px] mx-auto px-5 mb-[120px]">
        <div className="flex flex-col md:flex-row justify-center items-center gap-[32px]">
          
          <div className="w-full md:w-1/3 bg-pureWhite p-[40px] md:p-[48px] shadow-[0_4px_24px_rgba(28,28,26,0.08)] flex flex-col items-center">
            <span className="font-sans text-[11px] uppercase text-gold tracking-[0.2em] mb-4">Google</span>
            <span className="font-serif text-[64px] text-charcoal leading-none mb-4">4.9</span>
            <StarCluster />
            <span className="font-sans text-[13px] text-[#8A8A88]">Based on 642 reviews</span>
          </div>

          <div className="w-full md:w-1/3 bg-pureWhite p-[40px] md:p-[48px] shadow-[0_4px_24px_rgba(28,28,26,0.08)] flex flex-col items-center transform md:-translate-y-8">
            <span className="font-sans text-[11px] uppercase text-gold tracking-[0.2em] mb-4">Justdial</span>
            <span className="font-serif text-[64px] text-charcoal leading-none mb-4">4.8</span>
            <StarCluster />
            <span className="font-sans text-[13px] text-[#8A8A88]">Based on 428 reviews</span>
          </div>

          <div className="w-full md:w-1/3 bg-pureWhite p-[40px] md:p-[48px] shadow-[0_4px_24px_rgba(28,28,26,0.08)] flex flex-col items-center">
            <span className="font-sans text-[11px] uppercase text-gold tracking-[0.2em] mb-4">Practo</span>
            <span className="font-serif text-[64px] text-charcoal leading-none mb-4">5.0</span>
            <StarCluster />
            <span className="font-sans text-[13px] text-[#8A8A88]">Verified Consultations</span>
          </div>

        </div>
      </section>

      {/* SECTION 2 - REVIEW CARDS */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          {reviews.map((rev, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-pureWhite p-[40px] shadow-[0_4px_24px_rgba(28,28,26,0.04)] flex flex-col justify-between"
            >
              <div>
                <StarCluster />
                <p className="font-sans text-[15px] italic text-[#4A4A48] leading-[1.9] mb-[40px]">
                  "{rev.text}"
                </p>
              </div>
              <div>
                <div className="w-[40px] h-[1px] bg-gold/50 mb-[16px]" />
                <h4 className="font-sans text-[13px] uppercase text-charcoal tracking-[0.1em] mb-[4px]">{rev.name}</h4>
                <p className="font-sans text-[12px] text-gold">{rev.treat}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </motion.div>
  );
};

export default Testimonials;
