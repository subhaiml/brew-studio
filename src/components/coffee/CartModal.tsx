import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2 } from "lucide-react";

interface CartItem {
    id: string;
    name: string;
    price: number;
    layers?: { color: string; height: number }[];
}

interface CartModalProps {
    open: boolean;
    onClose: () => void;
    cartItems: CartItem[];
    onRemoveItem: (id: string) => void;
}

const CartModal = ({ open, onClose, cartItems, onRemoveItem }: CartModalProps) => {
    const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    <motion.div
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-md max-h-[80vh] glass-strong rounded-3xl overflow-hidden"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                        <div className="p-6 border-b border-primary/10">
                            <div className="flex items-center justify-between">
                                <h2 className="font-display text-2xl font-bold text-foreground">Your Cart</h2>
                                <motion.button
                                    className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary transition-liquid"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={onClose}
                                    data-interactive
                                >
                                    <X className="w-5 h-5" />
                                </motion.button>
                            </div>
                            <p className="font-mono text-xs text-muted-foreground tracking-wider mt-1">
                                {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
                            </p>
                        </div>

                        <div className="overflow-y-auto max-h-[50vh] p-6">
                            {cartItems.length === 0 ? (
                                <div className="text-center py-12">
                                    <p className="font-mono text-sm text-muted-foreground">Your cart is empty</p>
                                    <p className="font-mono text-xs text-muted-foreground mt-2">Start building your perfect brew!</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {cartItems.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            className="glass rounded-2xl p-4 flex items-center gap-4"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            {item.layers ? (
                                                <div className="w-12 h-16 rounded-b-xl border-2 border-primary/30 overflow-hidden bg-secondary flex-shrink-0">
                                                    {item.layers.map((layer, i) => (
                                                        <div
                                                            key={i}
                                                            className="w-full transition-liquid"
                                                            style={{
                                                                height: `${layer.height}%`,
                                                                backgroundColor: layer.color,
                                                            }}
                                                        />
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="w-12 h-16 rounded-xl glass flex items-center justify-center text-3xl flex-shrink-0">
                                                    {item.name.includes('Biscotti') && '🍪'}
                                                    {item.name.includes('Croissant') && '🥐'}
                                                    {item.name.includes('Truffle') && '🍫'}
                                                    {item.name.includes('Madeleines') && '🧁'}
                                                    {item.name.includes('Financier') && '🌰'}
                                                    {item.name.includes('Roll') && '🍥'}
                                                </div>
                                            )}

                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-display text-base text-foreground truncate">{item.name}</h3>
                                                <p className="font-mono text-sm text-primary font-bold">${item.price.toFixed(2)}</p>
                                            </div>

                                            <motion.button
                                                className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-red-500 transition-liquid flex-shrink-0"
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => onRemoveItem(item.id)}
                                                data-interactive
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </motion.button>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="p-6 border-t border-primary/10">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="font-display text-lg text-foreground">Total</span>
                                    <span className="font-mono text-2xl text-primary font-bold">${totalPrice.toFixed(2)}</span>
                                </div>
                                <motion.button
                                    className="w-full py-3 rounded-xl font-mono text-sm uppercase tracking-[0.2em] transition-liquid"
                                    style={{
                                        background: "linear-gradient(135deg, hsl(var(--gold)), hsl(var(--gold-glow)))",
                                        color: "hsl(var(--charcoal-deep))",
                                    }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    data-interactive
                                >
                                    Proceed to Checkout
                                </motion.button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartModal;
