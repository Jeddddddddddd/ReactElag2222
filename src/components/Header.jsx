import React, { useState, useEffect } from "react";
import logo from "../assets/GreenHomeLogo.jpg";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // change after 50px scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      <div className="header-left">
        <img src={logo} alt="Resort Logo" className="header-logo" />
        <h1 className="header-title">Green Home Garden Resort</h1>
      </div>

      <nav className="header-nav">
        <a href="#about">About</a>
        <a href="#projects">Packages</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;