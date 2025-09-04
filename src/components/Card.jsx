import React from 'react';

const Card = ({ children, style = {} }) => (
  <div
    style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      padding: '1rem',
      marginBottom: '1rem',
      ...style,
    }}
  >
    {children}
  </div>
);

export default Card;