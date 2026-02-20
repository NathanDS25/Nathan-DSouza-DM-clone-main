import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Brands from './components/Brands';
import About from './components/About';
import Projects from './components/Projects';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

import Collections from './components/Collections';

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);

  useEffect(() => {
    // Progress counter for preloader
    if (loading) {
      const interval = setInterval(() => {
        setLoadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setLoading(false), 500);
            return 100;
          }
          return prev + Math.floor(Math.random() * 15) + 5; // Irregular increments for "real" feel
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [loading]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }

    const visits = parseInt(localStorage.getItem('visit_count') || '0');
    localStorage.setItem('visit_count', (visits + 1).toString());

    // Intersection Observer for scroll reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-hidden').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [isDark, loading]); // Added loading as dependency to re-run observer after content mounts

  const toggleTheme = () => setIsDark(!isDark);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-charcoal flex items-center justify-center z-[100] transition-opacity duration-1000">
        <div className="flex flex-col items-center w-64 md:w-96">
          <h1 className="text-warm-white text-3xl md:text-5xl tracking-[0.8em] font-light animate-pulse mb-12">DMHOME</h1>
          <div className="flex flex-col items-center w-full">
            <div className="flex justify-between w-full mb-2">
              <span className="text-[10px] text-warm-white/40 tracking-widest uppercase">Initializing Luxury</span>
              <span className="text-[10px] text-gold font-mono">{loadProgress}%</span>
            </div>
            <div className="w-full h-[1px] bg-warm-white/10 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gold transition-all duration-300 ease-out"
                style={{ width: `${loadProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-background text-foreground font-sans selection:bg-gold/30 selection:text-gold transition-all duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
      <Navbar toggleTheme={toggleTheme} isDark={isDark} />

      <main>
        <Hero />
        <div className="reveal-hidden"><Collections /></div>
        <div className="reveal-hidden"><About /></div>
        <div className="reveal-hidden"><Brands /></div>
        <Projects />
        <div className="reveal-hidden"><Newsletter /></div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
