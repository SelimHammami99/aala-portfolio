'use client';

import { AnimatedHero } from "@/components/ui/animated-hero"

export function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <div className="container mx-auto max-w-4xl text-center">
        <div className="block">
          <AnimatedHero />
        </div>
      </div>
    </section>
  );
}
