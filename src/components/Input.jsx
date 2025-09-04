import React from 'react';

const Input = ({ label, type = 'text', value, onChange, name, ...rest }) => (
  <div style={{ marginBottom: '1rem' }}>
    {label && (
      <label htmlFor={name} style={{ display: 'block', marginBottom: '0.3rem' }}>
        {label}
      </label>
    )}
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      {...rest}
      style={{ padding: '0.5rem', width: '100%', boxSizing: 'border-box' }}
    />
  </div>
);

export default Input;