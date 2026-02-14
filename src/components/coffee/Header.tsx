import { ShoppingBag, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartItem {
  id: string;
  name: string;
  price: number;
  layers?: { color: string; height: number }[];
}

interface HeaderProps {
  cartItems: CartItem[];
  onCartClick: () => void;
}

const Header = ({ cartItems, onCartClick }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Coffee className="w-6 h-6 text-primary" />
          <span className="font-display text-2xl font-bold tracking-wider text-foreground">
            BRĒW
          </span>
        </motion.div>

        {/* Nav */}
        <motion.nav
          className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a href="#builder" className="transition-liquid hover:text-primary" data-interactive>Builder</a>
          <a href="#pairings" className="transition-liquid hover:text-primary" data-interactive>Pairings</a>
          <a href="#" className="transition-liquid hover:text-primary" data-interactive>Origins</a>
        </motion.nav>

        {/* Cart */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.button
            className="glass rounded-2xl px-4 py-3 flex items-center gap-3 min-w-[60px] overflow-hidden cursor-pointer hover:bg-primary/5 transition-liquid"
            data-interactive
            animate={cartItems.length > 0 ? { scale: [1, 1.08, 1] } : {}}
            transition={{ duration: 0.4 }}
            key={cartItems.length}
            onClick={onCartClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingBag className="w-5 h-5 text-primary" />
            <AnimatePresence mode="popLayout">
              {cartItems.length > 0 && (
                <motion.span
                  className="font-mono text-sm text-foreground"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  key={cartItems.length}
                >
                  {cartItems.length}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Mini cups inside cart */}
            <div className="flex -space-x-1">
              <AnimatePresence>
                {cartItems.slice(-3).filter(item => item.layers).map((item) => (
                  <motion.div
                    key={item.id}
                    layoutId={`cup-${item.id}`}
                    className="w-4 h-5 rounded-b-lg border border-primary/30 overflow-hidden bg-secondary"
                    initial={{ scale: 0, y: -20 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    {item.layers!.map((layer, i) => (
                      <div
                        key={i}
                        className="w-full transition-liquid"
                        style={{
                          height: `${layer.height}%`,
                          backgroundColor: layer.color,
                        }}
                      />
                    ))}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.button>
        </motion.div>
      </div>
    </header >
  );
};

export default Header;
