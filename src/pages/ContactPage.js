import React from 'react';
import { Container } from 'react-bootstrap';
import Contact from '../components/Contact';
import bg from '../assets/homebackground/background2.webp';

const ContactPage = () => {
  return (
    <div className="py-5">
      <section
        className="text-white py-5"
        // style={{
        //   backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(231,76,60,0.5)), url(${bg})`,
        //   backgroundSize: 'cover',
        //   backgroundPosition: 'center',
        //   backgroundAttachment: 'fixed'
        // }}

      style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(231,76,60,0.5)), url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}

      >
        <Container>
          <div className="text-center">
            <h1 className="display-3 fw-bold mb-3">Contact Us</h1>
            <p className="lead mb-0">Reach us directly via phone or WhatsApp below.</p>
          </div>
        </Container>
      </section>

      <Contact />
    </div>
  );
};

export default ContactPage; 