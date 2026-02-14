import { motion } from "framer-motion";

interface LiquidLayer {
  id: string;
  color: string;
  height: number;
  label: string;
}

interface CupVisualizerProps {
  layers: LiquidLayer[];
  totalFill: number;
}

const WaveSvg = ({ color, delay = 0 }: { color: string; delay?: number }) => (
  <svg
    className="absolute top-0 left-0 w-[200%]"
    style={{ animation: `wave 3s ease-in-out ${delay}s infinite` }}
    viewBox="0 0 1200 30"
    preserveAspectRatio="none"
  >
    <path
      d="M0,15 C150,0 350,30 600,15 C850,0 1050,30 1200,15 L1200,30 L0,30 Z"
      fill={color}
    />
  </svg>
);

const CupVisualizer = ({ layers, totalFill }: CupVisualizerProps) => {
  return (
    <div className="flex flex-col items-center justify-center">
      {/* Steam */}
      {totalFill > 20 && (
        <div className="relative h-12 w-20 mb-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute bottom-0 w-1 rounded-full"
              style={{
                left: `${30 + i * 20}%`,
                backgroundColor: "hsl(var(--cream) / 0.15)",
              }}
              animate={{
                height: [8, 24, 8],
                opacity: [0.2, 0.5, 0],
                y: [0, -20, -35],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Cup */}
      <div className="relative">
        {/* Cup body */}
        <div
          className="relative w-48 h-64 overflow-hidden border-2 border-foreground/20"
          style={{
            borderRadius: "8px 8px 40px 40px",
            background: "linear-gradient(180deg, hsl(var(--glass-bg)), hsl(0 0% 100% / 0.02))",
          }}
        >
          {/* Liquid container */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden" style={{ borderRadius: "0 0 38px 38px" }}>
            {layers.map((layer, index) => (
              <motion.div
                key={layer.id}
                className="relative w-full overflow-hidden"
                initial={{ height: 0 }}
                animate={{ height: `${layer.height * 2.56}px` }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 14,
                  mass: 0.8,
                }}
              >
                {/* Wave on top of each layer */}
                {index === layers.length - 1 && layer.height > 0 && (
                  <div className="absolute -top-3 left-0 w-full h-4 overflow-hidden">
                    <WaveSvg color={layer.color} />
                    <WaveSvg color={layer.color} delay={0.5} />
                  </div>
                )}
                <div
                  className="w-full h-full"
                  style={{ backgroundColor: layer.color }}
                />
              </motion.div>
            ))}
          </div>

          {/* Glass reflection */}
          <div
            className="absolute top-0 left-2 w-3 h-full opacity-10 rounded-full"
            style={{
              background: "linear-gradient(180deg, white 0%, transparent 60%)",
            }}
          />

          {/* Measurement lines */}
          {[25, 50, 75].map((mark) => (
            <div
              key={mark}
              className="absolute left-0 right-0 border-t border-foreground/5 flex items-center"
              style={{ bottom: `${mark}%` }}
            >
              <span className="font-mono text-[8px] text-muted-foreground/40 ml-2">
                {mark * 3}ml
              </span>
            </div>
          ))}
        </div>

        {/* Cup handle */}
        <div
          className="absolute right-[-24px] top-[30%] w-6 h-16 border-2 border-foreground/20 rounded-r-full border-l-0"
        />

        {/* Saucer */}
        <div
          className="mt-1 mx-auto w-56 h-3 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, hsl(var(--foreground) / 0.1), transparent)",
          }}
        />
      </div>

      {/* Fill percentage */}
      <motion.p
        className="font-mono text-xs text-muted-foreground mt-4 tracking-widest"
        animate={{ opacity: totalFill > 0 ? 1 : 0.3 }}
      >
        {Math.round(totalFill)}% FILLED — {Math.round(totalFill * 2.25)}ML
      </motion.p>
    </div>
  );
};

export default CupVisualizer;
