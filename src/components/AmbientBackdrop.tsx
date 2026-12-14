import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Continuous shared backdrop spanning the entire viewport:
 * - Institutional wine-marsala base gradient
 * - Animated Burgundy & Sage Aurora lighting layers
 * - Official Optima curved-arc & '+' institutional graphic pattern
 *   with ultra-subtle scroll parallax and depth masking
 */
export function AmbientBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const patternY = useTransform(scrollY, [0, 800], [0, -32]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden optima-canvas-bg"
    >
      {/* Animated Marsala radial aurora */}
      <div
        className="aurora-layer-marsala absolute -top-[18%] -left-[15%] w-[130%] h-[72%] rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(ellipse at 38% 36%, rgba(141, 47, 83, 0.72) 0%, rgba(101, 25, 55, 0.34) 48%, transparent 74%)',
        }}
      />

      {/* Animated Sage Grey-Green specular aurora */}
      <div
        className="aurora-layer-sage absolute top-[28%] -right-[22%] w-[110%] h-[65%] rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(ellipse at 65% 45%, rgba(144, 171, 171, 0.24) 0%, rgba(86, 119, 119, 0.16) 44%, transparent 72%)',
        }}
      />

      {/* Lower deep wine anchor glow */}
      <div
        className="absolute -bottom-[20%] left-[-10%] w-[120%] h-[60%] rounded-full blur-[100px]"
        style={{
          background:
            'radial-gradient(ellipse at 45% 75%, rgba(56, 13, 32, 0.92) 0%, rgba(80, 19, 45, 0.45) 55%, transparent 80%)',
        }}
      />

      {/* Institutional Optima Graphic Pattern (curved arc + '+' addition motif) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: patternY }}
        className="absolute inset-x-0 -top-12 -bottom-16 opacity-[0.075]"
      >
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
        >
          <defs>
            <pattern
              id="optima-institutional-pattern"
              width="136"
              height="136"
              patternUnits="userSpaceOnUse"
            >
              {/* Curved arc + '+' motif faithful to the Optima Saúde brand mark */}
              <g
                fill="none"
                stroke="#D9E5E3"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <path d="M 42 26 A 21 21 0 1 0 58 60" />
                <path d="M 55 18 V 36 M 46 27 H 64" />
              </g>
              <g
                fill="none"
                stroke="#D8B3C2"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.7"
              >
                <path d="M 108 92 A 16 16 0 1 0 120 118" />
                <path d="M 118 85 V 99 M 111 92 H 125" />
              </g>
            </pattern>
            <radialGradient id="pattern-mask-grad" cx="50%" cy="48%" r="65%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="70%" stopColor="white" stopOpacity="0.65" />
              <stop offset="100%" stopColor="white" stopOpacity="0.2" />
            </radialGradient>
            <mask id="pattern-soft-mask">
              <rect width="100%" height="100%" fill="url(#pattern-mask-grad)" />
            </mask>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#optima-institutional-pattern)"
            mask="url(#pattern-soft-mask)"
          />
        </svg>
      </motion.div>

      {/* Subtle out-of-focus luminous bokeh points */}
      <div
        className="bokeh-orb absolute top-[22%] left-[12%] w-24 h-24 rounded-full blur-2xl"
        style={{ background: 'rgba(144, 171, 171, 0.14)' }}
      />
      <div
        className="bokeh-orb absolute top-[58%] right-[10%] w-32 h-32 rounded-full blur-3xl"
        style={{
          background: 'rgba(216, 179, 194, 0.14)',
          animationDelay: '3.5s',
        }}
      />
      <div
        className="bokeh-orb absolute bottom-[14%] left-[22%] w-28 h-28 rounded-full blur-2xl"
        style={{
          background: 'rgba(144, 171, 171, 0.12)',
          animationDelay: '6.2s',
        }}
      />
    </div>
  );
}
