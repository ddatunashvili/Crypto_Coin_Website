import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, Brain, Server, Lock, Wallet, Sparkles } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "Autonomous Bot Growth",
    description: "Self-sustaining bot network that expands organically across platforms without manual intervention.",
    gradient: "from-neon-cyan to-blue-500"
  },
  {
    icon: Brain,
    title: "Intelligent Automation",
    description: "Advanced algorithms optimize engagement patterns for maximum network effect and visibility.",
    gradient: "from-neon-purple to-pink-500"
  },
  {
    icon: Server,
    title: "Scalable Infrastructure",
    description: "Built to handle millions of interactions with enterprise-grade reliability and performance.",
    gradient: "from-blue-500 to-neon-cyan"
  },
  {
    icon: Lock,
    title: "Transparent Roadmap",
    description: "Clear development phases with community updates, ensuring trust and accountability.",
    gradient: "from-pink-500 to-neon-purple"
  },
  {
    icon: Wallet,
    title: "Phantom Integration",
    description: "Upcoming wallet support for seamless on-chain transactions and DeFi participation.",
    gradient: "from-neon-cyan to-neon-purple",
    upcoming: true
  },
  {
    icon: Sparkles,
    title: "DeFi Ready",
    description: "Future integration with decentralized finance protocols for staking, yields, and more.",
    gradient: "from-neon-purple to-neon-cyan",
    upcoming: true
  }
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundX = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const rotateZ = useTransform(scrollYProgress, [0, 1], [0, 10]);

  const cardVariants = {
    hidden: { opacity: 0, y: 80, rotateX: -20, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        delay: i * 0.12,
        duration: 0.8,
        type: "spring" as const,
        stiffness: 80,
      },
    }),
  };

  return (
    <section id="features" className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Animated horizontal line */}
      <motion.div 
        className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent"
        style={{ x: backgroundX }}
      />

      {/* 3D rotating background shapes */}
      <motion.div
        className="absolute top-20 right-20 w-64 h-64"
        style={{ rotate: rotateZ, perspective: "1000px" }}
      >
        <motion.div
          className="w-full h-full border border-neon-cyan/20 rounded-full"
          animate={{ rotateY: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-20 w-48 h-48"
        style={{ rotate: useTransform(scrollYProgress, [0, 1], [0, -10]) }}
      >
        <motion.div
          className="w-full h-full border border-neon-purple/20"
          style={{ transform: "rotateX(45deg)" }}
          animate={{ rotateZ: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-primary font-display text-sm tracking-widest uppercase mb-4 block"
            animate={isInView ? { letterSpacing: ["0.5em", "0.2em"] } : {}}
            transition={{ duration: 1 }}
          >
            Key Features
          </motion.span>
          <motion.h2 
            className="section-heading mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
          >
            Built for{" "}
            <motion.span 
              className="gradient-text inline-block"
              animate={{ rotateX: [0, 5, 0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Exponential Growth
            </motion.span>
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Every feature designed to maximize reach, engagement, and community expansion.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: "1000px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              whileHover={{ 
                y: -15, 
                rotateY: 5,
                rotateX: 5,
                scale: 1.03,
                transition: { duration: 0.3 },
              }}
              className="glass-card-hover p-8 relative group cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Animated gradient background on hover */}
              <motion.div 
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-2xl bg-gradient-to-br ${feature.gradient}`}
                animate={{
                  backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: "200% 200%" }}
              />

              {feature.upcoming && (
                <motion.div 
                  className="absolute top-4 right-4 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Coming Soon
                </motion.div>
              )}

              <motion.div 
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}
                whileHover={{ 
                
                  scale: 1.2,
                  boxShadow: "0 0 30px hsl(185 100% 50% / 0.5)",
                }}
                transition={{ duration: 0.6 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <feature.icon className="w-7 h-7 text-white" />
              </motion.div>

              <motion.h3 
                className="font-display font-bold text-xl mb-3"
                whileHover={{ x: 5 }}
              >
                {feature.title}
              </motion.h3>
              <p className="text-muted-foreground">{feature.description}</p>

              {/* Animated underline */}
              <div className="mt-6 h-px bg-glass-border relative overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${feature.gradient} absolute left-0`}
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {/* Corner accents */}
              <motion.div
                className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-transparent group-hover:border-primary/50 rounded-tl-2xl transition-colors duration-300"
              />
              <motion.div
                className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-transparent group-hover:border-secondary/50 rounded-br-2xl transition-colors duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
