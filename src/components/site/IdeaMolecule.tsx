"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./motion";

/*
 * The idea behind SAPOK, drawn: loose atoms (small ideas) drift in from where they are
 * scattered, bond to one another, and form one large molecule.
 */

type Atom = { x: number; y: number; r: number; label?: string; from: [number, number] };

const CORE = { x: 260, y: 220, r: 62 };

const ATOMS: Atom[] = [
  { x: 260, y: 70, r: 38, label: "An idea", from: [-70, -40] },
  { x: 402, y: 140, r: 38, label: "A sketch", from: [80, -60] },
  { x: 402, y: 300, r: 38, label: "A need", from: [90, 50] },
  { x: 260, y: 370, r: 38, label: "A dream", from: [50, 60] },
  { x: 118, y: 300, r: 38, label: "A question", from: [-80, 60] },
  { x: 118, y: 140, r: 38, label: "A problem", from: [-90, -50] },
  // Smaller atoms that join the ones above
  { x: 342, y: 34, r: 11, from: [60, -20] },
  { x: 478, y: 96, r: 11, from: [30, -50] },
  { x: 480, y: 340, r: 11, from: [30, 40] },
  { x: 178, y: 416, r: 11, from: [-60, 20] },
  { x: 40, y: 340, r: 11, from: [-30, 50] },
  { x: 42, y: 96, r: 11, from: [-30, -40] },
];

/** Pairs of atoms that bond to each other (the first six also bond to the core). */
const BONDS: [number, number][] = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]];

export default function IdeaMolecule() {
  const reduce = useReducedMotion();
  const bond = (delay: number) => ({
    variants: {
      hidden: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
      show: { pathLength: 1, opacity: 1, transition: { duration: 0.6, ease: EASE, delay: reduce ? 0 : delay } },
    },
  });
  return (
    <motion.svg
      viewBox="0 0 520 440"
      className="mx-auto w-full max-w-xl"
      role="img"
      aria-label="Small atoms, each a little idea, joining together into one large molecule"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
    >
      <defs>
        <radialGradient id="idea-glow">
          <stop offset="0" stopColor="var(--teal)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--teal)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="idea-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--teal)" />
          <stop offset="1" stopColor="var(--teal-deep)" />
        </linearGradient>
      </defs>
      <circle cx={CORE.x} cy={CORE.y} r="210" fill="url(#idea-glow)" />

      <g stroke="var(--teal)" strokeWidth="2.5" strokeLinecap="round">
        {ATOMS.slice(0, 6).map((a, i) => (
          <motion.line key={i} x1={a.x} y1={a.y} x2={CORE.x} y2={CORE.y} strokeOpacity="0.8" {...bond(1 + i * 0.08)} />
        ))}
        {BONDS.map(([a, b]) => (
          <motion.line key={`${a}-${b}`} x1={ATOMS[a].x} y1={ATOMS[a].y} x2={ATOMS[b].x} y2={ATOMS[b].y} strokeOpacity="0.4" {...bond(0.8 + a * 0.08)} />
        ))}
      </g>

      {ATOMS.map((a, i) => (
        <motion.g
          key={i}
          variants={{
            hidden: { x: reduce ? 0 : a.from[0], y: reduce ? 0 : a.from[1], opacity: reduce ? 1 : 0.35 },
            show: { x: 0, y: 0, opacity: 1, transition: { duration: reduce ? 0 : 1, ease: EASE, delay: reduce ? 0 : i * 0.05 } },
          }}
        >
          <circle cx={a.x} cy={a.y} r={a.r} fill={a.label ? "var(--raised)" : "var(--coral)"} stroke={a.label ? "var(--teal)" : "none"} strokeWidth="2" />
          {a.label && (
            <text x={a.x} y={a.y} textAnchor="middle" dominantBaseline="central" fill="var(--paper)" fontSize="11.5" fontWeight="600">
              {a.label}
            </text>
          )}
        </motion.g>
      ))}

      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        variants={{ hidden: { scale: reduce ? 1 : 0.4, opacity: reduce ? 1 : 0 }, show: { scale: 1, opacity: 1, transition: { duration: 0.9, ease: EASE, delay: reduce ? 0 : 1.1 } } }}
      >
        <circle cx={CORE.x} cy={CORE.y} r={CORE.r} fill="url(#idea-core)" />
        <text x={CORE.x} y={CORE.y - 10} textAnchor="middle" dominantBaseline="central" fill="var(--ink)" fontSize="17" fontWeight="800">
          Something
        </text>
        <text x={CORE.x} y={CORE.y + 12} textAnchor="middle" dominantBaseline="central" fill="var(--ink)" fontSize="17" fontWeight="800">
          big
        </text>
      </motion.g>
    </motion.svg>
  );
}
