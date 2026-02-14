import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export interface Ingredient {
  id: string;
  name: string;
  color: string;
  bgHue: string;
  amount: number;
  maxAmount: number;
  price: number;
  unit: string;
}

interface IngredientListProps {
  ingredients: Ingredient[];
  onAdjust: (id: string, delta: number) => void;
  onHover: (bgHue: string | null) => void;
}

const IngredientList = ({ ingredients, onAdjust, onHover }: IngredientListProps) => {
  return (
    <div className="space-y-3">
      <h3 className="font-display text-sm text-muted-foreground uppercase tracking-[0.3em] mb-6">
        Ingredients
      </h3>
      {ingredients.map((item, index) => (
        <motion.div
          key={item.id}
          className="glass rounded-2xl p-4 flex items-center justify-between gap-4 group transition-liquid hover:border-primary/30"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => onHover(item.bgHue)}
          onMouseLeave={() => onHover(null)}
          data-interactive
        >
          {/* Color swatch */}
          <div
            className="w-4 h-4 rounded-full shrink-0 transition-liquid"
            style={{ backgroundColor: item.color }}
          />

          {/* Name & price */}
          <div className="flex-1 min-w-0">
            <p className="font-display text-base text-foreground">{item.name}</p>
            <p className="font-mono text-[10px] text-muted-foreground tracking-wider">
              +${item.price.toFixed(2)} / {item.unit}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <motion.button
              className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-primary hover:text-primary-foreground transition-liquid"
              whileTap={{ scale: 0.85 }}
              onClick={() => onAdjust(item.id, -1)}
              data-interactive
            >
              <Minus className="w-3 h-3" />
            </motion.button>

            <span className="font-mono text-sm w-6 text-center text-foreground">
              {item.amount}
            </span>

            <motion.button
              className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-foreground/60 hover:text-foreground hover:bg-primary hover:text-primary-foreground transition-liquid"
              whileTap={{ scale: 0.85 }}
              onClick={() => onAdjust(item.id, 1)}
              data-interactive
            >
              <Plus className="w-3 h-3" />
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default IngredientList;
