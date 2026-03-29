import { useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', treatment: '', date: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, loading, success

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="bg-ivory"
    >
      {/* SECTION 1 - PAGE HEADER */}
      <section className="relative w-full flex flex-col items-center justify-center pt-[180px] pb-[120px] min-h-[420px] px-5 text-center overflow-hidden">
        {/* Background Image with Dark Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&w=1920&q=80")' }} 
        />
        <div className="absolute inset-0 bg-[#1C1C1A]/85" />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.h5 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-[12px] md:text-[14px] uppercase text-gold tracking-[0.2em] mb-6 font-semibold"
          >
            GET IN TOUCH
          </motion.h5>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="font-serif text-[64px] md:text-[96px] text-white font-light leading-[1.05]"
          >
            Contact Us
          </motion.h1>
         </div>
      </section>

      {/* SECTION 2 - INFO & FORM */}
      <section className="relative w-full py-[120px] px-5 bg-ivory overflow-hidden">
        {/* Silent looper background */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover opacity-15 pointer-events-none z-0 mix-blend-multiply"
          src="https://www.w3schools.com/html/mov_bbb.mp4" /* Placeholder for clinic interior moving */
        />
        
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between relative z-10">
          
          {/* LEFT COLUMN: INFO */}
          <div className="w-full md:w-[40%] mb-16 md:mb-0">
            <h2 className="font-serif text-[36px] text-charcoal">Clinic Information</h2>
            <div className="w-[60px] h-[1px] bg-gold my-[24px]" />
            <div className="space-y-[16px]">
              <p className="font-sans text-[16px] text-[#4A4A48] leading-[2.0]">
                Dr. Sandeep Skin Hair & Laser Clinic<br/>
                Opposite Lifestyle Building<br/>
                Gajuwaka, Visakhapatnam 530026
              </p>
              <a href="tel:+916309618889" className="block font-sans text-[16px] text-[#4A4A48] hover:text-gold transition-colors">+91 63096 18889</a>
              <a href="https://wa.me/916309618889" className="block font-sans text-[16px] text-[#4A4A48] hover:text-gold transition-colors">WhatsApp Us</a>
            </div>

            <div className="mt-[32px] w-full max-w-[320px] mb-[32px]">
               <div className="flex border-b border-ivory justify-between py-[8px]">
                 <span className="font-sans text-[13px] text-[#8A8A88] uppercase tracking-[0.1em]">Mon - Sat</span>
                 <span className="font-sans text-[14px] text-charcoal">10:00 AM - 8:00 PM</span>
               </div>
               <div className="flex justify-between py-[8px]">
                 <span className="font-sans text-[13px] text-[#8A8A88] uppercase tracking-[0.1em]">Sunday</span>
                 <span className="font-sans text-[14px] text-charcoal">10:00 AM - 2:00 PM</span>
               </div>
            </div>

            <div className="w-[320px] h-[200px] border-[4px] border-gold border-solid">
              <img src="https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&w=640&q=80" alt="Clinic Exterior" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* RIGHT COLUMN: FORM */}
          <div className="w-full md:w-[55%]">
            <h2 className="font-serif text-[36px] text-charcoal mb-[40px]">Book a Consultation</h2>
            
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="bg-white p-8 h-full min-h-[400px] flex flex-col justify-center shadow-lg"
              >
                 <h2 className="font-serif text-[48px] text-charcoal mb-4">Thank you.</h2>
                 <p className="font-sans text-[17px] text-[#4A4A48]">Your consultation request has been received. Our team will contact you shortly to confirm your appointment.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col space-y-[32px] bg-white/50 p-8 md:p-12 shadow-[0_10px_40px_rgba(28,28,26,0.05)] backdrop-blur-sm">
                
                <div className="flex flex-col relative group">
                  <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8A8A88] mb-2 pointer-events-none">Full Name</label>
                  <input required type="text" className="bg-transparent border-b border-[#D4CFC8] py-2 font-sans text-[16px] text-charcoal placeholder-[#C4BFB9] transition-colors focus:border-gold outline-none peer" placeholder="John Doe" />
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold scale-x-0 origin-left transition-transform duration-300 peer-focus:scale-x-100" />
                </div>

                <div className="flex flex-col relative group">
                  <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8A8A88] mb-2 pointer-events-none">Phone Number</label>
                  <input required type="tel" className="bg-transparent border-b border-[#D4CFC8] py-2 font-sans text-[16px] text-charcoal placeholder-[#C4BFB9] transition-colors focus:border-gold outline-none peer" placeholder="+91" />
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold scale-x-0 origin-left transition-transform duration-300 peer-focus:scale-x-100" />
                </div>

                <div className="flex flex-col relative group">
                  <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8A8A88] mb-2 pointer-events-none">Treatment Interested In</label>
                  <select required className="bg-transparent border-b border-[#D4CFC8] py-2 font-sans text-[16px] text-charcoal placeholder-[#C4BFB9] transition-colors focus:border-gold outline-none peer appearance-none cursor-pointer">
                    <option value="" disabled selected hidden>Select a Service</option>
                    <option value="skin">Skin Treatments</option>
                    <option value="hair">Hair Treatments</option>
                    <option value="laser">Laser Treatments</option>
                    <option value="other">Other / Consultation</option>
                  </select>
                  <div className="absolute right-0 top-[35px] pointer-events-none text-gold">▼</div>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gold scale-x-0 origin-left transition-transform duration-300 peer-focus:scale-x-100" />
                </div>

                <div className="flex flex-col relative group">
                  <label className="font-sans text-[11px] uppercase tracking-[0.15em] text-[#8A8A88] mb-2 pointer-events-none">Message (Optional)</label>
                  <textarea rows={4} className="bg-transparent border-b border-[#D4CFC8] py-2 font-sans text-[16px] text-charcoal placeholder-[#C4BFB9] transition-colors focus:border-gold outline-none peer resize-none" placeholder="How can we help you?" />
                  <span className="absolute bottom-[4px] left-0 w-full h-[1px] bg-gold scale-x-0 origin-left transition-transform duration-300 peer-focus:scale-x-100" />
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full bg-charcoal text-pureWhite font-sans text-[13px] font-semibold uppercase tracking-[0.12em] py-[18px] transition-colors hover:bg-gold mt-4 flex items-center justify-center min-h-[56px]"
                >
                  {status === 'loading' ? (
                    <div className="w-[20px] h-[20px] rounded-full border border-pureWhite border-t-gold animate-spin" />
                  ) : (
                    "Submit Request"
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 3 - GOOGLE MAPS */}
      <section className="w-full bg-ivory pb-[80px]">
        <h5 className="font-sans pl-5 md:pl-12 text-[11px] font-semibold text-gold tracking-[0.2em] uppercase pb-[24px]">FIND US</h5>
        <div className="w-full h-[440px] border border-gold/40 relative pointer-events-none md:pointer-events-auto">
          {/* Using placeholder iframe for the user to replace with actual Embed */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1m2!1s0x3a3a4c0000000000%3A0x0!2zMTfCsDQxJzM2LjAiTiA4M8KwMTInMTYuMCJF!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* SECTION 4 - QUICK CONTACT */}
      <section className="bg-blush pt-[100px] pb-[100px] px-5">
        <div className="max-w-[800px] mx-auto flex flex-col md:flex-row justify-center items-center gap-[20px]">
           <a href="tel:+916309618889" className="w-[200px] h-[56px] bg-charcoal text-pureWhite font-sans text-[13px] uppercase flex items-center justify-center hover:bg-gold transition-colors duration-300">Call Now</a>
           <a href="https://wa.me/916309618889" className="w-[200px] h-[56px] bg-[#4A5C4E] text-pureWhite font-sans text-[13px] uppercase flex items-center justify-center hover:bg-charcoal transition-colors duration-300">WhatsApp</a>
           <a href="mailto:contact@drsandeepclinic.com" className="w-[200px] h-[56px] bg-gold text-pureWhite font-sans text-[13px] uppercase flex items-center justify-center hover:bg-charcoal transition-colors duration-300">Email Us</a>
        </div>
      </section>

    </motion.div>
  );
};

export default Contact;
