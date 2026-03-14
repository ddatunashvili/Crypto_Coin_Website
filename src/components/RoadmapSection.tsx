import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Users, Wallet, Globe } from "lucide-react";

const phases = [
  {
    icon: Rocket,
    phase: "Phase 1",
    title: "Bot Launch & Viral Expansion",
    items: [
      "GELA Bot system activation",
      "Automated engagement protocols",
      "Initial community building",
      "Social media presence establishment"
    ],
    status: "active"
  },
  {
    icon: Users,
    phase: "Phase 2",
    title: "Community Scaling",
    items: [
      "Expand to 100K+ community members",
      "Strategic partnerships",
      "Enhanced bot capabilities",
      "Whitepaper release"
    ],
    status: "upcoming"
  },
  {
    icon: Wallet,
    phase: "Phase 3",
    title: "Phantom Wallet Integration",
    items: [
      "Phantom wallet connection",
      "Token launch on Solana",
      "Liquidity pool creation",
      "Initial DEX offering"
    ],
    status: "upcoming"
  },
  {
    icon: Globe,
    phase: "Phase 4",
    title: "Full GELA Ecosystem",
    items: [
      "DeFi features (staking, yields)",
      "Cross-platform expansion",
      "Governance implementation",
      "Major exchange listings"
    ],
    status: "upcoming"
  }
];

const RoadmapSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineWidth = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

  return (
    <section id="roadmap" className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Animated Background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Animated grid */}
      <div className="absolute inset-0" style={{ perspective: "1000px" }}>
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(hsl(185 100% 50% / 0.05) 1px, transparent 1px),
                             linear-gradient(90deg, hsl(185 100% 50% / 0.05) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
            transform: "rotateX(60deg)",
            transformOrigin: "center top",
          }}
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-primary font-display text-sm tracking-widest uppercase mb-4 block"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
          >
            Roadmap
          </motion.span>
          <motion.h2 
            className="section-heading mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1, type: "spring" }}
          >
            The <span className="gradient-text">Journey</span> Ahead
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            A phased approach to building a sustainable, community-driven ecosystem.
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-glass-border overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan"
              style={{ width: lineWidth }}
            />
            {/* Animated pulse along the line */}
            <motion.div
              className="absolute top-0 h-full w-20 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              animate={{
                x: ["-100%", "500%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {phases.map((phase, index) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 80, rotateX: -30 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 80,
                }}
                className="relative"
                style={{ perspective: "1000px" }}
              >
                {/* Node */}
                <motion.div 
                  className="hidden lg:flex absolute top-[-40px] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: index * 0.2 + 0.4, type: "spring" }}
                >
     
                </motion.div>

                <motion.div 
                  className={`glass-card p-6 h-full ${
                    phase.status === "active" ? "border-primary/50" : ""
                  }`}
                  whileHover={{ 
                    y: -10, 
                    scale: 1.02,
                    rotateY: 5,
                    boxShadow: phase.status === "active"
                      ? "0 20px 40px hsl(185 100% 50% / 0.2)"
                      : "0 20px 40px hsl(262 83% 58% / 0.1)",
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div 
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        phase.status === "active"
                          ? "bg-gradient-to-br from-neon-cyan to-neon-purple"
                          : "bg-muted"
                      }`}
        
                      transition={{ duration: 0.6 }}
                    >
                      <phase.icon className={`w-6 h-6 ${
                        phase.status === "active" ? "text-white" : "text-muted-foreground"
                      }`} />
                    </motion.div>
                    <div>
                      <motion.p 
                        className={`text-sm font-display font-semibold ${
                          phase.status === "active" ? "text-primary" : "text-muted-foreground"
                        }`}
                        animate={phase.status === "active" ? {
                          textShadow: [
                            "0 0 0px hsl(185 100% 50%)",
                            "0 0 10px hsl(185 100% 50%)",
                            "0 0 0px hsl(185 100% 50%)",
                          ],
                        } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {phase.phase}
                      </motion.p>
                      {phase.status === "active" && (
                        <motion.span 
                          className="text-xs text-primary"
                          animate={{ opacity: [1, 0.5, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          CURRENT
                        </motion.span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-lg mb-4">{phase.title}</h3>

                  <ul className="space-y-2">
                    {phase.items.map((item, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: index * 0.2 + i * 0.1 + 0.5 }}
                      >
                        <motion.span 
                          className={`w-1.5 h-1.5 rounded-full mt-1.5 ${
                            phase.status === "active" ? "bg-primary" : "bg-muted-foreground"
                          }`}
                          animate={phase.status === "active" ? {
                            scale: [1, 1.5, 1],
                          } : {}}
                          transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                        />
                        {item}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Progress indicator for active phase */}
                  {phase.status === "active" && (
                    <motion.div
                      className="mt-4 h-1 bg-muted rounded-full overflow-hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple"
                        initial={{ width: "0%" }}
                        animate={{ width: "45%" }}
                        transition={{ duration: 2, delay: 1.2 }}
                      />
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
