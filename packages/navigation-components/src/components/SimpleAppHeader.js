import React from 'react';

const SimpleAppHeader = ({ title, onDrawerToggle, drawerOpen }) => {
  return React.createElement('div', {
    style: {
      height: '64px',
      backgroundColor: '#1976d2',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      padding: '0 16px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }
  }, [
    React.createElement('button', {
      key: 'menu-btn',
      onClick: onDrawerToggle,
      style: {
        background: 'none',
        border: 'none',
        color: 'white',
        fontSize: '18px',
        marginRight: '16px',
        cursor: 'pointer'
      }
    }, 'Menu'),
    React.createElement('h1', {
      key: 'title',
      style: { margin: 0, fontSize: '20px' }
    }, title || 'API Platform')
  ]);
};

export default SimpleAppHeader;