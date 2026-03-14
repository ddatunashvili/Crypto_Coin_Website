import { motion, AnimatePresence } from "framer-motion";
import { X, Wallet, Bell } from "lucide-react";

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WalletModal = ({ isOpen, onClose }: WalletModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md"
          >
            <div className="glass-card p-8 mx-4">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>

              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center">
                  <Wallet className="w-10 h-10 text-primary" />
                </div>
              </div>

              {/* Content */}
              <h3 className="font-display text-2xl font-bold text-center mb-4">
                <span className="gradient-text">Coming Soon</span>
              </h3>

              <p className="text-muted-foreground text-center mb-6">
                Wallet integration with Phantom is currently in development. 
                Join our community to be the first to know when it launches!
              </p>

              {/* Phantom Badge */}
              <div className="glass-card-hover p-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">P</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">Phantom Wallet</p>
                    <p className="text-sm text-muted-foreground">Integration in progress</p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium">
                    Phase 3
                  </div>
                </div>
              </div>

              {/* CTA */}
              <a
                href="#community"
                onClick={onClose}
                className="glow-button w-full flex items-center justify-center gap-2 text-primary-foreground font-display font-semibold"
              >
                <Bell size={18} />
                Join Community for Updates
              </a>

              <p className="text-xs text-muted-foreground text-center mt-4">
                Stay connected via Telegram, X, and Discord
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WalletModal;
