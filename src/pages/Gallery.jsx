import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImgComparisonSlider } from '@img-comparison-slider/react';

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const tabs = ['All', 'Skin', 'Hair', 'Laser'];

  const comparisons = [
    {
      cat: 'Skin',
      title: 'Acne Treatment',
      before: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=600&q=90',
      after:  'https://images.unsplash.com/photo-1588516903720-8ceb67f9ef84?auto=format&fit=crop&w=600&q=90',
    },
    {
      cat: 'Laser',
      title: 'Laser Resurfacing',
      before: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?auto=format&fit=crop&w=600&q=90',
      after:  'https://images.unsplash.com/photo-1526413232644-8a40f03cc03b?auto=format&fit=crop&w=600&q=90',
    },
    {
      cat: 'Skin',
      title: 'Pigmentation',
      before: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=600&q=90',
      after:  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=90',
    },
    {
      cat: 'Hair',
      title: 'Hair Transplant',
      before: 'https://images.unsplash.com/photo-1504703395950-b89145a5425b?auto=format&fit=crop&w=600&q=90',
      after:  'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=600&q=90',
    },
    {
      cat: 'Laser',
      title: 'Hair Reduction',
      before: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=90',
      after:  'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=600&q=90',
    },
    {
      cat: 'Skin',
      title: 'Acne Scars',
      before: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=600&q=90',
      after:  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=90',
    },
  ];

  const filteredComparisons = activeTab === 'All' ? comparisons : comparisons.filter(c => c.cat === activeTab);

  const clinicPhotos = [
    'https://images.unsplash.com/photo-1629815456258-05187799ce77?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="bg-ivory pt-[140px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-[48px] text-center mb-[60px]">
        <h5 className="font-sans text-[11px] font-semibold text-gold tracking-[0.2em] uppercase mb-[16px]">OUR WORK</h5>
        <h1 className="font-serif text-[72px] text-charcoal font-light leading-tight mb-[16px]">Gallery</h1>
        <p className="font-sans text-[14px] max-w-[480px] mx-auto leading-relaxed" style={{ color: '#7a5c45' }}>
          Drag the slider to reveal each transformation. Real patients, real results — under the care of Dr. Sandeep MD DVL.
        </p>
      </div>

      {/* SECTION 1 - BEFORE/AFTER TABS */}
      <section className="max-w-[1200px] mx-auto px-5 md:px-[48px] pb-[120px]">
        <div className="flex justify-center space-x-[32px] mb-[64px]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-sans text-[13px] uppercase tracking-[0.12em] pb-[8px] transition-colors duration-300 relative ${activeTab === tab ? 'text-charcoal' : 'text-[#8A8A88] hover:text-gold'}`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 w-full h-[2px] bg-gold" />
              )}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px] auto-rows-max">
          <AnimatePresence>
            {filteredComparisons.map((item, idx) => (
              <motion.div
                key={item.title + idx}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="w-full h-[360px] relative bg-charcoal"
              >
                <ImgComparisonSlider hover="hover" className="w-full h-full object-cover focus:outline-none">
                  <img slot="first" src={item.before} className="w-full h-full object-cover" alt={`${item.title} before`} />
                  <img slot="second" src={item.after} className="w-full h-full object-cover" alt={`${item.title} after`} />
                  <div slot="handle" className="flex items-center justify-center w-[2px] h-full bg-white/80 absolute top-0 -ml-[1px]">
                    <div
                      className="w-[36px] h-[36px] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.3)] pointer-events-none"
                      style={{ background: '#b8935a', border: '2px solid white' }}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M15 18l-6-6 6-6"/><path d="M9 18l6-6-6-6"/>
                      </svg>
                    </div>
                  </div>
                </ImgComparisonSlider>

                {/* Before / After labels */}
                <div
                  className="absolute top-3 left-3 z-10 px-2 py-[3px] font-sans text-[10px] font-bold uppercase tracking-widest text-white pointer-events-none"
                  style={{ background: 'rgba(59,35,20,0.78)' }}
                >
                  Before
                </div>
                <div
                  className="absolute top-3 right-3 z-10 px-2 py-[3px] font-sans text-[10px] font-bold uppercase tracking-widest text-white pointer-events-none"
                  style={{ background: 'rgba(59,35,20,0.78)' }}
                >
                  After
                </div>

                {/* Title */}
                <div className="absolute bottom-3 left-3 bg-charcoal/80 text-pureWhite font-sans text-[11px] uppercase px-3 py-1 tracking-widest pointer-events-none z-10">
                  {item.title}
                </div>

                {/* Drag hint */}
                <div
                  className="absolute bottom-3 right-3 z-10 flex items-center gap-1 pointer-events-none px-2 py-1"
                  style={{ background: 'rgba(184,147,90,0.85)' }}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/><path d="M9 18l6-6-6-6"/></svg>
                  <span className="font-sans text-[9px] uppercase tracking-widest text-white">Drag</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Disclaimer */}
        <p className="text-center mt-10 font-sans text-[11px]" style={{ color: '#b8a898' }}>
          * Individual results may vary. All treatments performed under medical supervision by Dr. Sandeep MD DVL.
        </p>
      </section>

      {/* SECTION 2 - CLINIC PHOTOS MULTI-COLUMN */}
      <section className="w-full bg-charcoal py-[120px] px-5 md:px-[48px]">
        <div className="max-w-[1200px] mx-auto text-center mb-[80px]">
          <h2 className="font-serif text-[56px] text-pureWhite font-light">The Space</h2>
          <div className="w-[60px] h-[1px] bg-gold mx-auto mt-[24px]" />
        </div>

        <div className="max-w-[1200px] mx-auto columns-1 md:columns-2 lg:columns-3 gap-[20px] space-y-[20px]">
          {clinicPhotos.map((src, i) => (
            <div
              key={i}
              className="break-inside-avoid relative group cursor-pointer overflow-hidden border-[4px] border-pureWhite/10 hover:border-gold transition-colors duration-500"
              onClick={() => setLightboxIndex(i)}
            >
              <img src={src} className="w-full object-contain filter hover:brightness-110 transition-all duration-500 group-hover:scale-105" alt={`Clinic photo ${i + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/95 flex items-center justify-center"
          >
            <button
              className="absolute top-[40px] right-[40px] text-pureWhite hover:text-gold transition-colors w-[40px] h-[40px] flex justify-center items-center z-50 text-3xl font-light"
              onClick={() => setLightboxIndex(null)}
            >
              &times;
            </button>

            <button
              className="absolute left-[20px] md:left-[80px] text-gold hover:text-pureWhite transition-colors z-50"
              onClick={() => setLightboxIndex((lightboxIndex - 1 + clinicPhotos.length) % clinicPhotos.length)}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>

            <img
              src={clinicPhotos[lightboxIndex]}
              className="max-h-[90vh] max-w-[90vw] object-contain border-[10px] border-pureWhite shadow-2xl"
              alt={`Clinic photo ${lightboxIndex + 1}`}
            />

            <button
              className="absolute right-[20px] md:right-[80px] text-gold hover:text-pureWhite transition-colors z-50"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % clinicPhotos.length)}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Gallery;