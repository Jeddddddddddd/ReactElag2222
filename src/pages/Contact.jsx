<<<<<<< HEAD
import React from "react";
import contactImg from "../assets/house.jpg";

function Contact() {
  const facebookUrl = "https://www.facebook.com/GreenHomeGardenResort";
  const instagramUrl = "https://www.instagram.com/greenhomegardenresort";

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        {/* Left Side Image */}
        <div className="contact-image-container">
          <img
            src={contactImg}
            alt="Green Home Garden Resort"
            className="contact-image"
          />
        </div>

        {/* Right Side Info */}
        <div className="contact-info">
          <h2 className="contact-title">
            Let's <span className="contact-highlight">Connect.</span>
          </h2>

          <div className="contact-grid">

            {/* Facebook */}
            <div>
              <span className="contact-label">Facebook</span>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Green Home Garden ↗
              </a>
            </div>

            {/* Instagram */}
            <div>
              <span className="contact-label">Instagram</span>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                @greenhomegarden ↗
              </a>
            </div>

            {/* Phone */}
            <div>
              <span className="contact-label">Phone</span>
              <a href="tel:+639123456789" className="contact-link">
                +63 912 345 6789
              </a>
            </div>

            {/* Email */}
            <div>
              <span className="contact-label">Email</span>
              <a
                href="mailto:greenhomegardenresort@gmail.com"
                className="contact-link"
              >
                greenhomegarden...
              </a>
            </div>

            {/* Location */}
            <div className="contact-location">
              <span className="contact-label">Location</span>
              <a
                href="https://www.google.com/maps/search/Green+Home+Garden+Resort+Davao"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                Brgy. Sto. Niño, near Mintal, Davao City (Fronting Vista Mall) ↗
              </a>
            </div>

          </div>
        </div>

      </div>
=======
import React from 'react';

function Contact() {
  return (
    <section id="contact" style={{ padding: '50px', textAlign: 'center' }}>
      <h2>Contact Me</h2>
      <p>Email: <a href="mailto:junsoy.lovejun@tisoy.edu.ph">junsoy.lovejun@tisoy.edu.ph</a></p>
      <p>Phone: 0908-818-4444</p>
      <p>LinkedIn: <a href="#">Visit Jerome Agdao</a></p>
      <p>LinkedIn: <a href="#">Ang link naa sa Jerome Agdao</a></p>
>>>>>>> bba96a2b1a5e88b445bb1877175185bf4e72a032
    </section>
  );
}

export default Contact;