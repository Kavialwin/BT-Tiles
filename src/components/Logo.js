import React from 'react';

// Renders the real brand image from public/logo.png while keeping the same API
const Logo = ({ size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-25',
    medium: 'w-50',
    large: 'w-75',
    xl: 'w-100',
  };

  return (
    <div className={`logo-container ${sizeClasses[size]} ${className}`}>
      <img
        src="/logo.png"
        alt="Bharathiya Tiles logo"
        style={{ height: '100%', width: 'auto', objectFit: 'contain' }}
      />
    </div>
  );
};

export default Logo;