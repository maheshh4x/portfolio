import React, { useEffect, useState } from 'react';

const Cursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailingPos, setTrailingPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'a' || e.target.tagName.toLowerCase() === 'button' || e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    // Render loop for smooth trailing effect
    let animationFrameId;
    const renderLoop = () => {
      setTrailingPos((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15, // Smooth interpolation
          y: prev.y + dy * 0.15
        };
      });
      animationFrameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [position]);

  return (
    <>
      <div style={{
        position: 'fixed',
        top: position.y,
        left: position.x,
        width: '8px',
        height: '8px',
        backgroundColor: 'var(--primary-glow)',
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9999,
        transition: 'transform 0.1s ease',
        transformOrigin: 'center'
      }} />
      <div style={{
        position: 'fixed',
        top: trailingPos.y,
        left: trailingPos.x,
        width: isHovering ? '40px' : '30px',
        height: isHovering ? '40px' : '30px',
        border: `2px solid ${isHovering ? 'var(--secondary)' : 'var(--primary)'}`,
        borderRadius: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9998,
        transition: 'width 0.2s, height 0.2s, border-color 0.2s',
        boxShadow: `0 0 10px ${isHovering ? 'var(--secondary)' : 'var(--primary)'}`,
        backgroundColor: isHovering ? 'rgba(0, 229, 255, 0.1)' : 'transparent'
      }} />
      <style>{`
        body * { cursor: none; }
        body a, body button, body input, body textarea { cursor: none !important; }
      `}</style>
    </>
  );
};

export default Cursor;
