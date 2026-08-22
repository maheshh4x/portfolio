import React from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const About = () => {
  const { settings } = usePortfolioData();
  const aboutData = settings.about;
  const education = aboutData.education.map(item => {
    const [institution, degree, score, year] = item.split('|');
    return { institution, degree, score, year };
  });
  const skills = aboutData.skills.map(item => {
    const [category, items, icon] = item.split('|');
    return { category, items: items.split(',').map(skill => skill.trim()), icon };
  });

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">{aboutData.title}</h2>
        
        {/* Summary & Photo */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '4rem', alignItems: 'center' }}>
          
          <div className="profile-photo-container about-photo" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', top: -10, left: -10, right: 10, bottom: 10, background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '20px', zIndex: -1, opacity: 0.6, filter: 'blur(20px)' }}></div>
            <img src={aboutData.photo} alt="About Mahesh" className="profile-photo-img" style={{ width: '100%', maxWidth: '350px', borderRadius: '20px', border: '2px solid var(--primary)', objectFit: 'cover' }} />
          </div>

          <div className="glass-panel about-summary" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text-main)' }}>{aboutData.heading}</h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.8' }}>
              {aboutData.bio}
            </p>
            
            {/* Quick Stats */}
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', flex: '1', minWidth: '100px', textAlign: 'center', border: '1px solid var(--surface-border)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{aboutData.stats[0].split('|')[0]}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{aboutData.stats[0].split('|')[1]}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', flex: '1', minWidth: '100px', textAlign: 'center', border: '1px solid var(--surface-border)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)' }}>{aboutData.stats[1].split('|')[0]}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{aboutData.stats[1].split('|')[1]}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', flex: '1', minWidth: '100px', textAlign: 'center', border: '1px solid var(--surface-border)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-glow)' }}>{aboutData.stats[2].split('|')[0]}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{aboutData.stats[2].split('|')[1]}</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          {/* Education Timeline */}
          <div className="glass-panel glow-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{fontSize: '28px', color: 'var(--primary)'}}>📘</span>
              <h3>Education</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {education.map((edu, idx) => (
                <div key={idx} style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--surface-border)' }}>
                  <div style={{ position: 'absolute', left: '-6px', top: '0', width: '10px', height: '10px', borderRadius: '50%', background: 'var(--secondary)', boxShadow: '0 0 10px var(--secondary)' }} />
                  <h4 style={{ color: 'var(--text-main)', marginBottom: '0.2rem' }}>{edu.degree}</h4>
                  <p style={{ color: 'var(--primary)', fontWeight: '500', marginBottom: '0.2rem' }}>{edu.institution}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <span>{edu.score}</span>
                    <span>{edu.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Skills */}
        <h3 style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>Technical Skills</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {skills.map((skill, idx) => (
            <div key={idx} className="glass-panel glow-card" style={{ padding: '1.5rem', textAlign: 'center' }}>
              <div style={{ display: 'inline-block', padding: '1rem', borderRadius: '50%', background: 'var(--surface-color)', marginBottom: '1rem' }}>
                <span style={{ fontSize: '24px' }}>{skill.icon === 'code' ? '💻' : skill.icon === 'chart' ? '📊' : skill.icon === 'tools' ? '🛠' : '🧠'}</span>
              </div>
              <h4 style={{ marginBottom: '1rem', color: 'var(--text-main)' }}>{skill.category}</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                {skill.items.map((item, i) => (
                  <span key={i} style={{ padding: '0.4rem 0.8rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.85rem', color: 'var(--text-muted)', border: '1px solid var(--surface-border)' }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
