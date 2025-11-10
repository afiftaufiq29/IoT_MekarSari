// src/components/BlurBackdrop.js
import React from 'react';
import './css/BlurBackdrop.css';

const BlurBackdrop = ({ children, onClose, className = '' }) => {
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  return (
    <div 
      className={`blur-backdrop ${className}`}
      onClick={handleBackdropClick}
    >
      {children}
    </div>
  );
};

export default BlurBackdrop;