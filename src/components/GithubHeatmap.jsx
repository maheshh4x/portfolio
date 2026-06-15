import React, { useState, useEffect } from 'react';

const GithubHeatmap = () => {
  const [grid, setGrid] = useState([]);

  useEffect(() => {
    // Generate mock contribution data (52 weeks x 7 days)
    const newGrid = [];
    for (let c = 0; c < 52; c++) {
      const col = [];
      for (let r = 0; r < 7; r++) {
        // Randomize intensity based on a weight, heavier in recent weeks
        const intensity = Math.random() > 0.4 ? Math.floor(Math.random() * 4) + 1 : 0;
        col.push(intensity);
      }
      newGrid.push(col);
    }
    setGrid(newGrid);
  }, []);

  const getColor = (intensity) => {
    switch(intensity) {
      case 1: return 'rgba(0, 229, 255, 0.3)';
      case 2: return 'rgba(0, 229, 255, 0.6)';
      case 3: return 'rgba(0, 229, 255, 0.8)';
      case 4: return 'rgba(0, 229, 255, 1)';
      default: return 'var(--surface-color)';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', marginTop: '3rem', width: '100%', overflowX: 'auto' }}>
      <h3 style={{ marginBottom: '1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{fontSize: '24px'}}>📈</span> 521 Contributions in the last year
      </h3>
      <div style={{ display: 'flex', gap: '4px' }}>
        {grid.map((col, cIdx) => (
          <div key={cIdx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {col.map((intensity, rIdx) => (
              <div 
                key={rIdx} 
                style={{ 
                  width: '12px', 
                  height: '12px', 
                  backgroundColor: getColor(intensity), 
                  borderRadius: '2px',
                  boxShadow: intensity > 0 ? `0 0 ${intensity * 2}px ${getColor(intensity)}` : 'none',
                  transition: 'transform 0.2s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => { e.target.style.transform = 'scale(1.5)'; e.target.style.zIndex = 10; }}
                onMouseOut={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.zIndex = 1; }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GithubHeatmap;
