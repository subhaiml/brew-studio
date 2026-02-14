import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard as CardIcon, Lock } from "lucide-react";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  total: number;
}

const PaymentModal = ({ open, onClose, total }: PaymentModalProps) => {
  const [flipped, setFlipped] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [name, setName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);
  const [done, setDone] = useState(false);

  const formatCard = (v: string) => {
    const digits = v.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setDone(true);
      setTimeout(() => {
        setDone(false);
        onClose();
      }, 2000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ backgroundColor: "hsl(0 0% 0% / 0.6)", backdropFilter: "blur(10px)" }}
            onClick={onClose}
          />

          <motion.div
            className="relative glass-strong rounded-3xl p-8 w-full max-w-md"
            initial={{ scale: 0.9, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {done ? (
              <motion.div
                className="text-center py-12"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <span className="text-5xl block mb-4">☕</span>
                <h3 className="font-display text-2xl text-foreground mb-2">Payment Complete</h3>
                <p className="font-mono text-xs text-muted-foreground">Your brew is being prepared</p>
              </motion.div>
            ) : (
              <>
                <h3 className="font-display text-2xl text-foreground mb-1">Checkout</h3>
                <p className="font-mono text-xs text-muted-foreground tracking-wider mb-6">
                  Total: ${total.toFixed(2)}
                </p>

                {/* 3D Card */}
                <div className="mb-6 perspective-[1000px]">
                  <motion.div
                    className="relative w-full h-48 rounded-2xl"
                    animate={{ rotateY: flipped ? 180 : 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Front */}
                    <div
                      className="absolute inset-0 rounded-2xl p-6 flex flex-col justify-between"
                      style={{
                        backfaceVisibility: "hidden",
                        background: "linear-gradient(135deg, hsl(var(--espresso)), hsl(0 8% 15%))",
                        border: "1px solid hsl(var(--gold) / 0.3)",
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <CardIcon className="w-8 h-8 text-primary" />
                        <span className="font-mono text-[10px] text-muted-foreground">BRĒW CARD</span>
                      </div>
                      <p className="font-mono text-lg text-foreground tracking-[0.15em]">
                        {cardNumber || "•••• •••• •••• ••••"}
                      </p>
                      <div className="flex justify-between">
                        <div>
                          <p className="font-mono text-[8px] text-muted-foreground uppercase">Cardholder</p>
                          <p className="font-mono text-xs text-foreground">{name || "YOUR NAME"}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[8px] text-muted-foreground uppercase">Expires</p>
                          <p className="font-mono text-xs text-foreground">{expiry || "MM/YY"}</p>
                        </div>
                      </div>
                    </div>

                    {/* Back */}
                    <div
                      className="absolute inset-0 rounded-2xl p-6 flex flex-col justify-center"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        background: "linear-gradient(135deg, hsl(0 8% 15%), hsl(var(--espresso)))",
                        border: "1px solid hsl(var(--gold) / 0.3)",
                      }}
                    >
                      <div className="w-full h-10 bg-foreground/20 rounded mb-6" />
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-8 bg-foreground/10 rounded" />
                        <p className="font-mono text-lg text-primary w-16 text-center">
                          {cvv || "•••"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Form */}
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Card Number"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCard(e.target.value))}
                    className="w-full px-4 py-3 bg-secondary rounded-xl font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-liquid"
                    onFocus={() => setFlipped(false)}
                  />
                  <input
                    type="text"
                    placeholder="Cardholder Name"
                    value={name}
                    onChange={(e) => setName(e.target.value.toUpperCase())}
                    className="w-full px-4 py-3 bg-secondary rounded-xl font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-liquid"
                    onFocus={() => setFlipped(false)}
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value.slice(0, 5))}
                      className="w-full px-4 py-3 bg-secondary rounded-xl font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-liquid"
                      onFocus={() => setFlipped(false)}
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                      className="w-full px-4 py-3 bg-secondary rounded-xl font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-liquid"
                      onFocus={() => setFlipped(true)}
                      onBlur={() => setFlipped(false)}
                    />
                  </div>

                  <motion.button
                    className="w-full py-4 rounded-xl font-mono text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-liquid"
                    style={{
                      background: "linear-gradient(135deg, hsl(var(--gold)), hsl(var(--gold-glow)))",
                      color: "hsl(var(--charcoal-deep))",
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePay}
                    disabled={processing}
                    data-interactive
                  >
                    {processing ? (
                      <motion.div
                        className="w-5 h-5 border-2 border-charcoal-deep/30 border-t-charcoal-deep rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        Pay ${total.toFixed(2)}
                      </>
                    )}
                  </motion.button>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PaymentModal;
