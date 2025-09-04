import React from 'react';

const Sidebar = ({ active, onSelect }) => {
  const items = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'manage', label: 'Manage Students' },
    { key: 'reports', label: 'View Reports' },
  ];

  return (
    <aside
      style={{
        backgroundColor: '#f8f9fa',
        paddingTop: '1rem',
        boxSizing: 'border-box',
        height: 'calc(100vh - 48px)',
        width: 200,
        overflowY: 'auto',
      }}
    >
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item) => (
          <li
            key={item.key}
            onClick={() => onSelect(item.key)}
            className={active === item.key ? 'active' : ''}
            style={{
              padding: '0.8rem 1rem',
              cursor: 'pointer',
              userSelect: 'none',
              backgroundColor: active === item.key ? '#007bff' : 'transparent',
              color: active === item.key ? 'white' : 'black',
              fontWeight: active === item.key ? 'bold' : 'normal',
            }}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;