'use client';

import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { Hero } from '@/app/components/sections/Hero';
import { Experience } from '@/app/components/sections/Experience';
import { Skills } from '@/app/components/sections/Skills';
import { Languages } from '@/app/components/sections/Languages';
import { Projects } from '@/app/components/sections/Projects';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Experience />
      <Skills />
      <Languages />
      <Projects />
      <Footer />
    </main>
  );
}
