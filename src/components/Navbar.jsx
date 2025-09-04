import React from 'react';

const Navbar = ({ username, onLogout }) => {
  return (
    <nav
      style={{
        padding: '0.5rem 1rem',
        backgroundColor: '#007bff',
        color: 'white',
        fontWeight: 'bold',
        fontSize: '1.2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <div>AttendanceHub</div>
      <div>
        {username && (
          <>
            <span style={{ marginRight: '1rem' }}>Hello, {username}</span>
            <button
              onClick={onLogout}
              style={{
                backgroundColor: '#dc3545',
                border: 'none',
                color: 'white',
                padding: '0.3rem 0.8rem',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;