import React, { useState, useEffect } from 'react';
import FloatingWindow from './FloatingWindow';

const BinStatusWindow = ({ isOpen, onClose }) => {
  const [binLevel, setBinLevel] = useState(30); // example starting %
  const [lastEmptied, setLastEmptied] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setBinLevel(prev => {
        let newLevel = prev + Math.random() * 2;
        if (newLevel > 100) newLevel = 0;
        return newLevel;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const emptyBin = () => {
    setBinLevel(0);
    setLastEmptied(new Date());
  };

  return (
    <FloatingWindow isOpen={isOpen} onClose={onClose} title="Bin Status" size={{ width: 800, height: 600 }}>
      <div style={{ fontWeight: '700', color: '#fff', padding: '10px' }}>
        <p>Bin Level: {binLevel.toFixed(0)}%</p>
        <progress value={binLevel} max="100" style={{ width: '100%', height: '20px', borderRadius: '10px' }} />
        <button
          onClick={emptyBin}
          disabled={binLevel < 5}
          style={{
            marginTop: '30px',
            width: '100%',
            padding: '15px',
            backgroundColor: binLevel < 5 ? '#777' : '#facc15',
            color: binLevel < 5 ? '#ccc' : '#333',
            fontWeight: '700',
            fontSize: '16px',
            border: 'none',
            borderRadius: '8px',
            cursor: binLevel < 5 ? 'not-allowed' : 'pointer',
            boxShadow: binLevel >= 5 ? '0 0 12px #facc15' : 'none',
            transition: 'background-color 0.3s ease',
          }}
        >
          Empty Bin
        </button>
        <p style={{ marginTop: '20px' }}>
          Last Emptied: {lastEmptied.toLocaleDateString()} {lastEmptied.toLocaleTimeString()}
        </p>
      </div>
    </FloatingWindow>
  );
};

export default BinStatusWindow;
