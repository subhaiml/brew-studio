import { motion } from "framer-motion";
import { Coffee, Instagram, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="py-16 px-6 border-t border-border">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="flex items-center gap-3">
        <Coffee className="w-5 h-5 text-primary" />
        <span className="font-display text-xl font-bold text-foreground">BRĒW</span>
      </div>

      <p className="font-mono text-[10px] text-muted-foreground tracking-[0.3em] uppercase">
        Crafted with obsession · Every cup tells a story
      </p>

      <div className="flex gap-4">
        {[Instagram, Twitter].map((Icon, i) => (
          <motion.a
            key={i}
            href="#"
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary transition-liquid"
            whileHover={{ scale: 1.1 }}
            data-interactive
          >
            <Icon className="w-4 h-4" />
          </motion.a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
