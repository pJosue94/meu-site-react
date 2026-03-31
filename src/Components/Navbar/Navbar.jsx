import React, { useState } from "react";
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    //Fecha o menu quando clicar em um link
    const closeMenu = () => {
        setIsOpen(false)
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                {/* Logo */}
                <div className="logo">
                    <a href="/">MeuSite</a>
                </div>

                {/* Links de navegação - visíveis no Desktop*/}
                <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                    <li><a href="#home" onClick={closeMenu}>Início</a></li>
                    <li><a href="#sobre" onClick={closeMenu}>Sobre</a></li>
                    <li><a href="#servicos" onClick={closeMenu}>Serviços</a></li>
                    <li><a href="#contato" onClick={closeMenu}>Contatos</a></li>
                </ul>

                {/* Botão Hamburger - Só aparece no mobile */}
                <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    )
}

export default Navbar;