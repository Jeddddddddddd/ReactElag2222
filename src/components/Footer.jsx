<<<<<<< HEAD
import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Side: Brand Name */}
        <div className="footer-brand">
          GREEN HOME GARDEN<span className="footer-dot">•</span>RESORT
        </div>

        {/* Right Side: Simple Details */}
        <div className="footer-right">
          <span>© {currentYear}</span>
          <span>Davao City, PH</span>
          <span className="footer-highlight">Official Page</span>
        </div>

      </div>
=======
import React from 'react';

function Footer() {
  return (
    <footer style={{ padding: '20px', textAlign: 'center', backgroundColor: '#282c34', color: 'white' }}>
      <p>&copy; Junsoy Patisoy.</p>
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
    </footer>
  );
}

export default Footer;