import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock, 
  FaWhatsapp, 
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaCheckCircle
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: "Phone",
      value: "7500275005",
      link: "tel:7500275005",
      color: "#e74c3c"
    },
    {
      icon: <FaWhatsapp />,
      title: "WhatsApp",
      value: "7500275005",
      link: "https://wa.me/7500275005",
      color: "#25d366"
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "support@bttiles.com",
      link: "mailto:support@bttiles.com",
      color: "#3498db"
    },
    {
      icon: <FaMapMarkerAlt />,
      title: "Address",
      value: "146/5, ECR ROAD, kottupalayam, Opp. To Raja Rajeshwari Kalyana Mandapam, Puducherry - 605008",
      link: "https://maps.google.com/?q=146/5+ECR+ROAD+kottupalayam+Puducherry",
      color: "#f39c12"
    },
    {
      icon: <FaClock />,
      title: "Business Hours",
      value: "Monday - Saturday: 9:00 AM - 8:00 PM\nSunday: 10:00 AM - 6:00 PM",
      link: null,
      color: "#9b59b6"
    }
  ];

  const socialLinks = [
    {
      icon: <FaFacebook />,
      name: "Facebook",
      link: "https://facebook.com/bharathiyatiles",
      color: "#1877f2"
    },
    {
      icon: <FaInstagram />,
      name: "Instagram",
      link: "https://instagram.com/bharathiyatiles",
      color: "#e4405f"
    },
    {
      icon: <FaLinkedin />,
      name: "LinkedIn",
      link: "https://linkedin.com/company/bharathiyatiles",
      color: "#0077b5"
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="contact" className="section-padding">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-title text-center mb-5"
        >
          <h2>Get In Touch</h2>
          <p>
            Ready to transform your space? Contact us today for expert consultation, 
            product information, or to schedule a visit to our showroom.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Row className="g-5">
            {/* Contact Form */}
            <Col lg={6}>
              <motion.div variants={itemVariants}>
                <Card className="border-0 shadow-lg h-100">
                  <Card.Body className="p-5">
                    <h4 className="mb-4">Send us a Message</h4>
                    
                    {submitStatus === 'success' && (
                      <Alert variant="success" className="d-flex align-items-center">
                        <FaCheckCircle className="me-2" />
                        Thank you! Your message has been sent successfully. We'll get back to you soon.
                      </Alert>
                    )}

                    <Form onSubmit={handleSubmit}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Full Name *</Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              required
                              placeholder="Enter your full name"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email Address *</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              required
                              placeholder="Enter your email"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              placeholder="Enter your phone number"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Subject *</Form.Label>
                            <Form.Control
                              type="text"
                              name="subject"
                              value={formData.subject}
                              onChange={handleInputChange}
                              required
                              placeholder="What's this about?"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-4">
                        <Form.Label>Message *</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={5}
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          placeholder="Tell us about your project or inquiry..."
                        />
                      </Form.Group>

                      <div className="d-grid">
                        <Button
                          type="submit"
                          className="btn-custom"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" />
                              Sending Message...
                            </>
                          ) : (
                            'Send Message'
                          )}
                        </Button>
                      </div>
                    </Form>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>

            {/* Contact Information */}
            <Col lg={6}>
              <motion.div variants={itemVariants}>
                <Card className="border-0 shadow-lg h-100">
                  <Card.Body className="p-5">
                    <h4 className="mb-4">Contact Information</h4>
                    
                    <div className="contact-info-list">
                      {contactInfo.map((info, index) => (
                        <motion.div
                          key={index}
                          whileHover={{ x: 10 }}
                          transition={{ duration: 0.3 }}
                          className="contact-item d-flex align-items-start mb-4"
                        >
                          <div 
                            className="contact-icon me-3 mt-1"
                            style={{ 
                              color: info.color,
                              fontSize: '1.2rem',
                              minWidth: '24px'
                            }}
                          >
                            {info.icon}
                          </div>
                          <div className="contact-details">
                            <h6 className="mb-1 fw-bold">{info.title}</h6>
                            {info.link ? (
                              <a 
                                href={info.link} 
                                target={info.link.startsWith('http') ? '_blank' : '_self'}
                                rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                                className="text-decoration-none"
                              >
                                <p className="mb-0 text-muted" style={{ whiteSpace: 'pre-line' }}>
                                  {info.value}
                                </p>
                              </a>
                            ) : (
                              <p className="mb-0 text-muted" style={{ whiteSpace: 'pre-line' }}>
                                {info.value}
                              </p>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Social Links */}
                    <div className="mt-4">
                      <h6 className="mb-3">Follow Us</h6>
                      <div className="d-flex gap-3">
                        {socialLinks.map((social, index) => (
                          <motion.a
                            key={index}
                            href={social.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1, y: -3 }}
                            whileTap={{ scale: 0.9 }}
                            className="social-link"
                            style={{ color: social.color }}
                          >
                            {social.icon}
                          </motion.a>
                        ))}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-5 pt-5"
        >
          <Card className="border-0 shadow-lg">
            <Card.Body className="p-0">
              <div className="map-container" style={{ height: '400px' }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.246275382496!2d79.80902497490085!3d11.947312988281812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a53616c3f11dbb5%3A0x914f92e1d275ddb4!2sBharathiya%20Tiles!5e1!3m2!1sen!2sin!4v1755053236691!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Bharathiya Tiles Location"
                />
              </div>
            </Card.Body>
          </Card>
        </motion.div>

        {/* Quick Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-5 pt-5"
        >
          <h3 className="mb-4">Need Immediate Assistance?</h3>
          <p className="lead mb-4">
            Our customer support team is available to help you with any questions or concerns.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Button size="lg" className="btn-custom" href="tel:7500275005">
              <FaPhone className="me-2" />
              Call Now
            </Button>
            <Button size="lg" variant="success" className="btn-custom" href="https://wa.me/7500275005">
              <FaWhatsapp className="me-2" />
              WhatsApp
            </Button>
            <Button size="lg" variant="outline-primary" className="btn-custom" href="mailto:support@bttiles.com">
              <FaEnvelope className="me-2" />
              Email Us
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Contact; 