import { type PointerEvent, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const WHATSAPP_URL =
  'https://wa.me/5564996258497?text=Ol%C3%A1%2C%20vim%20pelo%20Instagram%20e%20quero%20falar%20com%20o%20atendimento%20da%20Optima%20Sa%C3%BAde.';
const WEBSITE_URL = 'https://optimasaude.com.br/';
const LOCATION_URL = 'https://share.google/VMKl2Rudmkrx2AZC2';

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.141.688-.078.188-.219.797-.938 1.016-1.266.219-.328.422-.266.719-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[22px] h-[22px]"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M2.75 12h18.5" />
      <path d="M12 2.75c2.7 2.6 4.1 5.95 4.1 9.25s-1.4 6.65-4.1 9.25c-2.7-2.6-4.1-5.95-4.1-9.25S9.3 5.35 12 2.75Z" />
    </svg>
  );
}

function LocationPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[22px] h-[22px]"
      aria-hidden="true"
    >
      <path d="M12 21.25s6.75-5.62 6.75-11.25a6.75 6.75 0 1 0-13.5 0c0 5.63 6.75 11.25 6.75 11.25Z" />
      <circle cx="12" cy="10" r="2.35" />
    </svg>
  );
}

function ArrowChevron() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-[18px] h-[18px]"
      aria-hidden="true"
    >
      <path d="M4.5 10h10.5" />
      <path d="M10.5 5.5 15 10l-4.5 4.5" />
    </svg>
  );
}

function handlePointerGlow(e: PointerEvent<HTMLAnchorElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty('--glow-x', `${x}%`);
  e.currentTarget.style.setProperty('--glow-y', `${y}%`);
}

