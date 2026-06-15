import React from 'react';

const About = () => {
  const education = [
    {
      institution: "VVIT University, Andhra Pradesh",
      degree: "B.Tech in Computer Science and Engineering",
      score: "CGPA: 8/10",
      year: "2027"
    },
    {
      institution: "Sri Chaitanya, Andhra Pradesh",
      degree: "State Board",
      score: "Percentage: 9.2/10",
      year: "2023"
    },
    {
      institution: "DR.K.K.R GOWTHAM, Andhra Pradesh",
      degree: "State Board",
      score: "CGPA: 10/10",
      year: "2021"
    }
  ];

  const skills = [
    { category: "Languages", items: ["Python", "SQL", "JavaScript", "HTML", "CSS"], icon: <span style={{fontSize: '24px'}}>💻</span> },
    { category: "Data Tools", items: ["MS Excel"], icon: <span style={{fontSize: '24px'}}>📊</span> },
    { category: "Frameworks/Tools", items: ["Git", "GitHub"], icon: <span style={{fontSize: '24px'}}>🛠</span> },
    { category: "Soft Skills", items: ["Problem Solving", "Teamwork", "Decision Making"], icon: <span style={{fontSize: '24px'}}>🧠</span> }
  ];

  const certifications = [
    "Career Essentials in Generative AI by Microsoft and LinkedIn",
    "Generative AI by Google Cloud skill boost",
    "Business analytics with excel"
  ];

  return (
    <section id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        {/* Summary & Photo */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '4rem', alignItems: 'center' }}>
          
          <div className="profile-photo-container" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', top: -10, left: -10, right: 10, bottom: 10, background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '20px', zIndex: -1, opacity: 0.6, filter: 'blur(20px)' }}></div>
            <img src="/profile.jpg" alt="Profile" className="profile-photo-img" style={{ width: '100%', maxWidth: '350px', borderRadius: '20px', border: '2px solid var(--primary)', objectFit: 'cover' }} />
          </div>

          <div className="glass-panel" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--text-main)' }}>Who Am I?</h3>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.8' }}>
              I'm a Computer Science Engineering student with strong interest in <strong style={{color: 'var(--primary-glow)'}}>Machine Learning</strong>, <strong style={{color: 'var(--secondary)'}}>Artificial Intelligence</strong>, and Web Development. Skilled in Python, JavaScript, and problem solving. Motivated to learn new technologies and apply my knowledge to building impactful real-world projects.
            </p>
            
            {/* Quick Stats */}
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', flex: '1', minWidth: '100px', textAlign: 'center', border: '1px solid var(--surface-border)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>5+</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Projects Built</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', flex: '1', minWidth: '100px', textAlign: 'center', border: '1px solid var(--surface-border)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--secondary)' }}>3+</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Certifications</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', flex: '1', minWidth: '100px', textAlign: 'center', border: '1px solid var(--surface-border)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary-glow)' }}>8.0</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>CGPA</div>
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
                {skill.icon}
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
