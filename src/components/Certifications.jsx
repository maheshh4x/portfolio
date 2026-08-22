import React, { useState } from 'react';
import { usePortfolioData } from '../hooks/usePortfolioData';

// Skeleton card shown while loading
const SkeletonCert = () => (
  <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', animation: 'pulse 1.5s infinite', flexShrink: 0 }} />
      <div style={{ height: '1.2rem', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', flex: 1, animation: 'pulse 1.5s infinite' }} />
    </div>
    <div style={{ height: '1rem', borderRadius: '6px', background: 'rgba(255,255,255,0.04)', width: '50%', animation: 'pulse 1.5s infinite' }} />
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
      {[1, 2, 3].map(n => (
        <div key={n} style={{ height: '1.5rem', width: '70px', borderRadius: '20px', background: 'rgba(255,255,255,0.04)', animation: 'pulse 1.5s infinite' }} />
      ))}
    </div>
  </div>
);

const Certifications = () => {
  const { certifications, loading, error } = usePortfolioData();
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section id="certifications" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Certifications</h2>

        {/* Error state */}
        {error && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--primary-glow)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚠️</div>
            <p>Could not load certifications from database.</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{error}</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Loading skeletons */}
          {loading && !error && [1, 2, 3].map(n => <SkeletonCert key={n} />)}

          {/* Loaded certifications */}
          {!loading && !error && certifications.map((cert) => (
            <button
              key={cert.id}
              className="glass-panel glow-card certification-card"
              type="button"
              style={{ padding: '2rem', display: 'flex', flexDirection: 'column', cursor: 'pointer', textAlign: 'left', color: 'inherit', width: '100%' }}
              onClick={() => setActiveCert(cert)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '32px', color: 'var(--primary-glow)' }}>🎓</span>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>{cert.title}</h3>
              </div>
              <p style={{ color: 'var(--primary)', fontWeight: '500', marginBottom: '0.5rem' }}>{cert.issuer}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: 'auto', paddingTop: '1.5rem' }}>
                {(cert.skills || []).map((skill, idx) => (
                  <span key={idx} style={{ padding: '0.3rem 0.8rem', background: 'var(--surface-color)', borderRadius: '20px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      {activeCert && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(10px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          zIndex: 9999, padding: '1rem'
        }} role="presentation" onClick={() => setActiveCert(null)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-title"
            onClick={(event) => event.stopPropagation()}
            style={{
            width: '100%', maxWidth: '800px', height: 'auto', minHeight: '550px',
            background: '#fff',
            borderRadius: '12px',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '3rem', textAlign: 'center', color: '#1a1a2e'
          }}>
            <button
              onClick={() => setActiveCert(null)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'rgba(0,0,0,0.1)', border: 'none', width: '40px', height: '40px', borderRadius: '50%', color: '#000', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }}
              onMouseOver={(e) => e.target.style.background = 'rgba(0,0,0,0.2)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(0,0,0,0.1)'}
            >✕</button>

            {activeCert.image ? (
              <div style={{ zIndex: 1, width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <img src={activeCert.image} alt={activeCert.title} style={{ maxWidth: '100%', maxHeight: '500px', objectFit: 'contain', borderRadius: '8px' }} />
              </div>
            ) : (
              <>
                <div style={{ position: 'absolute', top: '20px', left: '20px', right: '20px', bottom: '20px', border: '10px solid #f1f1f1', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', top: '35px', left: '35px', right: '35px', bottom: '35px', border: '2px solid #ddd', pointerEvents: 'none' }} />

                <div style={{ zIndex: 1 }}>
                  <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏅</div>
                  <h1 id="certificate-title" style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: '#111', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '2rem' }}>
                    Certificate of Completion
                  </h1>
                  <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '1rem' }}>This is to certify that</p>
                  <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: '#333', borderBottom: '2px solid #ccc', paddingBottom: '1rem', marginBottom: '2rem', display: 'inline-block' }}>
                    Yaralagadda Mahesh
                  </h2>
                  <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '1rem' }}>has successfully completed the course</p>
                  <h3 style={{ fontSize: '1.8rem', color: '#222', marginBottom: '0.5rem', background: activeCert.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                    {activeCert.title}
                  </h3>
                  <p style={{ fontSize: '1.1rem', color: '#666', fontWeight: 'bold' }}>issued by {activeCert.issuer}</p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', maxWidth: '500px', margin: '4rem auto 0 auto' }}>
                    <div style={{ borderTop: '1px solid #999', paddingTop: '0.5rem', width: '150px' }}>
                      <p style={{ fontSize: '0.9rem', color: '#555' }}>Date of Issue</p>
                      <p style={{ fontWeight: 'bold', color: '#333' }}>{activeCert.date}</p>
                    </div>
                    <div style={{ borderTop: '1px solid #999', paddingTop: '0.5rem', width: '150px' }}>
                      <p style={{ fontSize: '0.9rem', color: '#555' }}>Signature</p>
                      <p style={{ fontFamily: 'cursive', fontSize: '1.2rem', color: '#333' }}>Verified</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
