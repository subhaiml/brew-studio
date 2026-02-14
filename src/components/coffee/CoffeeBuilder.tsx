import { useState, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CupVisualizer from "./CupVisualizer";
import IngredientList, { Ingredient } from "./IngredientList";
import { Sparkles } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  layers?: { color: string; height: number }[];
}

interface CoffeeBuilderProps {
  onAddToCart: (item: CartItem) => void;
}

const defaultIngredients: Ingredient[] = [
  { id: "espresso", name: "Espresso Shot", color: "#2c1810", bgHue: "20, 60%, 8%", amount: 0, maxAmount: 3, price: 1.50, unit: "shot" },
  { id: "milk", name: "Steamed Milk", color: "#f5f0e8", bgHue: "40, 20%, 14%", amount: 0, maxAmount: 4, price: 0.60, unit: "part" },
  { id: "foam", name: "Milk Foam", color: "#faf8f2", bgHue: "40, 10%, 16%", amount: 0, maxAmount: 2, price: 0.40, unit: "part" },
  { id: "caramel", name: "Caramel Syrup", color: "#c8842a", bgHue: "30, 70%, 10%", amount: 0, maxAmount: 2, price: 0.80, unit: "pump" },
  { id: "chocolate", name: "Dark Chocolate", color: "#3d1f0a", bgHue: "25, 70%, 7%", amount: 0, maxAmount: 2, price: 0.80, unit: "pump" },
];

const CoffeeBuilder = ({ onAddToCart }: CoffeeBuilderProps) => {
  const [ingredients, setIngredients] = useState<Ingredient[]>(defaultIngredients);
  const [bgHue, setBgHue] = useState<string | null>(null);
  const [addedKey, setAddedKey] = useState(0);

  const handleAdjust = useCallback((id: string, delta: number) => {
    setIngredients((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, amount: Math.max(0, Math.min(item.maxAmount, item.amount + delta)) }
          : item
      )
    );
  }, []);

  const layers = useMemo(() => {
    return ingredients
      .filter((i) => i.amount > 0)
      .map((i) => ({
        id: i.id,
        color: i.color,
        height: i.amount * (100 / 12),
        label: i.name,
      }));
  }, [ingredients]);

  const totalFill = useMemo(() => layers.reduce((sum, l) => sum + l.height, 0), [layers]);

  const totalPrice = useMemo(
    () => ingredients.reduce((sum, i) => sum + i.amount * i.price, 0) + 3.00,
    [ingredients]
  );

  const drinkName = useMemo(() => {
    const esp = ingredients.find((i) => i.id === "espresso")?.amount || 0;
    const mlk = ingredients.find((i) => i.id === "milk")?.amount || 0;
    const fom = ingredients.find((i) => i.id === "foam")?.amount || 0;
    if (esp > 0 && mlk > 0 && fom > 0) return "Cappuccino";
    if (esp > 0 && mlk > 0) return "Latte";
    if (esp > 0 && fom > 0) return "Macchiato";
    if (esp > 0) return "Espresso";
    if (mlk > 0) return "Steamer";
    return "Your Brew";
  }, [ingredients]);

  const handleAdd = () => {
    if (totalFill <= 0) return;
    onAddToCart({
      id: `${Date.now()}`,
      name: drinkName,
      price: totalPrice,
      layers: layers.map((l) => ({ color: l.color, height: l.height })),
    });
    setAddedKey((k) => k + 1);
    setIngredients(defaultIngredients);
  };

  return (
    <section
      id="builder"
      className="relative min-h-screen flex items-center py-24 px-6 transition-liquid overflow-hidden"
      style={{
        background: bgHue
          ? `radial-gradient(ellipse at 30% 60%, hsl(${bgHue}) 0%, hsl(var(--background)) 70%)`
          : undefined,
      }}
    >
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-32 -left-32 w-96 h-96 opacity-[0.06] animate-morph"
          style={{ backgroundColor: "hsl(var(--gold))" }}
        />
        <div
          className="absolute -bottom-48 -right-48 w-[500px] h-[500px] opacity-[0.04] animate-morph"
          style={{ backgroundColor: "hsl(var(--cream))", animationDelay: "-4s" }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-3 text-gold-glow">
            Craft Your Cup
          </h1>
          <p className="font-mono text-xs text-muted-foreground tracking-[0.4em] uppercase">
            Layer by layer · Drop by drop
          </p>
        </motion.div>

        {/* Split builder */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Controls */}
          <div>
            <IngredientList
              ingredients={ingredients}
              onAdjust={handleAdjust}
              onHover={setBgHue}
            />

            {/* Order summary */}
            <motion.div
              className="mt-8 glass rounded-2xl p-5 flex items-center justify-between"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div>
                <p className="font-display text-lg text-foreground">{drinkName}</p>
                <p className="font-mono text-xs text-muted-foreground tracking-wider">
                  BASE $3.00 + EXTRAS
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-2xl text-primary font-bold">
                  ${totalPrice.toFixed(2)}
                </p>
              </div>
            </motion.div>

            {/* Add button */}
            <motion.button
              className="mt-4 w-full py-4 rounded-2xl font-mono text-sm uppercase tracking-[0.3em] transition-liquid flex items-center justify-center gap-3 disabled:opacity-30"
              style={{
                background: totalFill > 0
                  ? "linear-gradient(135deg, hsl(var(--gold)), hsl(var(--gold-glow)))"
                  : "hsl(var(--muted))",
                color: totalFill > 0 ? "hsl(var(--charcoal-deep))" : "hsl(var(--muted-foreground))",
              }}
              whileHover={totalFill > 0 ? { scale: 1.02 } : {}}
              whileTap={totalFill > 0 ? { scale: 0.98 } : {}}
              onClick={handleAdd}
              disabled={totalFill <= 0}
              data-interactive
            >
              <Sparkles className="w-4 h-4" />
              Add to Order
            </motion.button>

            <AnimatePresence>
              {addedKey > 0 && (
                <motion.p
                  key={addedKey}
                  className="text-center font-mono text-xs text-primary mt-3 tracking-wider"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  ✓ Added to cart
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Cup */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <CupVisualizer layers={layers} totalFill={totalFill} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CoffeeBuilder;
