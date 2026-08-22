import React, { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="site-nav" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: isScrolled ? '1rem 0' : '1.5rem 0',
      transition: 'all 0.3s ease',
      background: isScrolled ? 'rgba(10, 10, 14, 0.8)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(12px)' : 'none',
      borderBottom: isScrolled ? '1px solid var(--surface-border)' : '1px solid transparent'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <a href="#home" title="Home"
          style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'var(--font-display)' }}
        >
          Y <span className="gradient-text">.Bose</span>
        </a>
        
        {/* Desktop Nav */}
        <div style={{ display: 'none', gap: '2rem' }} className="desktop-nav">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              style={{ fontWeight: '500', transition: 'color 0.3s ease' }}
              onMouseOver={(e) => e.target.style.color = 'var(--secondary)'}
              onMouseOut={(e) => e.target.style.color = 'var(--text-main)'}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a
            href="/admin.html"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open portfolio editor"
            title="Portfolio editor"
            style={{ color: 'var(--text-muted)', display: 'inline-flex', padding: '0.35rem' }}
          >
            <Settings size={17} aria-hidden="true" />
          </a>
          <button 
            className="mobile-nav-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', cursor: 'pointer', display: 'block' }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--bg-color)',
          borderBottom: '1px solid var(--surface-border)',
          display: 'flex',
          flexDirection: 'column',
          padding: '1rem 0'
        }}>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              style={{ padding: '1rem', textAlign: 'center', borderBottom: '1px solid var(--surface-border)' }}
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-nav-toggle { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
