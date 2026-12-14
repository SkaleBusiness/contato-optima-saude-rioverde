import { type PointerEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';

function handlePointerGlow(e: PointerEvent<HTMLAnchorElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty('--glow-x', `${x}%`);
  e.currentTarget.style.setProperty('--glow-y', `${y}%`);
}

export function InstitutionalFooter() {
  const prefersReducedMotion = useReducedMotion();
  const [skaleLogoError, setSkaleLogoError] = useState(false);

  return (
    <footer className="relative z-20 w-full max-w-[500px] mx-auto px-5 mt-8 pb-10">
      {/* High-Prominence Horizontal Skale Marketing Signature Card */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.a
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
          href={SKALE_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onPointerMove={handlePointerGlow}
          aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — visitar Instagram"
          className="group glass-surface-base glass-skale-signature w-full flex flex-row items-center justify-between gap-3 sm:gap-4 px-4 sm:px-6 py-4 min-h-[108px] sm:min-h-[118px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#380D20]"
        >
          {/* Specular frosted top edge highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent"
          />

          {/* Subtle bottom sage edge refraction */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#90ABAB]/45 to-transparent"
          />

          {/* Dynamic pointer light refraction */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                'radial-gradient(260px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(255, 255, 255, 0.16), transparent 72%)',
            }}
          />

          {/* Periodic subtle shimmer across the agency badge */}
          <span
            aria-hidden="true"
            className="shimmer-sweep-subtle pointer-events-none absolute inset-y-0 left-0 w-[38%]"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.18) 50%, transparent 100%)',
            }}
          />

          {/* LEFT: Institutional agency attribution copy */}
          <span className="relative z-10 flex-1 min-w-0 text-left pr-1">
            <span className="block font-sans-ui font-medium text-[12.5px] sm:text-[13.5px] leading-[1.4] tracking-[0.01em] text-[#F9F5F6]/95 [text-wrap:balance]">
              Gestão de Tráfego Pago e Marketing por
            </span>
          </span>

          {/* CENTER: Delicate 1px vertical glass divider */}
          <span
            aria-hidden="true"
            className="relative z-10 w-[1px] h-12 sm:h-14 shrink-0"
            style={{
              background:
                'linear-gradient(to bottom, transparent 0%, rgba(217, 229, 227, 0.55) 50%, transparent 100%)',
            }}
          />

          {/* RIGHT (~45% internal card width): Official Skale Marketing PNG logo */}
          <span className="relative z-10 w-[45%] shrink-0 flex items-center justify-center pl-1">
            {!skaleLogoError ? (
              <span className="relative w-full aspect-[13/4] overflow-hidden flex items-center justify-center">
                <img
                  src="/assets/aistudio/logomarca_skale_ef9afbc7.png"
                  alt="Skale Marketing"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setSkaleLogoError(true)}
                  className="w-[125%] max-w-none h-auto shrink-0 translate-x-[0.5%] translate-y-[-0.8%] select-none pointer-events-none transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </span>
            ) : (
              <span className="font-sans-ui font-semibold text-lg tracking-tight text-white">
                skale
              </span>
            )}
          </span>
        </motion.a>
      </motion.div>
    </footer>
  );
}
