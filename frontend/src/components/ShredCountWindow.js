import React from 'react';
import FloatingWindow from './FloatingWindow';

const ShredCountWindow = ({ isOpen, onClose, liveCount, runtime }) => {
  return (
    <FloatingWindow isOpen={isOpen} onClose={onClose} title="Live Shred Count" size={{ width: 800, height: 600 }}>
      <div style={{ fontWeight: '700', color: '#fff' }}>
        <p style={{ fontSize: '24px', margin: '20px 0' }}>Current Papers Shredded: {liveCount}</p>
        <p style={{ fontSize: '20px', margin: '20px 0' }}>Runtime (min): {runtime}</p>
      </div>
    </FloatingWindow>
  );
};

export default ShredCountWindow;
