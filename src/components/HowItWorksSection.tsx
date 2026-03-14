import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import { Power, Cpu, Network, Users, Wallet } from "lucide-react";

const steps = [
  {
    icon: Power,
    title: "Bot Activation",
    description: "The GELA bot system initializes and begins its automated expansion protocol.",
    status: "active"
  },
  {
    icon: Cpu,
    title: "Automated Engagement",
    description: "Intelligent algorithms drive interactions across multiple platforms and networks.",
    status: "active"
  },
  {
    icon: Network,
    title: "Viral Network Spread",
    description: "Organic growth amplified through strategic automation and community incentives.",
    status: "active"
  },
  {
    icon: Users,
    title: "Community Growth",
    description: "Early adopters join and become part of the expanding GELA ecosystem.",
    status: "active"
  },
  {
    icon: Wallet,
    title: "Wallet Integration",
    description: "Full Phantom wallet support enables on-chain interactions and DeFi features.",
    status: "upcoming"
  }
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const lineProgress = useTransform(scrollYProgress, [0.1, 0.9], [0, 100]);

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent"
        style={{ y: backgroundY }}
      />

      {/* Floating circuit lines */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent"
          style={{
            top: `${10 + i * 10}%`,
            left: 0,
            right: 0,
          }}
          animate={{
            x: ["-100%", "100%"],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            className="text-primary font-display text-sm tracking-widest uppercase mb-4 block"
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.2em" } : {}}
            transition={{ duration: 1 }}
          >
            How It Works
          </motion.span>
          <motion.h2
            className="section-heading mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            The <span className="gradient-text">GELA Bot</span> System
          </motion.h2>
          <motion.p
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A revolutionary approach to cryptocurrency launch — automated, transparent,
            and designed for exponential growth.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Animated Center Line */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-glass-border">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-cyan"
              initial={{ height: "0%" }}
              animate={isInView ? { height: "100%" } : {}}
              transition={{ duration: 2, delay: 0.5 }}
            />

            {/* Flowing particles on line */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-primary"
                style={{ boxShadow: "0 0 10px hsl(185 100% 50%)" }}
                animate={{
                  y: ["0%", "100%"],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.6,
                }}
              />
            ))}
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100, rotateY: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.2,
                type: "spring",
                stiffness: 80,
              }}
              className={`relative flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
            >
              {/* Content */}
              <motion.div
                className={`flex-1 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className={`glass-card-hover p-6 ${step.status === "upcoming" ? "border-secondary/50" : ""}`}
                  whileHover={{
                    boxShadow: step.status === "upcoming"
                      ? "0 0 30px hsl(262 83% 58% / 0.3)"
                      : "0 0 30px hsl(185 100% 50% / 0.3)",
                  }}
                >
                  <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    <motion.div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${step.status === "upcoming"
                          ? "bg-secondary/20"
                          : "bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20"
                        }`}

                      transition={{ duration: 0.5 }}
                    >
                      <step.icon className={`w-5 h-5 ${step.status === "upcoming" ? "text-secondary" : "text-primary"}`} />
                    </motion.div>
                    <h3 className="font-display font-bold text-lg">{step.title}</h3>
                    {step.status === "upcoming" && (
                      <motion.span
                        className="px-2 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Coming Soon
                      </motion.span>
                    )}
                  </div>
                  <p className="text-muted-foreground">{step.description}</p>
                </motion.div>
              </motion.div>

              {/* Center Node */}
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 z-10"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: index * 0.2 + 0.3,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <motion.div
                  className={`w-5 ml-[-10px] h-5 rounded-full ${step.status === "upcoming"
                      ? "bg-secondary"
                      : "bg-primary"
                    } ring-4 ring-background`}
                  animate={{
                    boxShadow: step.status === "active" ? [
                      "0 0 0 0 hsl(185 100% 50% / 0.4)",
                      "0 0 0 10px hsl(185 100% 50% / 0)",
                    ] : undefined,
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                />
              </motion.div>

              {/* Spacer */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>

        {/* Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16 glass-card p-8 text-center relative overflow-hidden"
        >
          {/* Scanning line effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <div className="flex items-center justify-center gap-4 flex-wrap relative z-10">
            <span className="text-muted-foreground">Current Status:</span>
            <div className="flex items-center gap-2">
              <motion.span
                className="w-3 h-3 rounded-full bg-primary"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [1, 0.5, 1],
                }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="font-display font-bold text-primary">Phase 1 — Bot Launch Active</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
