import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        nome: '',
        email: '',
        mensagem: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! (simulação)')
        //Aqio você pode integrar com EmailJS, Formspree, etc.
        setFormData({ nome: '', email: '', mensagem: '' });
    };

    return (
        <section id="contato" className="contact">
            <div className="section-container">
                <h2>Entre em Contato</h2>

                <form onSubmit={handleSubmit} className="contact-form">
                    <input
                        type="text"
                        name='nome'
                        placeholder='Seu nome'
                        value={formData.nome}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder='Sua email'
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <textarea
                        name="mensagem"
                        placeholder='Sua mensagem...'
                        rows="6"
                        value={formData.mensagem}
                        onChange={handleChange}
                        required
                    ></textarea>

                    <button type="submit" className="btn-primary">
                        Enviar Mensagem
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Contact;