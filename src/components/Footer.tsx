import { motion } from "framer-motion";
import { MessageCircle, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-12 border-t border-glass-border overflow-hidden">
      {/* Animated background line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
        animate={{
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Copyright */}
          <motion.div 
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="flex items-center gap-2 justify-center md:justify-start mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <motion.span 
                className="font-display text-2xl font-bold gradient-text"
                animate={{
                  textShadow: [
                    "0 0 10px hsl(185 100% 50% / 0)",
                    "0 0 20px hsl(185 100% 50% / 0.5)",
                    "0 0 10px hsl(185 100% 50% / 0)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                GELA
              </motion.span>
              <span className="font-display text-2xl font-bold text-foreground">COIN</span>
            </motion.div>
            <p className="text-sm text-muted-foreground">
              © 2024 GELA COIN. All rights reserved.
            </p>
          </motion.div>

          {/* Wallet Coming Soon */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 glass-card px-4 py-2"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px hsl(262 83% 58% / 0.3)" }}
            >
              <motion.span 
                className="w-2 h-2 rounded-full bg-secondary"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sm text-muted-foreground">
                Wallet Integration Coming Soon
              </span>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            className="flex items-center gap-4 justify-center md:justify-end"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {[MessageCircle, Twitter, MessageCircle].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ 
                  scale: 1.2, 
                  rotate: 10,
                  boxShadow: "0 0 20px hsl(185 100% 50% / 0.5)",
                }}
                whileTap={{ scale: 0.9 }}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        {/* Disclaimer */}
        <motion.div 
          className="mt-8 pt-8 border-t border-glass-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-muted-foreground text-center max-w-4xl mx-auto">
            <span className="font-semibold">Disclaimer:</span> GELA COIN is a cryptocurrency project in development. 
            This website does not constitute financial advice. Cryptocurrency investments carry significant risk. 
            Please conduct your own research before participating. Wallet integration and token trading features 
            are not yet available and will be announced in future phases.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
