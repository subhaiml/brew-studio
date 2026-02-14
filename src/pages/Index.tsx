import { useState, useCallback } from "react";
import CustomCursor from "@/components/coffee/CustomCursor";
import Header from "@/components/coffee/Header";
import CoffeeBuilder from "@/components/coffee/CoffeeBuilder";
import AddOnsSection from "@/components/coffee/AddOnsSection";
import AuthModal from "@/components/coffee/AuthModal";
import PaymentModal from "@/components/coffee/PaymentModal";
import CartModal from "@/components/coffee/CartModal";
import Footer from "@/components/coffee/Footer";
import { motion } from "framer-motion";
import { User, CreditCard } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  layers?: { color: string; height: number }[];
}

const Index = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [authOpen, setAuthOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [cartModalOpen, setCartModalOpen] = useState(false);

  const handleAddToCart = useCallback((item: CartItem) => {
    setCartItems((prev) => [...prev, item]);
  }, []);

  const handleRemoveFromCart = useCallback((id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <CustomCursor />
      <Header cartItems={cartItems} onCartClick={() => setCartModalOpen(true)} />

      <main>
        <CoffeeBuilder onAddToCart={handleAddToCart} />
        <AddOnsSection onAddToCart={handleAddToCart} />

        {/* CTA / Checkout strip */}
        {cartItems.length > 0 && (
          <motion.div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-2xl px-6 py-4 flex items-center gap-6"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <p className="font-mono text-xs text-foreground">
              {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} · <span className="text-primary">${totalPrice.toFixed(2)}</span>
            </p>
            <motion.button
              className="px-5 py-2.5 rounded-xl font-mono text-xs uppercase tracking-[0.2em] transition-liquid"
              style={{
                background: "linear-gradient(135deg, hsl(var(--gold)), hsl(var(--gold-glow)))",
                color: "hsl(var(--charcoal-deep))",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setPaymentOpen(true)}
              data-interactive
            >
              <CreditCard className="w-3.5 h-3.5 inline mr-2" />
              Checkout
            </motion.button>
          </motion.div>
        )}

        {/* Floating auth button */}
        <motion.button
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary transition-liquid"
          whileHover={{ scale: 1.1 }}
          onClick={() => setAuthOpen(true)}
          data-interactive
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <User className="w-5 h-5" />
        </motion.button>
      </main>

      <Footer />

      <CartModal
        open={cartModalOpen}
        onClose={() => setCartModalOpen(false)}
        cartItems={cartItems}
        onRemoveItem={handleRemoveFromCart}
      />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <PaymentModal open={paymentOpen} onClose={() => setPaymentOpen(false)} total={totalPrice} />
    </div>
  );
};

export default Index;
