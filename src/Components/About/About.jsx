// src/components/About/About.jsx
import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="sobre" className="about">
      <div className="section-container">
        <h2>Sobre Nós</h2>
        <p>
          Somos uma equipe apaixonada por tecnologia que transforma ideias em 
          aplicações web modernas, rápidas e responsivas.
        </p>
        
        <div className="about-grid">
          <div className="about-card">
            <h3>🚀 Missão</h3>
            <p>Criar experiências digitais excepcionais.</p>
          </div>
          <div className="about-card">
            <h3>💡 Visão</h3>
            <p>Ser referência em desenvolvimento React no mercado lusófono.</p>
          </div>
          <div className="about-card">
            <h3>❤️ Valores</h3>
            <p>Qualidade, transparência e foco no cliente.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;