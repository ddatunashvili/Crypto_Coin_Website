import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useRef } from "react";
import GELACoinSVG from "./GELACoinSVG";
import WalletModal from "./WalletModal";

const HeroSection = () => {
  const [showWalletModal, setShowWalletModal] = useState(false);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 20]);

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-center"
          style={{ y, opacity }}
        >
          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div
              variants={itemVariants}
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(185 100% 50% / 0.3)" }}
              className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-6 cursor-pointer"
            >
              <motion.span 
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sm text-muted-foreground">
                Version 1.0 — Bot-Powered Launch
              </span>
            </motion.div>

            <motion.h1 
              variants={itemVariants}
              className="section-heading mb-6"
            >
              <motion.span 

                className="gradient-text inline-block"
                animate={{ y: [0, -15, 0],
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              >
                GELA COIN
              </motion.span>
              <br />
              <motion.span 
                className="text-foreground inline-block"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                Powered by Bots.
              </motion.span>
              <br />
              <motion.span 
                className="text-foreground inline-block"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                Built to Spread.
              </motion.span>
            </motion.h1>

            <motion.p 
              variants={itemVariants}
              className="text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Launching first as an intelligent bot system, with full wallet integration coming soon. 
              Join the next evolution of automated crypto expansion.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => setShowWalletModal(true)}
                whileHover={{ 
                  scale: 1.05, 
                  boxShadow: "0 0 40px hsl(185 100% 50% / 0.5)",
                }}
                whileTap={{ scale: 0.95 }}
                className="glow-button text-primary-foreground font-display font-semibold relative overflow-hidden group"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                />
                Connect Wallet
                <span className="ml-2 text-xs opacity-70">(Coming Soon)</span>
              </motion.button>

              <motion.a
                href="#community"
                whileHover={{ 
                  scale: 1.05,
                  borderColor: "hsl(185 100% 50%)",
                }}
                whileTap={{ scale: 0.95 }}
                className="glow-button-outline font-display font-semibold text-center"
              >
                Join Community
              </motion.a>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-6 mt-8 justify-center lg:justify-start"
            >
              <motion.a 
                href="#" 
                className="text-muted-foreground hover:text-primary transition-colors group flex items-center gap-2"
                whileHover={{ x: 5 }}
              >
                Read Whitepaper 
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Floating Coin */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: -180 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.5, type: "spring" }}
            style={{ scale, rotateX }}
            className="relative flex items-center justify-center"
          >
            {/* Glow Background */}
            <motion.div 
              className="absolute w-[500px] h-[500px] rounded-full"
              style={{
                background: "radial-gradient(circle, hsl(185 100% 50% / 0.2) 0%, hsl(262 83% 58% / 0.1) 50%, transparent 70%)",
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            
            {/* Rotating Rings */}
            <motion.div 
              className="absolute w-[350px] h-[350px] border border-neon-cyan/30 rounded-full"
      
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute w-[400px] h-[400px] border border-neon-purple/20 rounded-full"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              className="absolute w-[450px] h-[450px] border border-neon-cyan/10 rounded-full"
       
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />
            
            {/* Orbiting dots */}
            {[0, 120, 240].map((angle, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-primary"
                style={{
                  boxShadow: "0 0 15px hsl(185 100% 50% / 0.8)",
                }}
            
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                  delay: i * 0.5,
                }}
                initial={{
                  x: 175 * Math.cos((angle * Math.PI) / 180),
                  y: 175 * Math.sin((angle * Math.PI) / 180),
                }}
              />
            ))}
            
            {/* SVG Coin */}
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <GELACoinSVG />
            </motion.div>

            {/* Particle burst effect */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-primary"
                style={{
                  top: "50%",
                  left: "50%",
                }}
                animate={{
                  x: [0, Math.cos((i * 30 * Math.PI) / 180) * 200],
                  y: [0, Math.sin((i * 30 * Math.PI) / 180) * 200],
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                  repeatDelay: 2,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2"
        >
          <motion.div 
            className="w-1 h-2 bg-primary rounded-full"
            animate={{ opacity: [1, 0.3, 1], y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      <WalletModal isOpen={showWalletModal} onClose={() => setShowWalletModal(false)} />
    </section>
  );
};

export default HeroSection;
