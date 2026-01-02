import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter, FaTiktok, FaBars, FaTimes, FaUser, FaGlobe, FaChevronDown } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  // ... dentro de const Header = () => {
const [currentLang, setCurrentLang] = useState('ESPAÑOL');

const handleLangSelect = (lang) => {
  setCurrentLang(lang);
  setIsLangOpen(false); // Cierra el menú al elegir
};

  return (
    <>
      {/* 1. TOPBAR */}
      <div className="topbar">
        <div className="topbar__socials">
          <a href="#" className="topbar__social-link" aria-label="Facebook"><FaFacebookF /></a>
          <a href="#" className="topbar__social-link" aria-label="Instagram"><FaInstagram /></a>
          <a href="#" className="topbar__social-link" aria-label="Twitter"><FaTwitter /></a>
          <a href="#" className="topbar__social-link" aria-label="TikTok"><FaTiktok /></a>
        </div>

        <div className="topbar__lang" onClick={() => setIsLangOpen(!isLangOpen)}>
          <div className="lang-trigger">
            <FaGlobe />
            <span>ESPAÑOL</span>
            <FaChevronDown size={10} style={{ marginLeft: '5px' }}
            />
          </div>
          {isLangOpen && (
            <div className="lang-dropdown">
              <div className="lang-item">Español</div>
              <div className="lang-item">English</div>
            </div>
          )}
        </div>
      </div>

      {/* 2. HEADER PRINCIPAL */}
      <header className="header">
        
        {/* Burger */}
        <button className="btn-burger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
           {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Logo */}
        <div className="header__logo">
          <Link to="/" className="logo-link">
            MI<span className="logo-highlight">DIRECTORIO</span>
          </Link>
        </div>

        {/* Icono Usuario (Móvil) */}
        <Link to="/login" className="mobile-user-icon">
          <FaUser />
        </Link>

        {/* 3. MENÚ */}
        <nav className={`navbar ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>INICIO</Link>
          <Link to="/explorar" className="nav-link" onClick={() => setIsMenuOpen(false)}>EXPLORAR</Link>
          <Link to="/blog" className="nav-link" onClick={() => setIsMenuOpen(false)}>BLOG</Link>
          <Link to="/registro/negocio" className="nav-link" onClick={() => setIsMenuOpen(false)}>HAZTE SOCIO</Link>
          
          {/* EXTRAS MÓVIL (Dentro del nav, tal como lo tenías) */}
          <div className="mobile-extras">
             <span style={{ fontWeight: 'bold', fontSize: '18px', color: 'var(--color-primary)', marginBottom: '10px', display: 'block' }}>
               MIDIERCTORIO
             </span>
             <p>Negocios locales a un click.</p>
          
             <div className="mobile-social-icons">
                <a href="#" className="mobile-social-link"><FaFacebookF /></a>
                <a href="#" className="mobile-social-link"><FaInstagram /></a>
                <a href="#" className="mobile-social-link"><FaTwitter /></a>
                <a href="#" className="mobile-social-link"><FaTiktok /></a>
             </div>
             
             {/* Selector idioma móvil reutilizando lógica o visual */}
            <div 
    className="lang-trigger mobile-trigger" 
    onClick={() => setIsLangOpen(!isLangOpen)}
  >
    <FaGlobe />
    <span>{currentLang}</span>
    <FaChevronDown 
      size={10} 
      className={`chevron ${isLangOpen ? 'rotate' : ''}`}
    />
  </div>

  {/* MENÚ DESPLEGABLE */}
  {isLangOpen && (
    <div className="mobile-lang-dropdown">
      <div 
        className="mobile-lang-item" 
        onClick={() => handleLangSelect('ESPAÑOL')}
      >
        Español
      </div>
      <div 
        className="mobile-lang-item" 
        onClick={() => handleLangSelect('ENGLISH')}
      >
        English
      </div>
    </div>
  )}

</div>

          
        </nav>

        {/* 4. BOTONES ESCRITORIO */}
        <div className="header__actions">
          <Link to="/login" className="btn-primary">
            INICIAR SESIÓN
          </Link>
        </div>

      </header>
    </>
  );
};

export default Header;