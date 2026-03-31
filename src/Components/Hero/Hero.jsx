// src/components/Hero/Hero.jsx
import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <h1>Bem-vindo ao MeuSite</h1>
                <p>Contruímos soluções digitais incríveis com React e amor</p>
                <div className="hero-buttons">
                    <a href="#servicos" className='btn-primary'>Ver Serviços</a>
                    <a href="#contato" className='btn-secondary'>Falar Conosco</a>
                </div>
            </div>
        </section>
    )
}
export default Hero;