import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import AdditionalSections from './components/AdditionalSections';
import './index.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <AdditionalSections />
        <Projects />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}

export default App;
