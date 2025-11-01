import React from "react";
import "../styles/HeaderSection.css";

function HeaderSection() {
  return (
    <header className="header-section">
      <div className="header-top">
        <div className="logo-box">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
            alt="logo"
            className="logo-img"
          />
          <span className="logo-text">LOGO</span>
        </div>
        <nav className="main-nav">
          <span>SHOP</span>
          <span>SKILLS</span>
          <span>STORIES</span>
          <span>ABOUT</span>
          <span>CONTACT US</span>
        </nav>
        <div className="header-actions">
          <span className="icon">🔍</span>
          <span className="icon">🤍</span>
          <span className="icon">🛒</span>
          <span className="icon">👤</span>
          <span className="icon lang">ENG ▾</span>
        </div>
      </div>
      <div className="header-divider" />
      <div className="header-content">
        <h1 className="main-title">DISCOVER OUR PRODUCTS</h1>
        <p className="main-subtitle">
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque.<br />
          Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
      </div>
    </header>
  );
}

export default HeaderSection;