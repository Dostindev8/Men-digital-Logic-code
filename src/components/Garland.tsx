import { useReducedMotion } from "../hooks/useReducedMotion";

const LIGHT_COLORS = [
  "#D4A843", // gold
  "#1B5E20", // pine
  "#9B2335", // berry
  "#F8F9FA", // snow-white
  "#D4A843",
  "#1B5E20",
  "#9B2335",
  "#F8F9FA",
  "#D4A843",
  "#1B5E20",
  "#9B2335",
  "#F8F9FA",
  "#D4A843",
  "#1B5E20",
  "#9B2335",
];

interface GarlandProps {
  christmasOn: boolean;
}

export function Garland({ christmasOn }: GarlandProps) {
  const reducedMotion = useReducedMotion();

  if (!christmasOn || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden relative"
      style={{ height: "28px" }}
    >
      {/* Rope */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 8 Q 60 24 120 8 Q 180 24 240 8 Q 300 24 360 8 Q 420 24 480 8 Q 540 24 600 8 Q 660 24 720 8 Q 780 24 840 8 Q 900 24 960 8 Q 1020 24 1080 8 Q 1140 24 1200 8"
          fill="none"
          stroke="#8A6818"
          strokeWidth="1.5"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Lights */}
      {LIGHT_COLORS.map((color, i) => {
        const x = (i / (LIGHT_COLORS.length - 1)) * 100;
        // Swag y: sin curve for the garland droop
        const phase = (i / (LIGHT_COLORS.length - 1)) * Math.PI;
        const y = 6 + Math.sin(phase) * 10;
        const delay = (i * 0.3) % 1.8;

        return (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${x}%`,
              top: `${y}px`,
              width: 10,
              height: 14,
              borderRadius: "50% 50% 50% 50% / 40% 40% 60% 60%",
              background: color,
              boxShadow: `0 0 6px 2px ${color}88`,
              transform: "translateX(-50%)",
              animation: `garland-blink 1.8s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}

      <style>{`
        @keyframes garland-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
