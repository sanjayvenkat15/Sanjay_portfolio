import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Statement from './sections/Statement';
import Contact from './sections/Contact';
import useSmoothScroll from './hooks/useSmoothScroll';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [loading, setLoading] = useState(true);

  // Enable Lenis smooth scrolling only once the preloader has finished,
  // so ScrollTrigger measures the real layout.
  useSmoothScroll(!loading);

  // Refresh ScrollTrigger after the preloader reveal and after webfonts
  // settle, so all start/end positions are correct.
  useEffect(() => {
    if (loading) return;
    const refresh = () => ScrollTrigger.refresh();
    const t = setTimeout(refresh, 120);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }
    window.addEventListener('load', refresh);
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', refresh);
    };
  }, [loading]);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <ScrollProgress />
      <CustomCursor />
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <Navbar ready={!loading} />
      <main id="main">
        <Hero ready={!loading} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Statement />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
