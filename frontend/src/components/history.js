import React, { useState } from "react";
import "./History.css";

function History({ isOpen, onClose, history }) {
  const [position, setPosition] = useState({ x: 100, y: 100 });
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  if (!isOpen) return null;

  const startDrag = (e) => {
    setDragging(true);
    setOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const onDrag = (e) => {
    if (dragging) {
      setPosition({
        x: e.clientX - offset.x,
        y: e.clientY - offset.y,
      });
    }
  };

  const stopDrag = () => {
    setDragging(false);
  };

  return (
    <div className="history-overlay" onMouseMove={onDrag} onMouseUp={stopDrag}>
      <div
        className="history-window glass"
        style={{ left: position.x, top: position.y }}
      >
        {/* Header bar for dragging */}
        <div
          className="history-header"
          onMouseDown={startDrag}
          onMouseUp={stopDrag}
        >
          <h3>📜 Shredder History</h3>
          <button className="close-btn" onClick={onClose}>
            ✖
          </button>
        </div>

        {history.length === 0 ? (
          <p className="empty">No history yet</p>
        ) : (
          <ul className="history-list">
            {history.map((item, index) => (
              <li key={index}>
                <span>{new Date(item.date).toLocaleDateString()}</span>
                <strong>{item.total} papers</strong>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default History;
