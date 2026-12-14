/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { ActionLinksSection } from './components/ActionLinksSection';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeroFacadeAndBrand } from './components/HeroFacadeAndBrand';
import { InstitutionalFooter } from './components/InstitutionalFooter';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full flex flex-col justify-between overflow-x-hidden selection:bg-[#90ABAB]/40 selection:text-white">
        {/* Shared Continuous Background, Aurora & Institutional Graphic Pattern */}
        <AmbientBackdrop />

        {/* Main Vertical Experience */}
        <main className="relative z-10 flex-1 w-full flex flex-col items-center">
          <HeroFacadeAndBrand />
          <ActionLinksSection />
        </main>

        {/* Compact Institutional Info + Prominent Skale Marketing Signature */}
        <InstitutionalFooter />
      </div>
    </MotionConfig>
  );
}