export function ActionLinksSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.11,
        delayChildren: prefersReducedMotion ? 0 : 0.45,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <motion.nav
      aria-label="Canais oficiais Optima Saúde"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-20 w-full max-w-[500px] mx-auto px-5 mt-7 flex flex-col gap-3.5"
    >
      {/* 1. PRIMARY ACTION: WhatsApp (Sage Green Liquid Glass) */}
      <motion.a
        variants={itemVariants}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.982 }}
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={handlePointerGlow}
        onPointerDown={() => setActiveId('whatsapp')}
        onPointerUp={() => setActiveId(null)}
        onPointerCancel={() => setActiveId(null)}
        aria-label="Fale com a Optima Saúde pelo WhatsApp"
        className="group glass-surface-base glass-sage-primary flex items-center gap-3.5 sm:gap-4 px-4 sm:px-5 py-4 min-h-[82px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9E5E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#651937]"
      >
        {/* Top specular glass refraction highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/90 to-transparent"
        />

        {/* Pointer dynamic light refraction */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(240px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(255, 255, 255, 0.34), transparent 70%)',
          }}
        />

        {/* Periodic liquid shimmer sweep */}
        <span
          aria-hidden="true"
          className="shimmer-sweep-primary pointer-events-none absolute inset-y-0 left-0 w-[42%]"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.52) 50%, transparent 100%)',
          }}
        />

        {/* Tap luminous pulse */}
        {activeId === 'whatsapp' && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-white/25"
          />
        )}

        {/* Left WhatsApp Crystal Lens */}
        <span className="relative z-10 flex items-center justify-center w-12 h-12 shrink-0 rounded-[16px] bg-white/55 text-[#380D20] border border-white/75 shadow-[0_6px_16px_-4px_rgba(56,13,32,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] transition-transform duration-300 ease-out group-hover:scale-[1.06]">
          <WhatsAppIcon />
        </span>

        {/* Middle Title & Subtitle */}
        <span className="relative z-10 flex-1 min-w-0 flex flex-col justify-center text-left">
          <span className="font-sans-ui font-semibold text-[16px] sm:text-[17px] leading-[1.24] tracking-[-0.01em] text-[#380D20]">
            Fale com a Optima Saúde
          </span>
          <span className="mt-0.5 font-sans-ui font-medium text-[13px] sm:text-[13.5px] leading-[1.35] text-[#50132D]/95">
            Agende sua consulta e fale com nossa equipe.
          </span>
        </span>

        {/* Right Directional Arrow */}
        <span className="relative z-10 shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#380D20]/10 text-[#380D20] transition-transform duration-300 ease-out group-hover:translate-x-1">
          <ArrowChevron />
        </span>
      </motion.a>

      {/* 2. SECONDARY ACTION: Official Website (Advanced Marsala Chroma Glass) */}
      <motion.a
        variants={itemVariants}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.984 }}
        href={WEBSITE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={handlePointerGlow}
        aria-label="Conheça nosso site oficial"
        className="group glass-surface-base glass-marsala-chroma flex items-center gap-3.5 sm:gap-4 px-4 sm:px-5 py-3.5 min-h-[76px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9E5E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#651937]"
      >
        {/* Top specular glass refraction highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#D9E5E3]/65 to-transparent"
        />

        {/* Pointer dynamic light refraction */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(240px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(217, 229, 227, 0.16), transparent 70%)',
          }}
        />

        {/* Left Globe Crystal Lens */}
        <span className="relative z-10 flex items-center justify-center w-11 h-11 shrink-0 rounded-[15px] bg-[#90ABAB]/20 text-[#D9E5E3] border border-[#D9E5E3]/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-transform duration-300 ease-out group-hover:scale-[1.06] group-hover:rotate-[8deg]">
          <GlobeIcon />
        </span>

        {/* Middle Title & Subtitle */}
        <span className="relative z-10 flex-1 min-w-0 flex flex-col justify-center text-left">
          <span className="font-sans-ui font-semibold text-[15.5px] sm:text-[16.5px] leading-[1.24] tracking-[0.005em] text-white">
            Conheça nosso site
          </span>
          <span className="mt-0.5 font-sans-ui font-normal text-[13px] sm:text-[13.5px] leading-[1.35] text-[#D8B3C2]">
            Saiba mais sobre a Optima Saúde.
          </span>
        </span>

        {/* Right Directional Arrow */}
        <span className="relative z-10 shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.08] text-[#D9E5E3] transition-transform duration-300 ease-out group-hover:translate-x-1">
          <ArrowChevron />
        </span>
      </motion.a>

      {/* 3. TERTIARY ACTION: Location (Burgundy Liquid Glass) */}
      <motion.a
        variants={itemVariants}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.984 }}
        href={LOCATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        onPointerMove={handlePointerGlow}
        aria-label="Nossa localização no Google"
        className="group glass-surface-base glass-burgundy-smoked flex items-center gap-3.5 sm:gap-4 px-4 sm:px-5 py-3.5 min-h-[76px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9E5E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#651937]"
      >
        {/* Top specular glass refraction highlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#90ABAB]/60 to-transparent"
        />

        {/* Pointer dynamic light refraction */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'radial-gradient(240px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(144, 171, 171, 0.16), transparent 70%)',
          }}
        />

        {/* Left Location Pin Crystal Lens with gentle lift microinteraction */}
        <span className="relative z-10 flex items-center justify-center w-11 h-11 shrink-0 rounded-[15px] bg-[#90ABAB]/16 text-[#90ABAB] border border-[#90ABAB]/35 shadow-[inset_0_1px_0_rgba(217,229,227,0.28)] transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.06] group-hover:text-[#D9E5E3]">
          <LocationPinIcon />
        </span>

        {/* Middle Title & Subtitle */}
        <span className="relative z-10 flex-1 min-w-0 flex flex-col justify-center text-left">
          <span className="font-sans-ui font-semibold text-[15.5px] sm:text-[16.5px] leading-[1.24] tracking-[0.005em] text-white">
            Nossa localização
          </span>
          <span className="mt-0.5 font-sans-ui font-normal text-[13px] sm:text-[13.5px] leading-[1.35] text-[#D9E5E3]/85">
            Encontre a Optima Saúde.
          </span>
        </span>

        {/* Right Directional Arrow */}
        <span className="relative z-10 shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#90ABAB]/12 text-[#D9E5E3] transition-transform duration-300 ease-out group-hover:translate-x-1">
          <ArrowChevron />
        </span>
      </motion.a>
    </motion.nav>
  );
}
