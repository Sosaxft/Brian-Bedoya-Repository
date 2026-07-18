import React from 'react';
import Header from './components/Header';
import LandingSection from './components/LandingSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <LandingSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}
