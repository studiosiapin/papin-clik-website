import React from 'react';
import Hero from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Projects } from '../components/sections/Projects';
import { Content } from '../components/sections/Content';
import Contact from '../components/sections/Contact';

export const HomePage: React.FC = () => {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
    </main>
  );
};