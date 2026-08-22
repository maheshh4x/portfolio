import React from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const Hero = () => {
  const { settings } = usePortfolioData();
  const heroData = settings.hero;
  return (
    <section id="home" className="hero-section" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      paddingTop: '80px',
      position: 'relative'
    }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="hero-copy" style={{ flex: '1 1 400px', maxWidth: '600px', textAlign: 'left' }}>
          <div className="availability-pill" style={{ marginBottom: '1.5rem', display: 'inline-block', padding: '0.4rem 1.2rem', borderRadius: '20px', background: 'rgba(138, 43, 226, 0.1)', border: '1px solid var(--primary)', color: 'var(--secondary)', fontWeight: '600', fontSize: '0.9rem' }}>
            {heroData.availability}
          </div>
          <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', marginBottom: '1rem', lineHeight: '1.1' }}>
            Hi, I'm <br />
            <span className="gradient-text">{heroData.name}</span><br/>
            <span className="gradient-text">{heroData.lastName}</span>
          </h1>
          <h2 style={{ fontSize: '1.3rem', color: 'var(--text-muted)', marginBottom: '2.5rem', fontWeight: '400', lineHeight: '1.6' }}>
            {heroData.subtitle} {heroData.highlights.map((h, i) => (
              <React.Fragment key={i}>
                <span style={{color: 'var(--text-main)', fontWeight: '600'}}>{h}</span>
                {i < heroData.highlights.length - 2 ? ', ' : i === heroData.highlights.length - 2 ? ' and ' : '.'}
              </React.Fragment>
            ))}
          </h2>
          
          <div className="hero-actions" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-primary">
              View My Work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <button className="btn-outline" onClick={() => window.open(heroData.resumeLink, '_blank')}>
              <Download size={17} aria-hidden="true" /> Download Resume
            </button>
          </div>
        </div>

        {heroData.photo && (
          <div className="hero-visual" style={{ flex: '1 1 300px', display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: '350px',
              aspectRatio: '1/1',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              padding: '6px',
              position: 'relative'
            }}>
              <img 
                src={heroData.photo} 
                alt={`${heroData.name} profile`} 
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: '50%',
                  backgroundColor: 'var(--surface-color)'
                }} 
              />
              <div style={{
                position: 'absolute',
                top: 0, left: 0, right: 0, bottom: 0,
                borderRadius: '50%',
                boxShadow: '0 0 40px rgba(138, 43, 226, 0.4)',
                pointerEvents: 'none'
              }}></div>
            </div>
          </div>
        )}
      </div>
      
    </section>
  );
};

export default Hero;
