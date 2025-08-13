import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaAward, FaUsers, FaHandshake, FaLightbulb, FaShieldAlt, FaRocket, FaHeart } from 'react-icons/fa';
import about1 from '../assets/homebackground/background2.webp';
import about4 from '../assets/homebackground/background3.webp';

const AboutPage = () => {
  const stats = [
    { icon: FaAward, number: '25+', label: 'Years Experience' },
    { icon: FaUsers, number: '10,000+', label: 'Happy Customers' },
    { icon: FaHandshake, number: '500+', label: 'Projects Completed' },
    { icon: FaLightbulb, number: '24/7', label: 'Customer Support' }
  ];

  const values = [
    {
      title: 'Quality First',
      description: 'We never compromise on quality. Every product meets international standards.',
      icon: FaShieldAlt,
      color: 'text-primary'
    },
    {
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority. We go above and beyond to meet your needs.',
      icon: FaHeart,
      color: 'text-danger'
    },
    {
      title: 'Innovation',
      description: 'We stay ahead with the latest trends and technologies in the industry.',
      icon: FaRocket,
      color: 'text-success'
    },
    {
      title: 'Integrity',
      description: 'Honest pricing, transparent dealings, and trustworthy relationships.',
      icon: FaHandshake,
      color: 'text-warning'
    }
  ];

  const milestones = [
    { year: '1998', title: 'Company Founded', description: 'Started as a small family business with a vision for quality' },
    { year: '2005', title: 'First Showroom', description: 'Opened our first dedicated showroom in the city' },
    { year: '2010', title: 'Expansion', description: 'Added new product categories and expanded services' },
    { year: '2015', title: 'Digital Presence', description: 'Launched online catalog and digital services' },
    { year: '2020', title: '25th Anniversary', description: 'Celebrated 25 years of excellence and trust' },
    { year: '2023', title: 'Future Ready', description: 'Embracing new technologies and modern solutions' }
  ];

  return (
    <div className="py-5 page-content">
      {/* Hero Section */}
      <section
        className="text-white py-5"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.85), rgba(231,76,60,0.55)), url(${about4})`,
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
            className="text-center"
          >
            <h1 className="display-3 fw-bold mb-3">About Bharathiya Tiles</h1>
            <p className="lead mb-0">
              Building dreams with quality tiles, sanitary ware, and fittings since 1998
            </p>
          </motion.div>
        </Container>
      </section>

      <Container className="py-5">
        {/* Company Story */}
        <Row className="mb-5">
          <Col lg={6} className="mb-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 className="h1 mb-4">Our Story</h2>
              <p className="lead mb-4">
                Founded in 1998, Bharathiya Tiles has grown from a small family business to one of the most trusted names in the building materials industry.
              </p>
              <p className="mb-4">
                We started with a simple mission: to provide high-quality tiles and building materials at fair prices. Today, we're proud to serve thousands of customers across the region, helping them create beautiful spaces they love.
              </p>
              <p className="mb-4">
                Our commitment to quality, customer service, and innovation has made us the preferred choice for homeowners, architects, and contractors alike.
              </p>
              <p className="mb-0">
                From humble beginnings to becoming a market leader, our journey has been driven by passion, dedication, and an unwavering commitment to excellence.
              </p>
            </motion.div>
          </Col>
          <Col lg={6} className="mb-4">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <img src={about1} alt="Our Showroom" className="img-fluid rounded shadow" />
            </motion.div>
          </Col>
        </Row>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <Row className="g-4">
            {stats.map((stat, index) => (
              <Col md={3} sm={6} key={index}>
                <Card className="text-center h-100 border-0 shadow-sm">
                  <Card.Body className="py-4">
                    <stat.icon className="display-4 text-primary mb-3" />
                    <h3 className="h2 fw-bold text-primary mb-2">{stat.number}</h3>
                    <p className="mb-0">{stat.label}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <h2 className="h1 text-center mb-5">Our Values</h2>
          <Row className="g-4">
            {values.map((value, index) => (
              <Col lg={3} md={6} key={index}>
                <Card className="text-center h-100 border-0 shadow-sm">
                  <Card.Body className="py-4">
                    <value.icon className={`display-4 mb-3 ${value.color}`} />
                    <h5 className="mb-3">{value.title}</h5>
                    <p className="mb-0">{value.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          viewport={{ once: true }}
          className="mb-5"
        >
          <h2 className="h1 text-center mb-5">Our Journey</h2>
          <Row className="g-4">
            {milestones.map((milestone, index) => (
              <Col lg={4} md={6} key={index}>
                <Card className="text-center h-100 border-0 shadow-sm">
                  <Card.Body className="py-4">
                    <div className="display-6 text-primary mb-3">{milestone.year}</div>
                    <h5 className="mb-3">{milestone.title}</h5>
                    <p className="mb-0">{milestone.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </motion.div>

        {/* Team Section removed as requested */}
      </Container>
    </div>
  );
};

export default AboutPage; 