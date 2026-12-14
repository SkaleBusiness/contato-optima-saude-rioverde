import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

/**
 * Full-width clinic facade photography seamlessly dissolved into the shared
 * institutional background via genuine CSS mask-image transparency, followed
 * by the official Optima Saúde logo and editorial brand statement.
 */
export function HeroFacadeAndBrand() {
  const prefersReducedMotion = useReducedMotion();
  const [facadeError, setFacadeError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const { scrollY } = useScroll();
  const photoParallaxY = useTransform(scrollY, [0, 420], [0, 38]);

  return (
    <header className="relative w-full flex flex-col items-center">
      {/* Full-width Facade Stage with Real CSS Transparency Mask */}
      <div className="relative w-full max-w-[920px] mx-auto">
        <div className="hero-photo-lateral-mask w-full">
          <div className="hero-photo-mask h-[38svh] min-h-[250px] max-h-[385px] w-full">
            {!facadeError ? (
              <motion.div
                className="w-full h-full will-change-transform"
                style={prefersReducedMotion ? undefined : { y: photoParallaxY }}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 1.07 }
                }
                animate={{ opacity: 1, scale: 1.01 }}
                transition={{
                  duration: 1.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <img
                  src="/assets/aistudio/optima_fachada_e5ebb348.png"
                  alt="Fachada da Clínica Optima Saúde"
                  referrerPolicy="no-referrer"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  onError={() => setFacadeError(true)}
                  className="block w-full h-full object-cover object-[42%_34%] select-none"
                />
              </motion.div>
            ) : (
              <div
                aria-hidden="true"
                className="w-full h-full"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 35%, rgba(141, 47, 83, 0.55) 0%, rgba(101, 25, 55, 0.35) 55%, transparent 100%)',
                }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Institutional Logo & Core Editorial Lockup */}
      <div className="relative z-20 w-full max-w-[500px] mx-auto px-5 -mt-12 sm:-mt-14 flex flex-col items-center text-center">
        {/* Soft volumetric radial wine glow behind logo to ensure flawless contrast */}
        <div
          aria-hidden="true"
          className="absolute -top-6 left-1/2 -translate-x-1/2 w-[92%] h-36 rounded-full blur-2xl pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(56, 13, 32, 0.72) 0%, rgba(101, 25, 55, 0.42) 48%, transparent 76%)',
          }}
        />

        {/* Official Optima Saúde Logomarca (unmodified proportions & colors) */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 16, scale: 0.97 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[240px] sm:w-[276px] aspect-[1920/690] overflow-hidden flex items-center justify-center drop-shadow-[0_10px_28px_rgba(24,4,13,0.58)]"
        >
          {!logoError ? (
            <img
              src="/assets/aistudio/skale_9913d67b.png"
              alt="Optima Saúde"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              onError={() => setLogoError(true)}
              className="w-full max-w-none h-auto shrink-0 select-none pointer-events-none"
            />
          ) : (
            <span className="font-editorial text-4xl font-semibold tracking-tight text-white">
              Optima Saúde
            </span>
          )}
        </motion.div>
      </div>
    </header>
  );
}
