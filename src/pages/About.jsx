import { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const TypewriterText = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(index));
      index++;
      if (index >= text.length) {
        clearInterval(typingInterval);
        setTimeout(() => setShowCursor(false), 2000);
      }
    }, 40);

    return () => clearInterval(typingInterval);
  }, [text]);

  return (
    <div className="font-serif italic text-[28px] text-[#4A4A48] inline-flex">
      {displayedText}
      {showCursor && <span className="text-gold animate-pulse">|</span>}
    </div>
  );
};

const About = () => {
  const timelineRef = useRef(null);
  const isTimelineInView = useInView(timelineRef, { once: true, margin: "0px 0px -200px 0px" });

  const timelineData = [
    { year: "2012", title: "MBBS Graduation", desc: "Graduated from NTR Health University, establishing a strong clinical foundation." },
    { year: "2018", title: "MD Dermatology", desc: "Specialized with distinction, mastering complex dermatological pathologies." },
    { year: "2020", title: "Clinic Foundation", desc: "Opened Visakhapatnam's only comprehensive Laser clinic in Gajuwaka." },
    { year: "2023", title: "1000+ Transformations", desc: "Reached a major milestone of patient trust and proven clinical results." }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="bg-ivory pt-[80px]"
    >
      {/* SECTION 1 - DOCTOR HERO */}
      <section className="bg-ivory pt-[160px] pb-[80px] md:pb-0 px-5 flex flex-col md:flex-row max-w-[1200px] mx-auto min-h-[700px]">
        {/* Left Side: Portrait */}
        <div className="w-full md:w-[45%] flex justify-center md:justify-start relative mb-[60px] md:mb-0">
          <div className="relative w-[500px] h-[620px] max-w-full">
            <div className="absolute inset-0 bg-gradient-to-b from-[#F5F2EC] to-pureWhite -z-10" />
            <img src="/dr-sandeep.jpg" alt="Dr. Sandeep Portrait" className="w-full h-full object-cover border-[4px] border-gold" />
            
            {/* Floating Badge */}
            <div className="absolute -bottom-[20px] lg:-left-[40px] left-[20px] bg-pureWhite shadow-[0_8px_32px_rgba(28,28,26,0.15)] px-[20px] py-[16px] animate-[pulse-subtle_4s_ease-in-out_infinite]">
              <p className="font-sans text-[11px] uppercase text-gold tracking-[0.2em] mb-[4px]">MD DERMATOLOGY</p>
              <h3 className="font-serif text-[22px] text-charcoal font-semibold">Dr. Sandeep</h3>
            </div>
          </div>
        </div>

        {/* Right Side: Info */}
        <div className="w-full md:w-[55%] md:pl-[80px] flex flex-col justify-center">
          <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">ABOUT THE DOCTOR</h5>
          <h1 className="font-serif text-[64px] font-normal text-charcoal leading-[1.1] mb-[24px]">Dr. Sandeep</h1>
          
          <div className="flex flex-col space-y-[8px] mb-[24px]">
            <p className="font-sans text-[16px] text-[#4A4A48]">MBBS — NTR Health University 2012</p>
            <p className="font-sans text-[16px] text-[#4A4A48]">MD Dermatology — NTR Health University 2018</p>
          </div>

          <div className="w-[80px] h-[1px] bg-gold mb-[32px]" />

          <TypewriterText text="Vizag's most trusted skin and hair specialist." />
        </div>
      </section>

      {/* SECTION 2 - STORY & MISSION */}
      <section className="bg-[#FAFAF8] py-[120px] px-5 text-center">
        <div className="max-w-[720px] mx-auto">
          <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">OUR STORY</h5>
          <h2 className="font-serif text-[64px] font-normal text-charcoal mb-[48px] leading-tight">About the Clinic</h2>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="flex flex-col items-center">
            <p className="font-sans text-[17px] text-[#4A4A48] leading-[2.0] text-left w-full">
              Our clinic was born from a singular vision: to elevate dermatological care in Visakhapatnam to international standards. Located optimally in Gajuwaka, we recognized a massive void in high-end, effective, and rigorously clinical laser therapies outside metropolitan hubs. 
            </p>
            <div className="w-[40px] h-[1px] bg-gold my-[32px]" />
            <p className="font-sans text-[17px] text-[#4A4A48] leading-[2.0] text-left w-full">
              Dr. Sandeep’s philosophy rejects the “one-size-fits-all” aesthetic. We believe your skin and hair are entirely unique biological landscapes requiring deep, personalized protocol mapping. Through our exclusive focus on science-backed methods, we guarantee outcomes over false promises.
            </p>
            <div className="w-[40px] h-[1px] bg-gold my-[32px]" />
            <p className="font-sans text-[17px] text-[#4A4A48] leading-[2.0] text-left w-full">
              Today, as the only dedicated full-suite Laser Clinic in the region, we continue to invest strictly in FDA-approved technology to provide transformative, long-lasting clinical results with zero compromises on patient safety and luxury experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3 - QUALIFICATIONS TIMELINE */}
      <section className="bg-ivory py-[120px] px-5 overflow-hidden">
        <div className="max-w-[1000px] mx-auto text-center" ref={timelineRef}>
           <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">JOURNEY</h5>
           <h2 className="font-serif text-[64px] font-normal text-charcoal mb-[80px]">Qualifications</h2>

           <div className="relative min-h-[600px] flex flex-col items-center">
             {/* Center Line drawing animation */}
             <div className="absolute top-0 bottom-0 left-[20px] md:left-1/2 w-[1px] bg-gold/20 -translate-x-1/2" />
             <motion.div 
               className="absolute top-0 left-[20px] md:left-1/2 w-[1px] bg-gold -translate-x-1/2" 
               initial={{ height: "0%" }}
               animate={isTimelineInView ? { height: "100%" } : {}}
               transition={{ duration: 2, ease: "easeOut" }}
             />

             {timelineData.map((item, idx) => {
               const isEven = idx % 2 === 0;
               return (
                 <div key={idx} className="relative w-full flex justify-between items-center mb-[60px]">
                   <div className="absolute left-[20px] md:left-1/2 w-[12px] h-[12px] bg-gold rounded-full -translate-x-1/2 z-10 animate-[pulse-glow_2s_ease-in-out_infinite]" />
                   
                   <motion.div 
                     initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true, margin: "-100px" }}
                     transition={{ duration: 0.6, delay: idx * 0.3 }}
                     className={`w-[calc(100%-40px)] md:w-[45%] bg-pureWhite p-[28px] md:px-[32px] shadow-[0_4px_24px_rgba(28,28,26,0.08)] ml-auto md:ml-0 md:mr-0 text-left ${!isEven ? 'md:ml-auto' : ''}`}
                   >
                     <p className="font-serif text-[36px] font-normal text-gold mb-2">{item.year}</p>
                     <h4 className="font-serif text-[22px] font-medium text-charcoal mb-2">{item.title}</h4>
                     <p className="font-sans text-[14px] text-[#4A4A48] leading-[1.8]">{item.desc}</p>
                   </motion.div>
                 </div>
               );
             })}
           </div>
        </div>
      </section>

      {/* SECTION 4 - CLINIC PHOTOS COLLAGE */}
      <section className="bg-ivory py-[120px] px-5 hidden md:block select-none overflow-hidden">
         <div className="text-center mb-[80px]">
            <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">OUR CLINIC</h5>
            <h2 className="font-serif text-[64px] font-normal text-charcoal">The Space</h2>
         </div>
         
         <motion.div 
           initial={{ opacity: 0, x: -80 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           className="relative w-[720px] h-[600px] mx-auto"
         >
            <img src="https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&w=800&q=80" className="absolute top-[60px] left-[60px] w-[480px] h-[420px] object-cover border-[10px] border-pureWhite shadow-[0_20px_60px_rgba(28,28,26,0.15)] z-[1] transition-transform duration-400 hover:scale-105 hover:z-[5]" alt="Space 1" />
            
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80" className="absolute top-0 left-0 w-[260px] h-[200px] object-cover border-[10px] border-pureWhite shadow-[0_12px_40px_rgba(28,28,26,0.18)] translate-y-[-10px] -rotate-6 z-[2] transition-transform duration-400 hover:scale-[1.03] hover:z-[5]" alt="Space 2" />
            
            <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80" className="absolute bottom-0 right-0 w-[280px] h-[220px] object-cover border-[10px] border-pureWhite shadow-[0_12px_40px_rgba(28,28,26,0.18)] rotate-3 z-[2] transition-transform duration-400 hover:scale-[1.03] hover:z-[5]" alt="Space 3" />

            <div className="absolute top-[30px] left-[300px] w-[10px] h-[10px] rounded-full bg-gold/50 z-[3]" />
            <div className="absolute bottom-[200px] right-[100px] w-[10px] h-[10px] rounded-full bg-gold/50 z-[3]" />
            <div className="absolute top-[400px] left-[150px] w-[10px] h-[10px] rounded-full bg-gold/50 z-[3]" />
         </motion.div>

         {/* Mobile Fallback */}
         <div className="md:hidden flex flex-col space-y-6">
            <img src="https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&w=800&q=80" className="w-full border-[10px] border-pureWhite shadow-xl" alt="Space 1" />
            <img src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80" className="w-full border-[10px] border-pureWhite shadow-xl" alt="Space 2" />
            <img src="https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80" className="w-full border-[10px] border-pureWhite shadow-xl" alt="Space 3" />
         </div>

      </section>

    </motion.div>
  );
};

export default About;
