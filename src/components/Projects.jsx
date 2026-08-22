import React, { useEffect, useRef, useState } from 'react';
import { GitBranch, Search } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';

// Skeleton card shown while Firestore data is loading
const SkeletonCard = () => (
  <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div style={{ height: '150px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', animation: 'pulse 1.5s infinite' }} />
    <div style={{ height: '1.5rem', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', width: '70%', animation: 'pulse 1.5s infinite' }} />
    <div style={{ height: '1rem', borderRadius: '6px', background: 'rgba(255,255,255,0.04)', animation: 'pulse 1.5s infinite' }} />
    <div style={{ height: '1rem', borderRadius: '6px', background: 'rgba(255,255,255,0.04)', width: '80%', animation: 'pulse 1.5s infinite' }} />
  </div>
);

const Projects = () => {
  const { projects, loading, error } = usePortfolioData();
  const [activeProject, setActiveProject] = useState(null);
  const [isSimulating, setIsSimulating]   = useState(false);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const timersRef = useRef([]);

  useEffect(() => () => {
    timersRef.current.forEach(clearTimeout);
  }, []);

  const handleRunProject = (project) => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setActiveProject(project);
    setIsSimulating(true);
    setSimulationLogs([]);

    const logs = project.logs || [];
    logs.forEach((log, index) => {
      const timer = setTimeout(() => {
        setSimulationLogs(prev => [...prev, log]);
        if (index === logs.length - 1) setIsSimulating(false);
      }, (index + 1) * 800);
      timersRef.current.push(timer);
    });
  };

  const closeModal = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    setActiveProject(null);
    setSimulationLogs([]);
    setIsSimulating(false);
  };

  const categories = ['All', ...new Set(projects.flatMap(project => project.categories || project.tags || []))];
  const filteredProjects = projects.filter(project => {
    const haystack = `${project.title} ${project.description} ${(project.tags || []).join(' ')} ${(project.categories || []).join(' ')}`.toLowerCase();
    const matchesSearch = haystack.includes(search.toLowerCase());
    const matchesCategory = category === 'All' || (project.categories || project.tags || []).includes(category);
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="project-tools">
          <label className="project-search"><Search size={18} aria-hidden="true" /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search projects..." aria-label="Search projects" /></label>
          <div className="project-filters" aria-label="Filter projects by category">
            {categories.map(item => <button key={item} type="button" className={category === item ? 'filter-active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>

        {/* Error state */}
        {error && (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--primary-glow)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚠️</div>
            <p>Could not load projects from database.</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{error}</p>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          {/* Loading skeletons */}
          {loading && !error && [1, 2].map(n => <SkeletonCard key={n} />)}

          {/* Loaded projects */}
          {!loading && !error && filteredProjects.map((project) => (
            <div key={project.id} className="glass-panel glow-card project-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div className="project-media" style={{
                height: '150px',
                borderRadius: '12px',
                background: project.gradient || 'linear-gradient(135deg, #8a2be2, #00e5ff)',
                marginBottom: '1.5rem',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: 0.8
              }}>
                {project.image ? <img src={project.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} /> : <span style={{ fontSize: '64px', opacity: 0.7 }}>⚡</span>}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-main)' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flexGrow: 1 }}>{project.description}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {(project.tags || []).map((tag, idx) => (
                  <span key={idx} style={{ padding: '0.3rem 0.8rem', background: 'var(--surface-color)', borderRadius: '20px', fontSize: '0.8rem', color: 'var(--primary-glow)' }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button onClick={() => handleRunProject(project)} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  ▶ Run Demo
                </button>
                {project.link && project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noreferrer" className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                    🔗 Live Project
                  </a>
                )}
                {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="btn-outline" aria-label={`View ${project.title} source code`}><GitBranch size={17} aria-hidden="true" /></a>}
              </div>
            </div>
          ))}
          {!loading && !error && filteredProjects.length === 0 && <div className="empty-state">No projects found.</div>}
        </div>
      </div>

      {/* Demo Modal */}
      {activeProject && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          zIndex: 9999, padding: '1rem'
        }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '800px', background: '#0a0a0eba', border: '1px solid var(--primary)', borderRadius: '16px', overflow: 'hidden' }}>
            <div style={{ background: 'rgba(0,0,0,0.5)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--surface-border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)' }}>
                <span style={{ color: 'var(--secondary)' }}>🖥️</span>
                <span style={{ fontFamily: 'monospace' }}>~/{activeProject.id}/run.sh</span>
              </div>
              <button onClick={closeModal} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ padding: '2rem', height: '400px', overflowY: 'auto', fontFamily: 'monospace', color: '#00ffcc', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <div style={{ color: 'var(--text-muted)' }}>$ ./start_project --env=simulation</div>
              {simulationLogs.map((log, i) => (
                <div key={i} style={{ animation: 'fade-in 0.3s ease' }}>
                  <span style={{ color: 'var(--primary-glow)' }}>[{new Date().toLocaleTimeString()}]</span> {log}
                </div>
              ))}
              {isSimulating && <div className="animate-pulse" style={{ color: 'var(--secondary)' }}>_</div>}
              {!isSimulating && simulationLogs.length > 0 && (
                <div style={{ color: '#00ff00', marginTop: '1rem' }}>Demo simulation completed successfully.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
