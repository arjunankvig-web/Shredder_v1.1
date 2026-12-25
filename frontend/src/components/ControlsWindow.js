import React, { useState } from 'react';
import FloatingWindow from './FloatingWindow';

const ControlsWindow = ({ isOpen, onClose, onCommand }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [isReversing, setIsReversing] = useState(false);
  const [isPowered, setIsPowered] = useState(true);

  const handleCommand = (command) => {
    if (onCommand) onCommand(command);

    switch (command) {
      case 'start':
        setIsRunning(true);
        setIsReversing(false);
        break;
      case 'stop':
      case 'emergency':
        setIsRunning(false);
        setIsReversing(false);
        break;
      case 'reverse':
        setIsReversing(true);
        setIsRunning(false);
        break;
      case 'power':
        setIsPowered(!isPowered);
        setIsRunning(false);
        setIsReversing(false);
        break;
      default:
        break;
    }
  };

  const ControlButton = ({ command, icon, isActive, disabled }) => (
    <button
      onClick={() => !disabled && handleCommand(command)}
      disabled={disabled}
      style={{
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: isActive ? '#4ade80' : '#777',
        color: 'white',
        fontSize: '24px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        margin: '0 10px',
        border: 'none',
        boxShadow: isActive ? '0 0 10px #4ade80' : 'none',
        transition: 'background-color 0.3s ease',
      }}
      aria-pressed={isActive}
    >
      {icon}
    </button>
  );

  return (
    <FloatingWindow isOpen={isOpen} onClose={onClose} title="Controls" size={{ width: 800, height: 600 }}>
      <div style={{ fontWeight: '700', color: '#fff' }}>
        <p>Power Status: <strong>{isPowered ? 'POWERED ON' : 'POWERED OFF'}</strong></p>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
          <ControlButton command="start" icon="▶️" isActive={isRunning} disabled={!isPowered} />
          <ControlButton command="stop" icon="⏹️" isActive={!isRunning && !isReversing} disabled={!isPowered} />
          <ControlButton command="reverse" icon="🔄" isActive={isReversing} disabled={!isPowered} />
          <ControlButton command="power" icon={isPowered ? '🔌' : '🔌❌'} isActive={isPowered} />
        </div>
        <button
          onClick={() => handleCommand('emergency')}
          style={{
            marginTop: '40px',
            width: '100%',
            padding: '15px',
            backgroundColor: '#ef4444',
            color: 'white',
            fontWeight: '700',
            fontSize: '16px',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 0 15px #ef4444',
            transition: 'background-color 0.3s ease',
          }}
        >
          🚨 EMERGENCY STOP
        </button>
      </div>
    </FloatingWindow>
  );
};

export default ControlsWindow;
