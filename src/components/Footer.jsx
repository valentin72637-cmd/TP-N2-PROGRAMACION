import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>&copy; 2025 Mi Proyecto</p>
      <p>Email: contacto@miproyecto.com</p>
      <p>Síguenos en redes sociales</p>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#f2f2f2',
    padding: '1rem',
    marginTop: '2rem',
    textAlign: 'center',
  }
};

export default Footer;
