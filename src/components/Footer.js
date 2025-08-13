import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaWhatsapp, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-5">
      <Container>
        <Row className="g-4">
          {/* Company Info */}
          <Col lg={4} md={6}>
            <h5 className="mb-3 text-primary">Bharathiya Tiles</h5>
            <p className="text-muted mb-3">
              Your trusted partner for premium tiles, sanitary ware, and building materials. 
              Quality and customer satisfaction guaranteed for over 25 years.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="text-light fs-5">
                <FaFacebook />
              </a>
              <a href="#" className="text-light fs-5">
                <FaInstagram />
              </a>
              <a href="#" className="text-light fs-5">
                <FaWhatsapp />
              </a>
              <a href="#" className="text-light fs-5">
                <FaTwitter />
              </a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <h6 className="mb-3 text-primary">Quick Links</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/" className="text-muted text-decoration-none">Home</a>
              </li>
              <li className="mb-2">
                <a href="/about" className="text-muted text-decoration-none">About Us</a>
              </li>
              <li className="mb-2">
                <a href="/products" className="text-muted text-decoration-none">Products</a>
              </li>
              <li className="mb-2">
                <a href="/contact" className="text-muted text-decoration-none">Contact</a>
              </li>
            </ul>
          </Col>

          {/* Products */}
          <Col lg={2} md={6}>
            <h6 className="mb-3 text-primary">Products</h6>
            <ul className="list-unstyled">
              <li className="mb-2">
                <a href="/products" className="text-muted text-decoration-none">Floor Tiles</a>
              </li>
              <li className="mb-2">
                <a href="/products" className="text-muted text-decoration-none">Wall Tiles</a>
              </li>
              <li className="mb-2">
                <a href="/products" className="text-muted text-decoration-none">Sanitary Ware</a>
              </li>
              <li className="mb-2">
                <a href="/products" className="text-muted text-decoration-none">Kitchen Sinks</a>
              </li>
            </ul>
          </Col>

          {/* Contact Info */}
          <Col lg={4} md={6}>
            <h6 className="mb-3 text-primary">Contact Info</h6>
            <div className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <FaMapMarkerAlt className="text-primary me-2" />
                <span className="text-muted" style={{ whiteSpace: 'pre-line' }}>
{`146/5 , ECR ROAD , kottupalayam ,
Opp. To Raja Rajeshwari Kalyana Mandapam,
Puducherry - 605008`}
                </span>
              </div>
              <div className="d-flex align-items-center mb-2">
                <FaPhone className="text-primary me-2" />
                <a href="tel:7500275005" className="text-muted text-decoration-none">+91 75002 75005</a>
              </div>
              <div className="d-flex align-items-center mb-2">
                <FaEnvelope className="text-primary me-2" />
                <a href="mailto:info@bharathiyatiles.com" className="text-muted text-decoration-none">info@bharathiyatiles.com</a>
              </div>
            </div>
            <div className="mb-3">
              <h6 className="text-primary mb-2">Business Hours</h6>
              <p className="text-muted mb-1">Monday - Saturday: 9:00 AM - 8:00 PM</p>
              <p className="text-muted mb-0">Sunday: 10:00 AM - 6:00 PM</p>
            </div>
          </Col>
        </Row>

        <hr className="my-4" />

        {/* Bottom Footer */}
        <Row className="align-items-center">
          <Col md={6}>
            <p className="text-muted mb-0">
              © {currentYear} Bharathiya Tiles. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <p className="text-muted mb-0">
              Designed with ❤️ for quality and excellence
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer; 