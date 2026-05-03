"use client";
import { useEffect, useRef, useState } from "react";

// ── Shaadi Mahal — LoadingScreen ─────────────────────────────────────────────
//
// Drop-in page loader. Two usage patterns:
//
//  A) Initial page load — mount unconditionally, auto-hides when ready:
//     <LoadingScreen />
//
//  B) Route transition — control via prop:
//     <LoadingScreen visible={isNavigating} />
//
//  C) Combined (recommended with PageTransition):
//     Mount once in layout.tsx. Pass `visible` from your router event state.
//
// The component renders a full-screen charcoal overlay with:
//  · Dual counter-rotating lotus / mandala SVG with diya flame
//  · Animated floating marigold petals
//  · Gold shimmer progress bar driven by `phases[]`
//  · Cormorant Garamond wordmark
//  · Fades out smoothly on completion
// ─────────────────────────────────────────────────────────────────────────────

interface Props {
  /** Control visibility externally (route transitions). Omit for auto-mode. */
  visible?: boolean;
  /** Called after fade-out completes */
  onDone?: () => void;
  /** Min display time in ms before it can exit (prevents flash). Default 1800 */
  minDuration?: number;
}

const PHASES = [
  { pct: 18, label: "Lighting the diyas…" },
  { pct: 36, label: "Stringing the marigolds…" },
  { pct: 54, label: "Adorning the mandap…" },
  { pct: 72, label: "Welcoming the guests…" },
  { pct: 90, label: "The stage is set…" },
  { pct: 100, label: "Namaste — Welcome" },
];

const PETAL_COLORS = ["#E8820C", "#C9973A", "#E8C97A", "#E8C5B0", "#3D0C11"];

interface Petal {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
  rot: number;
}

function makePetals(n = 14): Petal[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    x: 10 + Math.random() * 80,
    size: 4 + Math.random() * 5,
    duration: 5 + Math.random() * 7,
    delay: Math.random() * 6,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    rot: Math.random() * 360,
  }));
}

