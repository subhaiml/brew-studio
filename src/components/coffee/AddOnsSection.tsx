import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CartItem {
  id: string;
  name: string;
  price: number;
  layers?: { color: string; height: number }[];
}

interface PairingItem {
  id: string;
  name: string;
  price: string;
  emoji: string;
  desc: string;
}

const pairings: PairingItem[] = [
  { id: "1", name: "Almond Biscotti", price: "$3.50", emoji: "🍪", desc: "Twice-baked, honey-glazed" },
  { id: "2", name: "Butter Croissant", price: "$4.00", emoji: "🥐", desc: "72-layer laminated dough" },
  { id: "3", name: "Dark Choc Truffle", price: "$5.50", emoji: "🍫", desc: "72% cacao, sea salt finish" },
  { id: "4", name: "Vanilla Madeleines", price: "$4.50", emoji: "🧁", desc: "Shell-shaped, tahitian vanilla" },
  { id: "5", name: "Pistachio Financier", price: "$5.00", emoji: "🌰", desc: "Brown butter, Bronte pistachios" },
  { id: "6", name: "Cinnamon Roll", price: "$4.50", emoji: "🍥", desc: "Cream cheese glaze, Ceylon spice" },
  { id: "7", name: "Lemon Tart", price: "$5.00", emoji: "🍋", desc: "Meyer lemon curd, torched meringue" },
  { id: "8", name: "Chocolate Éclair", price: "$4.75", emoji: "🥖", desc: "Choux pastry, Belgian chocolate" },
  { id: "9", name: "Raspberry Macaron", price: "$3.00", emoji: "🌸", desc: "French almond shells, rose filling" },
  { id: "10", name: "Hazelnut Brownie", price: "$4.25", emoji: "🟫", desc: "Fudgy center, toasted hazelnuts" },
  { id: "11", name: "Blueberry Scone", price: "$3.75", emoji: "🫐", desc: "Buttermilk base, wild blueberries" },
  { id: "12", name: "Tiramisu Slice", price: "$5.25", emoji: "☕", desc: "Espresso-soaked, mascarpone cream" },
];

const PairingCard = ({
  item,
  index,
  onAddToCart,
  isAdded
}: {
  item: PairingItem;
  index: number;
  onAddToCart: (item: CartItem) => void;
  isAdded: boolean;
}) => {
  const handleClick = () => {
    const numericPrice = parseFloat(item.price.replace('$', ''));
    onAddToCart({
      id: `addon-${item.id}-${Date.now()}`,
      name: item.name,
      price: numericPrice,
    });
  };

  return (
    <motion.div
      className="flex-shrink-0 w-64 glass rounded-3xl p-6 flex flex-col gap-4 group transition-liquid cursor-pointer relative"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -10,
        boxShadow: "0 20px 50px hsl(43 64% 52% / 0.15)",
      }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      data-interactive
    >
      <span className="text-5xl block" style={{ filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.3))" }}>
        {item.emoji}
      </span>
      <div>
        <h4 className="font-display text-lg text-foreground">{item.name}</h4>
        <p className="font-mono text-[10px] text-muted-foreground mt-1 tracking-wider leading-relaxed">
          {item.desc}
        </p>
      </div>
      <p className="font-mono text-sm text-primary mt-auto">{item.price}</p>

      <AnimatePresence>
        {isAdded && (
          <motion.div
            className="absolute inset-0 rounded-3xl flex items-center justify-center bg-primary/10 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <motion.p
              className="font-mono text-xs text-primary tracking-wider"
              initial={{ y: 10 }}
              animate={{ y: 0 }}
            >
              ✓ Added
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

interface AddOnsSectionProps {
  onAddToCart: (item: CartItem) => void;
}

const AddOnsSection = ({ onAddToCart }: AddOnsSectionProps) => {
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleAddToCart = (item: CartItem) => {
    onAddToCart(item);
    const itemId = item.id.split('-')[1];
    setAddedItems(prev => new Set(prev).add(itemId));
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev);
        next.delete(itemId);
        return next;
      });
    }, 1000);
  };

  const duplicatedPairings = [...pairings, ...pairings, ...pairings];

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const itemWidth = (264 + 24) * pairings.length;

      if (scrollLeft >= itemWidth * 2) {
        container.scrollLeft = itemWidth;
      }
      else if (scrollLeft <= 0) {
        container.scrollLeft = itemWidth;
      }
    };

    container.addEventListener('scroll', handleScroll);
    container.scrollLeft = (264 + 24) * pairings.length;

    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    scrollContainerRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section id="pairings" className="py-24 relative">
      <div className="px-6 max-w-7xl mx-auto mb-10">
        <motion.h2
          className="font-display text-4xl md:text-5xl font-bold text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Perfect Pairings
        </motion.h2>
        <p className="font-mono text-xs text-muted-foreground tracking-[0.3em] uppercase mt-3">
          Drag or scroll to explore →
        </p>
      </div>

      <div
        ref={scrollContainerRef}
        className={`flex gap-6 px-6 pb-6 overflow-x-auto scrollbar-hide select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        {duplicatedPairings.map((item, i) => (
          <PairingCard
            key={`${item.id}-${i}`}
            item={item}
            index={i}
            onAddToCart={handleAddToCart}
            isAdded={addedItems.has(item.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default AddOnsSection;
