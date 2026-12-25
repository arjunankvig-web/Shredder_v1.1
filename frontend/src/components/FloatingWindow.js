import React, { useState, useRef, useEffect } from 'react';

const FloatingWindow = ({
  isOpen,
  onClose,
  title,
  children,
  initialPosition = { x: 100, y: 100 },
  size = { width: 800, height: 600 }
}) => {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const windowRef = useRef(null);

  const handleMouseDown = (e) => {
    if (e.target.classList.contains('window-title')) {
      setIsDragging(true);
      const rect = windowRef.current.getBoundingClientRect();
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
      e.preventDefault();
    }
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e) => {
      // Keep the window inside the viewport
      const { width, height } = windowRef.current.getBoundingClientRect();
      const maxX = window.innerWidth - width;
      const maxY = window.innerHeight - height;
      setPosition({
        x: Math.max(0, Math.min(e.clientX - dragOffset.x, maxX)),
        y: Math.max(0, Math.min(e.clientY - dragOffset.y, maxY)),
      });
    };
    const handleMouseUp = () => setIsDragging(false);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  if (!isOpen) return null;

  return (
    <div
      ref={windowRef}
      className="floating-window"
      style={{
        position: 'fixed',
        // Shrink and move the window when the screen is smaller than it
        top: `max(0px, min(${position.y}px, 100vh - ${size.height}px))`,
        left: `max(0px, min(${position.x}px, 100vw - ${size.width}px))`,
        width: `min(${size.width}px, 100vw)`,
        height: `min(${size.height}px, 100vh)`,
        boxSizing: 'border-box',
        backgroundColor: 'rgba(20, 20, 40, 0.95)',
        backdropFilter: 'blur(12px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '1rem',
        boxShadow: '0 20px 60px 0 rgba(0,0,0,0.5)',
        overflow: 'auto',
        zIndex: 1000,
        fontWeight: '700',
        userSelect: 'none',
        display: 'flex',
        flexDirection: 'column',
        color: '#fff',
        cursor: isDragging ? 'grabbing' : 'default',
      }}
      onMouseDown={handleMouseDown}
    >
      <div
        className="window-title"
        style={{
          backgroundColor: 'rgba(38, 38, 60, 0.9)',
          padding: '0.75rem 1rem',
          cursor: 'grab',
          userSelect: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontWeight: '700',
          color: '#fff',
          flexShrink: 0,
          borderTopLeftRadius: '1rem',
          borderTopRightRadius: '1rem',
        }}
      >
        <span>{title}</span>
        <button
          onClick={onClose}
          style={{
            width: '1.5rem',
            height: '1.5rem',
            borderRadius: '9999px',
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.2s ease',
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#dc2626')}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#ef4444')}
          aria-label="Close window"
        >
          &times;
        </button>
      </div>
      <div
        className="content-area"
        style={{
          flex: 1,
          padding: '1.5rem',
          overflowY: 'auto',
          fontWeight: '700',
          color: '#fff',
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default FloatingWindow;
