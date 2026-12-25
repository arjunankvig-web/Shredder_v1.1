import React from 'react';
import FloatingWindow from './FloatingWindow';

const HistoryWindow = ({ isOpen, onClose, history }) => {
  return (
    <FloatingWindow isOpen={isOpen} onClose={onClose} title="History" size={{ width: 800, height: 600 }}>
      <div style={{ fontWeight: '700', color: '#fff', overflowY: 'auto', maxHeight: '90%' }}>
        {history && history.length > 0 ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff' }}>
            <thead>
              <tr>
                <th>Date</th>
                <th>Papers Shredded</th>
              </tr>
            </thead>
            <tbody>
              {history.map((rec, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.2)' }}>
                  <td>{rec.date}</td>
                  <td>{rec.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No history data available.</p>
        )}
      </div>
    </FloatingWindow>
  );
};

export default HistoryWindow;
