import React from 'react';

const Main = () => {
  return (
    <main style={styles.main}>
      <section>
        <h2>Sobre Nosotros</h2>
        <p>Somos una empresa dedicada al desarrollo web.</p>
      </section>
      <section>
        <h2>Proyectos</h2>
        <ul>
          <li>Proyecto 1</li>
          <li>Proyecto 2</li>
          <li>Proyecto 3</li>
        </ul>
      </section>
      <section>
        <h2>Blog</h2>
        <article>
          <h3>Título del blog</h3>
          <p>Contenido del artículo...</p>
        </article>
      </section>
    </main>
  );
};

const styles = {
  main: {
    padding: '2rem',
  }
};

export default Main;
