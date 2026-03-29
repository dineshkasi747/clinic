import { motion } from 'framer-motion';

const Loader = () => {
  const brandName = "DR. SANDEEP";
  
  const containerVariants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      }
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const letterVariants = {
    hidden: { opacity: 0, y: -40 },
    show: { opacity: 1, y: 0, transition: { type: "tween", ease: "easeOut", duration: 0.4 } }
  };

  const subtitleVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { delay: 0.3 + (brandName.length * 0.05), duration: 0.5 } }
  };

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center w-full h-full bg-ivory"
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      <div className="flex space-x-[0.3em] overflow-hidden">
        {brandName.split('').map((char, index) => (
          <motion.span 
            key={index} 
            variants={letterVariants}
            className="text-charcoal font-serif text-5xl uppercase font-light"
            style={{ letterSpacing: char === ' ' ? '0.2em' : '0.3em' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
      <motion.p 
        variants={subtitleVariants}
        className="mt-4 text-gold font-sans text-xs uppercase font-medium tracking-[0.2em]"
      >
        Skin · Hair · Laser
      </motion.p>
    </motion.div>
  );
};

export default Loader;
