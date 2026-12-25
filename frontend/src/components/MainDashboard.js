import React, { useState } from 'react';
import ShredCountWindow from './ShredCountWindow';
import HistoryWindow from './HistoryWindow';
import BinStatusWindow from './BinStatusWindow';
import ControlsWindow from './ControlsWindow';


const MainDashboard = ({ liveCount, runtime, history, batteryLevel, onCommand, isDemo }) => {
  const [openWindow, setOpenWindow] = useState(null);

  const features = [
    { id: 'controls', icon: '🎛️', title: 'Controls', description: 'Shredder Control', color: 'from-red-400 to-pink-500', bgColor: 'bg-red-500/20', borderColor: 'border-red-400/30' },
    { id: 'binStatus', icon: '🗑️', title: 'Bin Status', description: 'Waste Level', color: 'from-yellow-400 to-orange-500', bgColor: 'bg-yellow-500/20', borderColor: 'border-yellow-400/30' },
    { id: 'shredCount', icon: '📊', title: 'Shred Count', description: 'Live Count', color: 'from-blue-400 to-purple-500', bgColor: 'bg-blue-500/20', borderColor: 'border-blue-400/30' },
    { id: 'history', icon: '📜', title: 'History', description: 'Daily Log', color: 'from-purple-400 to-pink-500', bgColor: 'bg-purple-500/20', borderColor: 'border-purple-400/30' }
  ];

  const openWindowHandler = (id) => {
    setOpenWindow(id === openWindow ? null : id);
  };

  const animatedBackgroundStyle = {
    animation: 'animatedGradient 15s ease infinite',
    background: 'linear-gradient(-45deg, #a18cd1, #fbc2eb, #fad0c4, #a1c4fd, #c2e9fb)',
    backgroundSize: '400% 400%',
    minHeight: '100vh',
    width: '100%',
    color: '#fff',
    fontFamily: 'Arial, sans-serif',
  };

  return (
    <div style={animatedBackgroundStyle}>
      <style>
        {`
          @keyframes animatedGradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <header
        className="dashboard-header"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px 40px',
          background: 'transparent',
          position: 'relative',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <div className="header-title" style={{
          textAlign: 'center',
          fontWeight: '700',
          width: '100%',
          userSelect: 'none',
        }}>
          <img
            src="logo.png"
            alt="Amrita Logo"
            style={{
              width: '170px',
              height: '170px',
              borderRadius: '50%',
              objectFit: 'cover',
              display: 'block',
              margin: '0 auto 18px auto'
            }}
          />
          <div style={{
            fontSize: '2.5rem',
            marginBottom: '0.2rem',
            lineHeight: 1,
            letterSpacing: '-1px'
          }}>
            Paper Shredder
          </div>
          <div style={{
            fontWeight: '400',
            fontSize: '1.2rem',
            color: 'rgba(255,255,255,0.85)'
          }}>
            Smart Control Dashboard
          </div>
        </div>
        <div className="battery-indicator" style={{
          position: 'absolute',
          right: 40,
          top: 28,
        }}>
          <div style={{
            width: '60px',
            height: '28px',
            border: '2px solid white',
            borderRadius: '6px',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            userSelect: 'none',
          }}>
            <div
              style={{
                width: `${batteryLevel}%`,
                height: '100%',
                backgroundColor: batteryLevel > 30 ? 'limegreen' : 'red',
                transition: 'width 0.5s ease',
              }}
            />
            <span style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              color: 'white',
              fontWeight: '700',
              textAlign: 'center',
              lineHeight: '28px',
              pointerEvents: 'auto',
              userSelect: 'none',
            }}>
              {batteryLevel}%
            </span>
          </div>
        </div>
      </header>

      {isDemo && (
        <p style={{ margin: '0 20px', textAlign: 'center', color: '#222', fontWeight: '600' }}>
          Demo: no shredder is connected, so the live values stay at 0.
        </p>
      )}

      {/* Feature tiles container */}
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        backdropFilter: 'blur(15px)',
        borderRadius: '16px',
        margin: '20px 40px',
        padding: '30px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '20px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
      }}>
        {features.map(feature => (
          <div
            key={feature.id}
            onClick={() => openWindowHandler(feature.id)}
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.25)',
              borderRadius: '12px',
              padding: '20px',
              textAlign: 'center',
              cursor: 'pointer',
              color: '#111',
              userSelect: 'none',
              boxShadow: '0 5px 12px rgba(0, 0, 0, 0.15)',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.4)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)'; }}
          >
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{feature.icon}</div>
            <h2 style={{ margin: 0, fontWeight: '700', color: '#222' }}>{feature.title}</h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#555' }}>{feature.description}</p>
          </div>
        ))}
      </div>

      {/* Windows */}
      <ControlsWindow isOpen={openWindow === 'controls'} onClose={() => setOpenWindow(null)} onCommand={onCommand} />
      <BinStatusWindow isOpen={openWindow === 'binStatus'} onClose={() => setOpenWindow(null)} />
      <ShredCountWindow isOpen={openWindow === 'shredCount'} onClose={() => setOpenWindow(null)} liveCount={liveCount} runtime={runtime} />
      <HistoryWindow isOpen={openWindow === 'history'} onClose={() => setOpenWindow(null)} history={history} />

      {/* Summary */}
      <div className="summary-row" style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '40px',
        padding: '20px',
        color: 'white',
        fontWeight: '600'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.8rem', color: '#4ade80' }}>{liveCount}</div>
          <div>Paper Shredded in Lifetime</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.8rem', color: '#60a5fa' }}>{runtime}</div>
          <div>Runtime (min)</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.8rem', color: '#c084fc' }}>{history.length}</div>
          <div>Days Recorded</div>
        </div>
      </div>
    </div>
  );
};

export default MainDashboard;
