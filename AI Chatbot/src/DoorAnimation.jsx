import React from 'react';
import './DoorAnimation.css';

const DoorAnimation = ({ isOpen, isClosed, ariaLabel }) => {
  return (
    <div
      className={`door-container ${isOpen ? 'open' : ''} ${isClosed ? 'closed' : ''}`}
      aria-label={ariaLabel}
      role="img"
    >
      <div className="door-left" />
      <div className="door-right" />
    </div>
  );
};

export default DoorAnimation;
