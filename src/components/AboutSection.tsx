import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, Zap, Shield, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Bot-Powered Launch",
    description: "Version 1 operates through intelligent automation, maximizing reach and engagement."
  },
  {
    icon: Zap,
    title: "Viral Expansion",
    description: "Automated systems drive organic growth across networks and communities."
  },
  {
    icon: Shield,
    title: "Transparent Rollout",
    description: "Clear phased development with community-first transparency at every step."
  },
  {
    icon: TrendingUp,
    title: "Early Adoption",
    description: "Get in early before wallet integration unlocks the full ecosystem potential."
  }
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 0, -10]);

  const cardVariants = {
    hidden: { opacity: 0, y: 60, rotateX: -15 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.8,
        type: "spring" as const,
        stiffness: 100,
      },
    }),
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute top-0 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl"
        style={{ y }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl"
        style={{ y: useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 8, repeat: Infinity, delay: 2 }}
      />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          style={{ opacity, scale, rotateX }}
          className="text-center mb-16"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-primary font-display text-sm tracking-widest uppercase mb-4 block"
          >
            About GELA
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="section-heading mb-6"
          >
            The Future of{" "}
            <motion.span 
              className="gradient-text"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
            >
              Automated Growth
            </motion.span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            GELA COIN represents a new paradigm in cryptocurrency launch strategy. 
            We're starting with what matters most — building an unstoppable network effect 
            through intelligent automation.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
               whileHover={{ scale: 1.2 }}

              className="glass-card-hover p-6 text-center group cursor-pointer"
              style={{ perspective: "1000px" }}
            >
              <motion.div 
                className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center mx-auto mb-4"
                whileHover={{  scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                <feature.icon className="w-7 h-7 text-primary" />
              </motion.div>
              <motion.h3 
                className="font-display font-bold text-lg mb-2"
                whileHover={{ scale: 1.05 }}
              >
                {feature.title}
              </motion.h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
              
              {/* Animated border */}
              <motion.div
                className="absolute inset-0 rounded-2xl border-2 border-transparent"
                whileHover={{
                  borderColor: "hsl(185 100% 50% / 0.5)",
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>

       
 
      </div>
    </section>
  );
};

export default AboutSection;
