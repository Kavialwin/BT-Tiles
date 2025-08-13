import React from 'react';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const SocialBar = () => {
  return (
    <div className="social-bar" aria-label="Social links">
      <a
        href="https://facebook.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="social-link"
      >
        <FaFacebookF />
      </a>
      <a
        href="https://instagram.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="social-link"
      >
        <FaInstagram />
      </a>
      <a
        href="https://wa.me/7500275005"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="social-link whatsapp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
};

export default SocialBar;


