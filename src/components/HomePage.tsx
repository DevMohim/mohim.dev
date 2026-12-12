'use client';

import React, { useRef } from 'react';
import AboutSection from '@/components/About';
import ContactSection from '@/components/Contact';
import HeroSection from '@/components/Hero';
import ProjectsSection from '@/components/Projects';
import ResumeSection from '@/components/Resume';
import SkillsSection from '@/components/Skills';
import { useGsapAnimations } from '@/hooks/useGsapAnimations';

const Home = () => {
   const rootRef = useRef<HTMLDivElement>(null);
   // Hero entrance, section scroll reveals, word cascades & glow parallax.
   useGsapAnimations(rootRef);

   return (
      <div ref={rootRef} className="flex flex-col w-full">
         <HeroSection />
         <AboutSection />
         <SkillsSection />
         <ProjectsSection />
         <ResumeSection />
         <ContactSection />
      </div>
   );
};

export default Home;
