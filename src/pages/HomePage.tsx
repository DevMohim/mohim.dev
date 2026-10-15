import AboutSection from '@/components/About';
import ContactSection from '@/components/Contact';
import HeroSection from '@/components/Hero';
import ProjectsSection from '@/components/Projects';
import ResumeSection from '@/components/Resume';
import SkillsSection from '@/components/Skills';
import React from 'react';

const Home = () => {
   return (
      <div className="flex flex-col w-full">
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