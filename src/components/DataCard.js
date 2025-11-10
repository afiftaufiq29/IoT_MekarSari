import React from 'react';
import './css/DataCard.css';

const DataCard = ({ title, value, unit, status, color, icon }) => {
  return (
    <div className="data-card" style={{ borderLeftColor: color }}>
      <div className="card-icon">{icon}</div>
      <h4 className="card-title">{title}</h4>
      <div className="card-value-container">
        <p className="card-value">
          {value}
          <span className="card-unit">{unit}</span>
        </p>
      </div>
      <span className="card-status" style={{ backgroundColor: color }}>
        {status}
      </span>
    </div>
  );
};

export default DataCard;