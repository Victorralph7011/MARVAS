import React from 'react';

const Navbar = () => {
  return (
    <div style={{
      position: 'absolute',
      top: '20px',
      right: '20px',
      zIndex: 10,
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: "'Inter', sans-serif"
    }}>
      <span style={{ fontWeight: '700', fontSize: '1.2rem', color: '#fff' }}>
        MARVAS <span style={{ fontWeight: '300', opacity: 0.7 }}>PRO</span>
      </span>
      <span style={{
        backgroundColor: '#27272a',
        border: '1px solid #3f3f46',
        color: '#ff4b4b',
        fontSize: '0.7rem',
        padding: '2px 6px',
        borderRadius: '4px',
        fontWeight: 'bold'
      }}>
        2.5
      </span>
    </div>
  );
};

export default Navbar;