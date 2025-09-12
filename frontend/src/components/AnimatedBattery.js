import React from 'react';

const AnimatedBattery = ({ level }) => {
  const fillStyle = {
    width: `${Math.max(0, Math.min(level, 100))}%`,
    backgroundColor: level > 30 ? '#4ade80' : '#ef4444',
    height: '100%',
    borderRadius: '4px 0 0 4px',
    transition: 'width 1s ease-in-out',
    animation: level < 10 ? 'batteryFlash 1.5s infinite alternate' : 'none'
  };

  return (
    <>
      <style>
        {`
          @keyframes batteryFlash {
            from { background-color: #ef4444; }
            to { background-color: #ffffff; }
          }
        `}
      </style>
      <div style={{
        width: '70px',
        height: '28px',
        border: '3px solid #bbb',
        borderRadius: '6px',
        position: 'relative',
        display: 'flex',
        backgroundColor: '#222'
      }}>
        <div style={fillStyle} />
        {/* Battery tip */}
        <div style={{
          width: '8px',
          height: '14px',
          backgroundColor: '#bbb',
          position: 'absolute',
          top: '7px',
          right: '-11px',
          borderRadius: '2px'
        }} />
      </div>
      <div style={{
        color: level > 30 ? '#4ade80' : '#ef4444',
        fontWeight: '700',
        marginTop: '4px',
        textAlign: 'center',
        fontSize: '14px',
        userSelect: 'none',
      }}>
        {level}%
      </div>
    </>
  );
};

export default AnimatedBattery;
