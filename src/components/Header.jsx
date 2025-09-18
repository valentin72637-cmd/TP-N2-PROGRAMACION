import React from 'react';

const Header = () => {
  return (
    <header style={styles.header}>
      <h1>Trabajo Practico</h1>
      <nav style={styles.nav}>
        <a href="#inicio">Inicio</a>
        <a href="#servicios">Servicios</a>
        <a href="#contacto">Contacto</a>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: '#333',
    color: 'white',
    padding: '1rem',
  },
  nav: {
    display: 'flex',
    gap: '1rem' 
  }
};

export default Header;
