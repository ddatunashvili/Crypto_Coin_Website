import { motion } from "framer-motion";

const GELACoinSVG = () => {
  return (
<motion.div
  className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
  style={{
    transformStyle: "preserve-3d",
    perspective: "1000px",
    transform: "rotateY(20deg) rotateX(8deg)",
  }}
>
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full drop-shadow-2xl"
        style={{ filter: "drop-shadow(0 0 40px hsl(185 100% 50% / 0.5))" }}
      >
        <defs>
          {/* Main gradient */}
          <linearGradient id="coinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(185 100% 50%)" />
            <stop offset="50%" stopColor="hsl(220 100% 60%)" />
            <stop offset="100%" stopColor="hsl(262 83% 58%)" />
          </linearGradient>

          {/* Metallic gradient */}
          <linearGradient id="metallicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="25%" stopColor="#16213e" />
            <stop offset="50%" stopColor="#0f3460" />
            <stop offset="75%" stopColor="#16213e" />
            <stop offset="100%" stopColor="#1a1a2e" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Circuit pattern */}
          <pattern id="circuitPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path
              d="M0 20h15M25 20h15M20 0v15M20 25v15"
              stroke="hsl(185 100% 50% / 0.3)"
              strokeWidth="0.5"
              fill="none"
            />
            <circle cx="20" cy="20" r="2" fill="hsl(185 100% 50% / 0.5)" />
          </pattern>

          {/* Radial glow */}
          <radialGradient id="innerGlow" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="hsl(185 100% 70% / 0.3)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* Outer ring glow */}
        <motion.circle
          cx="200"
          cy="200"
          r="190"
          fill="none"
          stroke="url(#coinGradient)"
          strokeWidth="2"
          opacity="0.5"
          animate={{ r: [190, 195, 190] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Main coin body */}
        <circle
          cx="200"
          cy="200"
          r="175"
          fill="url(#metallicGradient)"
        />

        {/* Circuit overlay */}
        <circle
          cx="200"
          cy="200"
          r="175"
          fill="url(#circuitPattern)"
          opacity="0.5"
        />

        {/* Inner glow */}
        <circle
          cx="200"
          cy="200"
          r="175"
          fill="url(#innerGlow)"
        />

        {/* Rim highlight */}
        <circle
          cx="200"
          cy="200"
          r="170"
          fill="none"
          stroke="url(#coinGradient)"
          strokeWidth="3"
          filter="url(#glow)"
        />

        {/* Inner rim */}
        <circle
          cx="200"
          cy="200"
          r="140"
          fill="none"
          stroke="hsl(185 100% 50% / 0.3)"
          strokeWidth="1"
        />

        {/* Animated scanning line */}
        <motion.line
          x1="60"
          y1="200"
          x2="340"
          y2="200"
          stroke="hsl(185 100% 50% / 0.5)"
          strokeWidth="2"
          animate={{
            y1: [100, 300, 100],
            y2: [100, 300, 100],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* GELA Text */}
        <text
          x="200"
          y="185"
          textAnchor="middle"
          className="font-display"
          fontSize="56"
          fontWeight="bold"
          fill="url(#coinGradient)"
          filter="url(#glow)"
        >
          GELA
        </text>

        {/* COIN Text */}
        <text
          x="200"
          y="240"
          textAnchor="middle"
          className="font-display"
          fontSize="36"
          fontWeight="600"
          fill="hsl(210 40% 98%)"
          opacity="0.9"
        >
          COIN
        </text>

        {/* Decorative nodes */}
        {[0, 60, 120, 180, 240, 300].map((angle, i) => (
          <motion.circle
            key={i}
            cx={200 + 155 * Math.cos((angle * Math.PI) / 180)}
            cy={200 + 155 * Math.sin((angle * Math.PI) / 180)}
            r="4"
            fill="hsl(185 100% 50%)"
            filter="url(#glow)"
            animate={{
              r: [4, 6, 4],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Orbiting particles */}
        {[0, 90, 180, 270].map((angle, i) => (
          <motion.circle
            key={`orbit-${i}`}
            cx="200"
            cy="200"
            r="3"
            fill="hsl(262 83% 58%)"
            filter="url(#glow)"
            animate={{
              cx: [
                200 + 160 * Math.cos((angle * Math.PI) / 180),
                200 + 160 * Math.cos(((angle + 360) * Math.PI) / 180),
              ],
              cy: [
                200 + 160 * Math.sin((angle * Math.PI) / 180),
                200 + 160 * Math.sin(((angle + 360) * Math.PI) / 180),
              ],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2,
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
};

export default GELACoinSVG;
