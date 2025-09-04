import React from 'react';

const Button = ({ children, onClick, type = 'button', disabled = false, style = {} }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    style={{
      padding: '0.6rem 1.2rem',
      backgroundColor: disabled ? '#ccc' : '#007bff',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      ...style,
    }}
  >
    {children}
  </button>
);

export default Button;