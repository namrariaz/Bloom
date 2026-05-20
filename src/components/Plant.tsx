import { motion } from "framer-motion";
import type { PlantType } from "@/hooks/use-gratitude-entries";

interface PlantProps {
  type: PlantType;
  size?: number;
  delay?: number;
  tint?: string; // override petal color (used by mood)
}

/**
 * Each plant is a small SVG illustration that grows in with a spring.
 * Pure CSS color tokens — pass `tint` to recolor petals based on mood.
 */
export function Plant({ type, size = 80, delay = 0, tint }: PlantProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      initial={{ scale: 0, y: 20, opacity: 0 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ delay, type: "spring", stiffness: 140, damping: 14 }}
      className="animate-sway"
      aria-label={`${type} plant`}
    >
      {/* dirt mound */}
      <ellipse cx="50" cy="92" rx="22" ry="5" fill="var(--bark)" opacity="0.35" />
      {renderPlant(type, tint)}
    </motion.svg>
  );
}

function renderPlant(type: PlantType, tint?: string) {
  const petal = tint ?? "var(--petal)";
  switch (type) {
    case "seed":
      return (
        <>
          <ellipse cx="50" cy="85" rx="6" ry="4" fill="var(--bark)" />
          <path d="M50 82 Q52 76 50 72 Q48 76 50 82" fill="var(--meadow)" />
        </>
      );
    case "sprout":
      return (
        <>
          <rect x="48.5" y="60" width="3" height="28" rx="1.5" fill="var(--meadow)" />
          <path d="M50 70 Q35 60 32 50 Q44 54 50 68" fill="var(--meadow)" />
          <path d="M50 72 Q65 62 68 52 Q56 56 50 70" fill="var(--meadow)" />
        </>
      );
    case "flower":
      return (
        <>
          <rect x="48.5" y="55" width="3" height="33" rx="1.5" fill="var(--meadow)" />
          <path d="M50 70 Q38 64 36 56 Q46 58 50 68" fill="var(--meadow)" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              cx="50"
              cy="40"
              rx="7"
              ry="11"
              fill={petal}
              transform={`rotate(${a} 50 50)`}
            />
          ))}
          <circle cx="50" cy="50" r="5" fill="var(--sunshine)" />
        </>
      );
    case "sunflower":
      return (
        <>
          <rect x="48" y="50" width="4" height="38" rx="2" fill="var(--meadow)" />
          <path d="M50 72 Q34 64 30 54 Q44 56 50 70" fill="var(--meadow)" />
          <path d="M50 76 Q66 68 70 58 Q56 60 50 74" fill="var(--meadow)" />
          {Array.from({ length: 12 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="28"
              rx="5"
              ry="12"
              fill="var(--sunshine)"
              transform={`rotate(${i * 30} 50 42)`}
            />
          ))}
          <circle cx="50" cy="42" r="8" fill="var(--bark)" />
        </>
      );
    case "tree":
      return (
        <>
          <rect x="46" y="55" width="8" height="35" rx="2" fill="var(--bark)" />
          <circle cx="50" cy="40" r="22" fill="var(--meadow)" />
          <circle cx="36" cy="46" r="14" fill="var(--meadow)" />
          <circle cx="64" cy="46" r="14" fill="var(--meadow)" />
          <circle cx="44" cy="35" r="3" fill={petal} />
          <circle cx="58" cy="42" r="3" fill={petal} />
          <circle cx="52" cy="28" r="3" fill="var(--sunshine)" />
        </>
      );
    case "magical":
      return (
        <>
          <rect x="46" y="55" width="8" height="35" rx="2" fill="var(--bark)" />
          <circle cx="50" cy="38" r="24" fill="url(#magicGrad)" />
          <defs>
            <radialGradient id="magicGrad">
              <stop offset="0%" stopColor="var(--sunshine)" />
              <stop offset="60%" stopColor={petal} />
              <stop offset="100%" stopColor="var(--meadow)" />
            </radialGradient>
          </defs>
          {[15, 30, 50, 70, 85].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={20 + (i % 2) * 10}
              r="1.5"
              fill="var(--sunshine)"
              opacity="0.8"
            />
          ))}
        </>
      );
  }
}
