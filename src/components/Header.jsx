<<<<<<< HEAD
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

=======
import React from 'react';

function Header() {
    return (
        <header style={{padding: '20px', textAlign: 'center', backgroundColor: '#282c34', color: 'white'}}>
            <h1>Junsoy Love Jun</h1>
            <p>Soyans sa Jerome Agdao</p>
            <nav>
                <a href="#about" style={{margin: '0 10px', color: 'white'}}>About</a>
                <a href="#projects" style={{margin: '0 10px', color: 'white',}}>Project</a>
                <a href='#contact' style={{margin: '0 10px', color: 'white'}}>Contact</a>
            </nav>
        </header>
    )
}


>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
export default Header;