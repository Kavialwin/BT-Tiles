import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaPhone, FaWhatsapp } from 'react-icons/fa';
import Logo from './Logo';

const NavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <Navbar 
      expand="lg" 
      fixed="top"
      className={`py-3 ${isScrolled ? 'scrolled' : ''}`}
      style={{
        background: isScrolled ? 'rgba(0, 0, 0, 0.98)' : 'rgba(0, 0, 0, 0.95)',
        backdropFilter: 'blur(20px)',
        transition: 'all 0.3s ease'
      }}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="d-flex align-items-center"
          >
            <Logo size="small" className="me-2" />
            <span className="brand-text">Bharathiya Tiles</span>
          </motion.div>
        </Navbar.Brand>

        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="border-0"
        >
          <motion.div
            animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </motion.div>
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Nav.Link
                  as={Link}
                  to={item.path}
                  className={`nav-link-custom mx-2 ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <motion.div
                      layoutId="activeTab"
                      className="active-indicator"
                      style={{
                        position: 'absolute',
                        bottom: '-5px',
                        left: '0',
                        right: '0',
                        height: '2px',
                        background: 'linear-gradient(135deg, #e74c3c, #f39c12, #f1c40f)',
                        borderRadius: '1px'
                      }}
                    />
                  )}
                </Nav.Link>
              </motion.div>
            ))}
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="ms-3"
            >
              <Button 
                variant="outline-primary" 
                className="btn-custom me-2"
                href="tel:7500275005"
              >
                <FaPhone className="me-2" />
                Call Now
              </Button>
              <Button 
                variant="success" 
                className="btn-custom"
                href="https://wa.me/7500275005"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="me-2" />
                WhatsApp
              </Button>
            </motion.div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar; 