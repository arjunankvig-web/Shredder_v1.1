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

  const handleMouseMove = (e) => {
    if (isDragging) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      // Limit window to viewport bounds
      const maxX = window.innerWidth - size.width;
      const maxY = window.innerHeight - size.height;
      setPosition({
        x: Math.max(0, Math.min(newX, maxX)),
        y: Math.max(0, Math.min(newY, maxY)),
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  if (!isOpen) return null;

  return (
    <div
      ref={windowRef}
      className="floating-window"
      style={{
        position: 'fixed',
        top: position.y,
        left: position.x,
        width: size.width,
        height: size.height,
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
