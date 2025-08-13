import React from 'react';
import bg from '../assets/homebackground/background1.webp';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  FaCheckCircle, 
  FaWallet, 
  FaComments, 
  FaAward, 
  FaTruck, 
  FaUsers,
  FaShieldAlt,
  FaClock
} from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaCheckCircle />,
      title: "Proper Quality Check",
      description: "We take pleasure in the quality of our items at our firm. We do several quality tests on all of our items to guarantee that what we give to our clients is of the highest quality.",
      color: "#e74c3c"
    },
    {
      icon: <FaWallet />,
      title: "Hassle Free Services",
      description: "Our company offers convenient solutions that make your life easier. From selection to installation, we handle everything professionally.",
      color: "#f39c12"
    },
    {
      icon: <FaComments />,
      title: "Free Consultation",
      description: "At our store, you will be able to receive free professional guidance on choosing the perfect home appliance and other modular components that suit your needs.",
      color: "#3498db"
    },
    {
      icon: <FaAward />,
      title: "Smart Solution",
      description: "Dynamic offers a smart solution for limited spaces. It is easy to install and maintain with a contemporary design that fits any space.",
      color: "#9b59b6"
    },
    {
      icon: <FaTruck />,
      title: "Fast Delivery",
      description: "We provide attentive and polite delivery services for your goods, including tiles wholesale in Pondicherry with quick turnaround times.",
      color: "#2ecc71"
    },
    {
      icon: <FaUsers />,
      title: "Expert Team",
      description: "Our knowledgeable staff is dedicated to helping you find the perfect products to match your style and needs with 20+ years of experience.",
      color: "#1abc9c"
    },
    {
      icon: <FaShieldAlt />,
      title: "Warranty Assured",
      description: "All our products come with manufacturer warranty and our commitment to quality ensures long-lasting satisfaction for your investment.",
      color: "#e67e22"
    },
    {
      icon: <FaClock />,
      title: "24/7 Support",
      description: "We're here to help you anytime. Our customer support team is available to assist you with any queries or concerns.",
      color: "#34495e"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section
      id="features"
      className="section-padding"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.6)), url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-title text-center mb-5"
        >
          <h2>Why Choose Us</h2>
          <p>
            We are committed to providing exceptional products and services that exceed your expectations. 
            Our dedication to quality and customer satisfaction sets us apart from the competition.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Row className="g-4">
            {features.map((feature, index) => (
              <Col lg={3} md={6} key={index}>
                <motion.div
                  variants={cardVariants}
                  whileHover={{ 
                    y: -10,
                    scale: 1.05,
                    transition: { duration: 0.3 }
                  }}
                >
                  <Card className="feature-card h-100 border-0 shadow-sm">
                    <Card.Body className="text-center p-4">
                      <motion.div
                        className="feature-icon mb-4"
                        style={{ background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)` }}
                        whileHover={{ 
                          rotate: 360,
                          scale: 1.1,
                          transition: { duration: 0.6 }
                        }}
                      >
                        {feature.icon}
                      </motion.div>
                      
                      <Card.Title as="h5" className="mb-3 fw-bold text-dark">
                        {feature.title}
                      </Card.Title>
                      
                      <Card.Text className="text-muted">
                        {feature.description}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Additional Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-5 pt-5"
        >
          <Row className="text-center">
            <Col md={3} sm={6} className="mb-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="stat-item"
              >
                <h2 className="display-4 fw-bold text-primary mb-2">20+</h2>
                <p className="text-muted">Years of Experience</p>
              </motion.div>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="stat-item"
              >
                <h2 className="display-4 fw-bold text-primary mb-2">1000+</h2>
                <p className="text-muted">Happy Customers</p>
              </motion.div>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="stat-item"
              >
                <h2 className="display-4 fw-bold text-primary mb-2">500+</h2>
                <p className="text-muted">Products Available</p>
              </motion.div>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
                className="stat-item"
              >
                <h2 className="display-4 fw-bold text-primary mb-2">24/7</h2>
                <p className="text-muted">Customer Support</p>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default Features; 