import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

const allocations = [
  { name: "Bot Incentives", percentage: 30, color: "from-neon-cyan to-blue-500" },
  { name: "Community Rewards", percentage: 25, color: "from-neon-purple to-pink-500" },
  { name: "Liquidity Pool", percentage: 20, color: "from-blue-500 to-neon-cyan" },
  { name: "Development", percentage: 15, color: "from-pink-500 to-neon-purple" },
  { name: "Marketing", percentage: 7, color: "from-neon-cyan to-neon-purple" },
  { name: "Team", percentage: 3, color: "from-neon-purple to-blue-500" },
];

const AnimatedCounter = ({ value, suffix = "", isInView }: { value: number; suffix?: string; isInView: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return <span>{count}{suffix}</span>;
};

const TokenomicsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotateChart = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scaleChart = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section id="tokenomics" className="py-24 relative overflow-hidden" ref={containerRef}>
      {/* Animated Background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      {/* Floating tokens */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-8 h-8 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 backdrop-blur-sm"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5 + i,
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
            animate={isInView ? { 
              textShadow: [
                "0 0 0px hsl(185 100% 50%)",
                "0 0 20px hsl(185 100% 50%)",
                "0 0 0px hsl(185 100% 50%)",
              ]
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Tokenomics
          </motion.span>
          <motion.h2 
            className="section-heading mb-6"
            initial={{ rotateX: -20, opacity: 0 }}
            animate={isInView ? { rotateX: 0, opacity: 1 } : {}}
            transition={{ duration: 0.8, type: "spring" }}
          >
            Fair & <span className="gradient-text">Transparent</span> Distribution
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            Designed to reward early adopters and fuel sustainable ecosystem growth.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Chart Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
            animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
            transition={{ duration: 1, type: "spring" }}
            className="relative flex items-center justify-center"
            style={{ perspective: "1000px" }}
          >
            <motion.div 
              className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
              style={{ scale: scaleChart }}
            >
              {/* Outer glow ring */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "radial-gradient(circle, hsl(185 100% 50% / 0.1) 0%, transparent 70%)",
                }}
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />

              {/* Animated Ring Chart */}
              <motion.svg 
                className="w-full h-full" 
                viewBox="0 0 100 100"
                style={{ rotate: rotateChart }}
              >
                {allocations.map((allocation, index) => {
                  const offset = allocations
                    .slice(0, index)
                    .reduce((sum, a) => sum + a.percentage, 0);
                  
                  return (
                    <motion.circle
                      key={allocation.name}
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke={`url(#gradient-${index})`}
                      strokeWidth="12"
                      strokeLinecap="round"
                      initial={{ 
                        strokeDasharray: "0 251",
                        opacity: 0,
                      }}
                      animate={isInView ? { 
                        strokeDasharray: `${allocation.percentage * 2.51} 251`,
                        opacity: 1,
                      } : {}}
                      transition={{ 
                        duration: 1.5, 
                        delay: index * 0.2,
                        type: "spring",
                      }}
                      style={{
                        strokeDashoffset: -offset * 2.51,
                        transform: "rotate(-90deg)",
                        transformOrigin: "center",
                      }}
                    />
                  );
                })}
                
                {/* Gradient definitions */}
                <defs>
                  {allocations.map((_, index) => (
                    <linearGradient key={index} id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="hsl(185 100% 50%)" />
                      <stop offset="100%" stopColor="hsl(262 83% 58%)" />
                    </linearGradient>
                  ))}
                </defs>
              </motion.svg>

              {/* Center Text */}
              <motion.div 
                className="absolute inset-0 flex flex-col items-center justify-center"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 1, type: "spring", stiffness: 200 }}
              >
                <motion.p
                  className="font-display text-3xl md:text-4xl font-bold gradient-text"
                  animate={{
                    textShadow: [
                      "0 0 20px hsl(185 100% 50% / 0)",
                      "0 0 30px hsl(185 100% 50% / 0.5)",
                      "0 0 20px hsl(185 100% 50% / 0)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <AnimatedCounter value={100} suffix="M" isInView={isInView} />
                </motion.p>
                <p className="text-muted-foreground text-sm">Total Supply</p>
              </motion.div>

              {/* Orbiting particles */}
              {[0, 120, 240].map((angle, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-primary"
                  style={{
                    top: "50%",
                    left: "50%",
                    boxShadow: "0 0 10px hsl(185 100% 50%)",
                  }}
                  animate={{
                    x: [
                      Math.cos((angle * Math.PI) / 180) * 120,
                      Math.cos(((angle + 360) * Math.PI) / 180) * 120,
                    ],
                    y: [
                      Math.sin((angle * Math.PI) / 180) * 120,
                      Math.sin(((angle + 360) * Math.PI) / 180) * 120,
                    ],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.5,
                  }}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* Allocation List */}
          <div className="space-y-4">
            {allocations.map((allocation, index) => (
              <motion.div
                key={allocation.name}
                initial={{ opacity: 0, x: 80, rotateY: 30 }}
                animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                }}
                whileHover={{ 
                  scale: 1.02, 
                  x: 10,
                  boxShadow: "0 0 30px hsl(185 100% 50% / 0.2)",
                }}
                className="glass-card-hover p-4 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <motion.div 
                      className={`w-4 h-4 rounded-full bg-gradient-to-r ${allocation.color}`}
                      animate={{
                        scale: [1, 1.3, 1],
                        boxShadow: [
                          "0 0 0px hsl(185 100% 50%)",
                          "0 0 15px hsl(185 100% 50%)",
                          "0 0 0px hsl(185 100% 50%)",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    />
                    <span className="font-semibold">{allocation.name}</span>
                  </div>
                  <motion.span 
                    className="font-display font-bold text-lg gradient-text"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: index * 0.1 + 0.5 }}
                  >
                    <AnimatedCounter value={allocation.percentage} suffix="%" isInView={isInView} />
                  </motion.span>
                </div>
                
                {/* Animated Progress Bar */}
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={isInView ? { width: `${allocation.percentage}%`, opacity: 1 } : {}}
                    transition={{ 
                      duration: 1.5, 
                      delay: index * 0.1 + 0.3,
                      type: "spring",
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${allocation.color} relative overflow-hidden`}
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            { label: "Initial Price", value: "TBA" },
            { label: "Token Symbol", value: "$GELA" },
            { label: "Network", value: "Solana" },
          ].map((item, index) => (
            <motion.div 
              key={item.label} 
              className="glass-card p-6 text-center relative overflow-hidden group"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 40px hsl(185 100% 50% / 0.2)",
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 + index * 0.15 }}
            >
              {/* Hover gradient */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 opacity-0 group-hover:opacity-100 transition-opacity"
              />
              <p className="text-muted-foreground text-sm mb-2 relative z-10">{item.label}</p>
              <motion.p 
                className="font-display text-2xl font-bold gradient-text relative z-10"
                whileHover={{ scale: 1.1 }}
              >
                {item.value}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TokenomicsSection;