export default function LoadingScreen({
  visible,
  onDone,
  minDuration = 1800,
}: Props) {
  const [progress, setProgress] = useState(0);
  const [label, setLabel] = useState("Preparing your experience");
  const [labelVis, setLabelVis] = useState(true);
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);
  const [petals] = useState<Petal[]>(() => makePetals(14));

  const phaseRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startRef = useRef(Date.now());

  // Advance progress through phases
  const runPhase = () => {
    const idx = phaseRef.current;
    if (idx >= PHASES.length) return;

    const { pct, label: lbl } = PHASES[idx];
    setProgress(pct);
    setLabelVis(false);
    setTimeout(() => {
      setLabel(lbl);
      setLabelVis(true);
    }, 200);
    phaseRef.current++;

    if (phaseRef.current < PHASES.length) {
      timerRef.current = setTimeout(runPhase, 850 + Math.random() * 450);
    } else {
      // All phases done — respect minDuration then fade out
      const elapsed = Date.now() - startRef.current;
      const wait = Math.max(0, minDuration - elapsed);
      timerRef.current = setTimeout(() => exit(), wait);
    }
  };

  const exit = () => {
    setFading(true);
    setTimeout(() => {
      setMounted(false);
      onDone?.();
    }, 600);
  };

  // Auto-mode: start on mount
  useEffect(() => {
    startRef.current = Date.now();
    timerRef.current = setTimeout(runPhase, 500);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Controlled mode: respond to `visible` prop
  useEffect(() => {
    if (visible === undefined) return;
    if (visible) {
      // Reset
      phaseRef.current = 0;
      startRef.current = Date.now();
      setProgress(0);
      setLabel("Preparing your experience");
      setFading(false);
      setMounted(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(runPhase, 500);
    } else {
      exit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#1A1208",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.6s cubic-bezier(0.22,1,0.36,1)",
        pointerEvents: fading ? "none" : "all",
      }}
    >
      {/* Radial gold glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,151,58,0.10) 0%, transparent 70%)",
        }}
      />

      {/* Corner ornaments */}
      {(["tl", "tr", "bl", "br"] as const).map((pos) => (
        <CornerOrnament key={pos} position={pos} />
      ))}

      {/* Floating petals */}
      {petals.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            bottom: "-12px",
            width: `${p.size}px`,
            height: `${p.size * 1.6}px`,
            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
            background: p.color,
            opacity: 0,
            transform: `rotate(${p.rot}deg)`,
            animation: `sm-float ${p.duration}s ${p.delay}s linear infinite`,
            pointerEvents: "none",
          }}
        />
      ))}

      {/* Mandala */}
      <div
        style={{
          position: "relative",
          width: 200,
          height: 200,
          marginBottom: 36,
        }}
      >
        {/* Outer — rotates clockwise */}
        <svg
          viewBox="0 0 200 200"
          width="200"
          height="200"
          style={{
            animation: "sm-rot-cw 18s linear infinite",
            transformOrigin: "50% 50%",
          }}
        >
          {/* Outer dots */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <circle
              key={deg}
              cx="100"
              cy="14"
              r="2"
              fill="#C9973A"
              opacity="0.4"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          {/* Outer petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
            <ellipse
              key={deg}
              cx="100"
              cy="30"
              rx="7"
              ry="18"
              fill="none"
              stroke="#C9973A"
              strokeWidth="0.75"
              opacity="0.6"
              transform={`rotate(${deg} 100 100)`}
              style={{
                animation: `sm-pulse 3s ${i * 0.375}s ease-in-out infinite`,
              }}
            />
          ))}
          {/* Ring guides */}
          <circle
            cx="100"
            cy="100"
            r="52"
            fill="none"
            stroke="rgba(201,151,58,0.12)"
            strokeWidth="0.5"
          />
          <circle
            cx="100"
            cy="100"
            r="40"
            fill="none"
            stroke="rgba(201,151,58,0.18)"
            strokeWidth="0.5"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Inner — counter-rotates */}
        <svg
          viewBox="0 0 200 200"
          width="200"
          height="200"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            animation: "sm-rot-ccw 12s linear infinite",
            transformOrigin: "50% 50%",
          }}
        >
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="100"
              cy="66"
              rx="5"
              ry="12"
              fill="rgba(232,130,12,0.55)"
              transform={`rotate(${deg} 100 100)`}
            />
          ))}
          <circle
            cx="100"
            cy="100"
            r="10"
            fill="none"
            stroke="rgba(201,151,58,0.35)"
            strokeWidth="0.75"
          />
          {[0, 90, 180, 270].map((deg) => (
            <rect
              key={deg}
              x="97"
              y="78"
              width="6"
              height="6"
              fill="none"
              stroke="#C9973A"
              strokeWidth="0.75"
              opacity="0.7"
              transform={`rotate(45 100 81) rotate(${deg} 100 100)`}
            />
          ))}
        </svg>

        {/* Diya flame — static centre */}
        <svg
          viewBox="0 0 200 200"
          width="200"
          height="200"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <circle cx="100" cy="100" r="7" fill="#3D0C11" />
          <circle cx="100" cy="100" r="4" fill="#E8820C" opacity="0.9">
            <animate
              attributeName="r"
              values="3.5;5;3.5"
              dur="1.6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.9;1;0.9"
              dur="1.6s"
              repeatCount="indefinite"
            />
          </circle>
          <ellipse cx="100" cy="95" rx="2" ry="4" fill="#E8C97A" opacity="0.8">
            <animate
              attributeName="ry"
              values="4;6;4"
              dur="1.6s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              values="0.8;1;0.8"
              dur="1.6s"
              repeatCount="indefinite"
            />
          </ellipse>
        </svg>
      </div>

      {/* Wordmark */}
      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontWeight: 300,
          fontSize: 32,
          color: "#F5F0E8",
          letterSpacing: "6px",
          textTransform: "uppercase",
          marginBottom: 6,
          animation: "sm-fade-up 1s cubic-bezier(0.22,1,0.36,1) both",
        }}
      >
        Shaadi <span style={{ color: "#C9973A" }}>Mahal</span>
      </p>

      <p
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic",
          fontSize: 13,
          color: "rgba(245,240,232,0.38)",
          letterSpacing: "3px",
          marginBottom: 52,
          animation: "sm-fade-up 1s cubic-bezier(0.22,1,0.36,1) 0.15s both",
        }}
      >
        Where love becomes a legend
      </p>

      {/* Progress bar */}
      <div
        style={{
          width: 220,
          animation: "sm-fade-up 1s cubic-bezier(0.22,1,0.36,1) 0.3s both",
        }}
      >
        {/* Diamond-end ornament row */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              fontSize: 5,
              color: "rgba(201,151,58,0.45)",
              flexShrink: 0,
            }}
          >
            ◆
          </span>
          <div
            style={{
              flex: 1,
              height: 1,
              background: "rgba(201,151,58,0.15)",
              borderRadius: 1,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${progress}%`,
                background: "linear-gradient(90deg, #C9973A, #E8820C, #C9973A)",
                backgroundSize: "200% 100%",
                borderRadius: 1,
                transition: "width 0.45s cubic-bezier(0.22,1,0.36,1)",
                animation: "sm-shimmer 2s linear infinite",
              }}
            />
          </div>
          <span
            style={{
              fontSize: 5,
              color: "rgba(201,151,58,0.45)",
              flexShrink: 0,
            }}
          >
            ◆
          </span>
        </div>

        {/* Phase label */}
        <p
          style={{
            textAlign: "center",
            fontSize: 10,
            letterSpacing: "3.5px",
            textTransform: "uppercase",
            color: "rgba(245,240,232,0.30)",
            marginTop: 14,
            fontFamily: "'DM Sans', sans-serif",
            minHeight: 14,
            opacity: labelVis ? 1 : 0,
            transition: "opacity 0.3s",
          }}
        >
          {label}
        </p>
      </div>

      {/* Keyframes injected once */}
      <style>{`
        @keyframes sm-rot-cw   { to { transform: rotate(360deg);  } }
        @keyframes sm-rot-ccw  { to { transform: rotate(-360deg); } }
        @keyframes sm-pulse    { 0%,100% { opacity:.55 } 50% { opacity:1 } }
        @keyframes sm-fade-up  { from { opacity:0; transform:translateY(12px) } to { opacity:1; transform:none } }
        @keyframes sm-float {
          0%   { opacity:0; transform:translateY(0) rotate(0deg) scale(.6); }
          10%  { opacity:.6; }
          90%  { opacity:.3; }
          100% { opacity:0; transform:translateY(-420px) rotate(540deg) scale(1); }
        }
        @keyframes sm-shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position:-200% 0; }
        }
      `}</style>
    </div>
  );
}

// ── Corner ornament ───────────────────────────────────────────────────────────
type Corner = "tl" | "tr" | "bl" | "br";

function CornerOrnament({ position }: { position: Corner }) {
  const transforms: Record<Corner, string> = {
    tl: "none",
    tr: "scaleX(-1)",
    bl: "scaleY(-1)",
    br: "scale(-1)",
  };
  const placement: Record<Corner, React.CSSProperties> = {
    tl: { top: 20, left: 20 },
    tr: { top: 20, right: 20 },
    bl: { bottom: 20, left: 20 },
    br: { bottom: 20, right: 20 },
  };
  return (
    <div
      style={{
        position: "absolute",
        width: 48,
        height: 48,
        opacity: 0.18,
        transform: transforms[position],
        ...placement[position],
      }}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width="48"
        height="48"
      >
        <path d="M2 46 L2 2 L46 2" stroke="#C9973A" strokeWidth="1" />
        <path
          d="M2 24 L12 14 L22 24 L12 34 Z"
          fill="none"
          stroke="#C9973A"
          strokeWidth="0.75"
        />
        <circle cx="2" cy="2" r="2" fill="#E8820C" />
      </svg>
    </div>
  );
}
