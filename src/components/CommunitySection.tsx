import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Twitter, Bell } from "lucide-react";

const socials = [
  {
    name: "Telegram",
    icon: MessageCircle,
    description: "Join our Telegram community",
    link: "#",
    color: "from-blue-400 to-blue-600"
  },
  {
    name: "X (Twitter)",
    icon: Twitter,
    description: "Follow us on X",
    link: "#",
    color: "from-gray-600 to-gray-800"
  },
  {
    name: "Discord",
    icon: MessageCircle,
    description: "Join our Discord server",
    link: "#",
    color: "from-indigo-500 to-purple-600"
  }
];

const CommunitySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="community" className="py-24 relative overflow-hidden">
      {/* Animated Background */}
      <motion.div 
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(ellipse at 20% 50%, hsl(185 100% 50% / 0.1) 0%, transparent 50%)",
            "radial-gradient(ellipse at 80% 50%, hsl(262 83% 58% / 0.1) 0%, transparent 50%)",
            "radial-gradient(ellipse at 20% 50%, hsl(185 100% 50% / 0.1) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Floating icons */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/20"
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 2) * 40}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          {i % 3 === 0 ? <MessageCircle size={32} /> : i % 3 === 1 ? <Twitter size={32} /> : <Bell size={32} />}
        </motion.div>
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
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ type: "spring" }}
          >
            Community
          </motion.span>
          <motion.h2 
            className="section-heading mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            Join the <span className="gradient-text">GELA Movement</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            Wallet coming soon — be the first to know when we launch full integration.
            Join our community and stay updated.
          </motion.p>
        </motion.div>

        {/* Alert Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.6, type: "spring" }}
          whileHover={{ scale: 1.02 }}
          className="glass-card p-6 mb-12 border-primary/30 max-w-2xl mx-auto relative overflow-hidden"
        >
          {/* Animated scan line */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/20 to-transparent"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
          
          <div className="flex items-center gap-4 flex-wrap justify-center relative z-10">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Bell className="w-6 h-6 text-primary" />
            </motion.div>
            <p className="text-lg">
              <span className="font-semibold text-primary">Wallet integration coming soon!</span>
              {" "}Join our community to be first.
            </p>
          </div>
        </motion.div>

        {/* Social Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {socials.map((social, index) => (
            <motion.a
              key={social.name}
              href={social.link}
              initial={{ opacity: 0, y: 60, rotateX: -20 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.15,
                type: "spring",
              }}
              whileHover={{ 
                y: -15, 
                scale: 1.05,
                rotateY: 10,
              }}
              whileTap={{ scale: 0.95 }}
              className="glass-card-hover p-8 text-center group cursor-pointer relative overflow-hidden"
              style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
            >
              {/* Background animation */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${social.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
              />

              <motion.div 
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${social.color} flex items-center justify-center mx-auto mb-4 relative`}
                whileHover={{ 
                
                  scale: 1.1,
                  boxShadow: "0 0 40px hsl(185 100% 50% / 0.5)",
                }}
                transition={{ duration: 0.6 }}
              >
                <social.icon className="w-8 h-8 text-white" />
                
                {/* Pulse ring */}
                <motion.div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${social.color}`}
                  animate={{
                    scale: [1, 1.5],
                    opacity: [0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </motion.div>
              
              <motion.h3 
                className="font-display font-bold text-xl mb-2 relative z-10"
                whileHover={{ scale: 1.05 }}
              >
                {social.name}
              </motion.h3>
              <p className="text-muted-foreground relative z-10">{social.description}</p>
              
              {/* Animated underline */}
              <div className="mt-4 h-0.5 bg-glass-border rounded-full relative overflow-hidden">
                <motion.div 
                  className={`h-full bg-gradient-to-r ${social.color} absolute left-0`}
                  initial={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Newsletter / CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">
            Follow us for the latest updates, announcements, and launch details.
          </p>
          <motion.a
            href="#"
            whileHover={{ 
              scale: 1.1,
              boxShadow: "0 0 50px hsl(185 100% 50% / 0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            className="glow-button inline-flex items-center gap-2 text-primary-foreground font-display font-semibold relative overflow-hidden"
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
            />
            <Bell size={18} />
            Get Notified
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunitySection;
