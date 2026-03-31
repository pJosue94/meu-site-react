// src/components/Services/Services.jsx
import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <section id="servicos" className="services">
      <div className="section-container">
        <h2>Nossos Serviços</h2>
        
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">💻</div>
            <h3>Desenvolvimento Web</h3>
            <p>Sites e aplicações modernas com React, Vite e CSS puro.</p>
          </div>
          
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Design Responsivo</h3>
            <p>Interfaces que funcionam perfeitamente em todos os dispositivos.</p>
          </div>
          
          <div className="service-card">
            <div className="service-icon">⚡</div>
            <h3>Otimização de Performance</h3>
            <p>Carregamento rápido e excelente experiência do usuário.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;