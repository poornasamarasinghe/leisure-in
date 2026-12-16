import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import ScrollReveal from '@/components/motion/ScrollReveal';
import ScrollEffects from '@/components/motion/ScrollEffects';
import LoopGate from '@/components/motion/LoopGate';

/**
 * PageFrame — shared shell matching Travel-Sample's PageFrame architecture:
 * mounts navigation, main content wrapper, footer, and global motion engines.
 */
export default function PageFrame({
  home = false,
  children,
}: {
  home?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <div id="main" className="min-h-screen flex flex-col bg-white">
        <Navigation overlay={home} />
        <div className="flex-1">{children}</div>
        <Footer />
      </div>
      <ScrollReveal />
      <ScrollEffects />
      <LoopGate />
    </>
  );
}
