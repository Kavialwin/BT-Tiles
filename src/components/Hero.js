import React, { useState, useEffect,useMemo } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowDown, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import background1 from '../assets/homebackground/background1.webp';
import background2 from '../assets/homebackground/background2.webp';
import background3 from '../assets/homebackground/background3.webp';
import background4 from '../assets/homebackground/background4.webp';
import background5 from '../assets/homebackground/background5.webp';
import background6 from '../assets/homebackground/background6.webp';

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentBackgroundIndex, setCurrentBackgroundIndex] = useState(0);

  const heroTexts = [
    "Premium Tiles & Sanitary Ware",
    "Largest Tiles Shop in Pondicherry",
    "Expert Consultation & Installation",
    "Quality Products Since 2003"
  ];

  // const backgrounds = [background1, background2, background3, background4, background5, background6];

  const backgrounds = useMemo(() => [
    background1,
    background2,
    background3,
    background4,
    background5,
    background6,
  ], []);
  // Debug: Log the background images to console
  useEffect(() => {
    console.log('Background images loaded:', backgrounds);
    console.log('Current background:', backgrounds[currentBackgroundIndex]);
  }, [currentBackgroundIndex, backgrounds]);

  useEffect(() => {
    // Text rotation interval
    const textInterval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % heroTexts.length);
    }, 3000);

    // Background rotation interval (slower for smooth transitions)
    const backgroundInterval = setInterval(() => {
      setCurrentBackgroundIndex((prev) => (prev + 1) % backgrounds.length);
    }, 5000);

    return () => {
      clearInterval(textInterval);
      clearInterval(backgroundInterval);
    };
  }, [heroTexts.length, backgrounds.length]);

  const scrollToNext = () => {
    const nextSection = document.getElementById('features');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };


      // image slide animation 
      return (
        <section
          className="hero-section position-relative overflow-hidden"
          style={{
            // backgroundImage: `linear-gradient(165deg, #ff792e, #d2891e, #a88f2e, #808f3d, #5a8b56, #4a7f6a, #47716f, #48646b), url(${backgrounds[currentBackgroundIndex]})`,

            backgroundImage: `linear-gradient(264deg, rgba(131,58,180,0.01) 0%, rgba(253,29,29,0.08) 50%, rgba(252,176,69,0.08) 100%), url(${backgrounds[currentBackgroundIndex]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transition: 'background-image 0.8s ease-in-out'
          }}
        >
      <Container className="hero-container">
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <h1 className="hero-title mb-4">
                Immerse yourself in the world of{' '}
                <span className="text-gradient">Bharathiya Tiles</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
            >
              <AnimatePresence mode="popLayout">
                <motion.p
                  key={currentTextIndex}
                  className="hero-subtitle mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                >
                  {heroTexts[currentTextIndex]}
                </motion.p>
              </AnimatePresence>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="hero-description mb-5"
            >
              <p className="lead">
                Your house reflects your excellent taste. That's why, at Bharathiya Tiles, 
                we're not simply concerned with what we sell or how we do it. We think that 
                understanding your "why" is our raison d'être.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="hero-buttons d-flex flex-wrap gap-3 mb-4"
            >
              <Button 
                size="lg" 
                className="btn-custom btn-primary-custom me-3"
                href="/products"
              >
                Explore Products
              </Button>
              <Button 
                size="lg" 
                variant="outline-light" 
                className="btn-custom btn-outline-custom"
                href="/contact"
              >
                Get Quote
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1 }}
              className="hero-contact-info d-flex flex-wrap gap-4"
            >
              <div className="contact-item d-flex align-items-center">
                <FaPhone className="me-2 text-warning" />
                <span>7500275005</span>
              </div>
              <div className="contact-item d-flex align-items-center">
                <FaMapMarkerAlt className="me-2 text-warning" />
                <span>Pondicherry</span>
              </div>
            </motion.div>
          </Col>

          <Col lg={6} className="hero-visual">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="hero-image-container"
            >
              <div className="hero-image-wrapper">
                <div className="floating-card card-1">
                  <div className="card-content">
                    <h6>Premium Quality</h6>
                    <p>20+ Years Experience</p>
                  </div>
                </div>
                <div className="floating-card card-2">
                  <div className="card-content">
                    <h6>Expert Service</h6>
                    <p>Free Consultation</p>
                  </div>
                </div>
                <div className="floating-card card-3">
                  <div className="card-content">
                    <h6>Wide Selection</h6>
                    <p>1000+ Products</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </Col>
        </Row>
      </Container>

      {/* Background Slideshow Indicators */}
      <div className="hero-slideshow-indicators">
        {backgrounds.map((_, index) => (
          <motion.div
            key={index}
            className={`slideshow-indicator ${index === currentBackgroundIndex ? 'active' : ''}`}
            onClick={() => setCurrentBackgroundIndex(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              backgroundColor: index === currentBackgroundIndex ? '#fff' : 'rgba(255,255,255,0.5)',
              margin: '0 6px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="scroll-indicator text-center position-absolute bottom-0 start-50 translate-middle-x mb-4"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={scrollToNext}
          style={{ cursor: 'pointer' }}
        >
          <FaArrowDown className="text-white fs-4" />
          <p className="text-white mt-2 mb-0">Scroll to explore</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero; 