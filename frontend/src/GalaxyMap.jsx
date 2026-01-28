import React from 'react';
import './index.css';

const GalaxyMap = () => {
    const points = [
        { id: 1, x: 20, y: 30, name: 'Andromeda', type: 'Galaxy' },
        { id: 2, x: 70, y: 50, name: 'Kepler-186f', type: 'Planet' },
        { id: 3, x: 40, y: 80, name: 'Betelgeuse', type: 'Star' },
        { id: 4, x: 10, y: 10, name: 'Milky Way', type: 'Galaxy' },
        { id: 5, x: 80, y: 20, name: 'Omega Centauri', type: 'Nebula' },
    ];

    return (
        <div className="galaxy-map-container">
            <div className="map-grid">
                {points.map((point) => (
                    <div
                        key={point.id}
                        className="map-point"
                        style={{
                            left: `${point.x}%`,
                            top: `${point.y}%`,
                        }}
                    >
                        <div className="point-dot"></div>
                        <div className="point-label">
                            <span className="point-name">{point.name}</span>
                            <span className="point-type">{point.type}</span>
                        </div>
                    </div>
                ))}
            </div>
            <style>{`
        .galaxy-map-container {
          width: 100%;
          height: 600px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--glass-border);
          border-radius: 2rem;
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(5px);
        }
        .map-grid {
          width: 100%;
          height: 100%;
          position: relative;
          background-image: 
            linear-gradient(rgba(138, 43, 226, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(138, 43, 226, 0.1) 1px, transparent 1px);
          background-size: 50px 50px;
        }
        .map-point {
          position: absolute;
          transform: translate(-50%, -50%);
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .map-point:hover {
          transform: translate(-50%, -50%) scale(1.2);
          z-index: 10;
        }
        .point-dot {
          width: 12px;
          height: 12px;
          background: var(--accent-color);
          border-radius: 50%;
          box-shadow: 0 0 15px var(--accent-color);
        }
        .point-label {
          position: absolute;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(0, 0, 0, 0.8);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          border: 1px solid var(--glass-border);
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .map-point:hover .point-label {
          opacity: 1;
        }
        .point-name {
          font-weight: bold;
          color: white;
          font-size: 0.9rem;
        }
        .point-type {
          font-size: 0.7rem;
          color: var(--accent-color);
          text-transform: uppercase;
          letter-spacing: 1px;
        }
      `}</style>
        </div>
    );
};

export default GalaxyMap;
