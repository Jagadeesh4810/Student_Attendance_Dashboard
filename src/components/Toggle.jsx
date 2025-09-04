import React from 'react';

const Toggle = ({ checked, onChange, labelOn = 'Present', labelOff = 'Absent' }) => {
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
      <input type="checkbox" checked={checked} onChange={onChange} style={{ display: 'none' }} />
      <span
        style={{
          padding: '0.3rem 0.8rem',
          backgroundColor: checked ? '#28a745' : '#dc3545',
          color: 'white',
          borderRadius: '12px',
          userSelect: 'none',
          minWidth: '60px',
          textAlign: 'center',
          fontWeight: 'bold',
        }}
      >
        {checked ? labelOn : labelOff}
      </span>
    </label>
  );
};

export default Toggle;