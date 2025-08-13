import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaAward, FaUsers, FaHandshake, FaLightbulb } from 'react-icons/fa';
import about1 from '../assets/homebackground/background2.webp';
import aboutBg from '../assets/homebackground/background3.webp';
import aboutBg2 from '../assets/homebackground/background6.webp';

const About = () => {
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
      icon: '🏆'
    },
    {
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority. We go above and beyond to meet your needs.',
      icon: '❤️'
    },
    {
      title: 'Innovation',
      description: 'We stay ahead with the latest trends and technologies in the industry.',
      icon: '🚀'
    },
    {
      title: 'Integrity',
      description: 'Honest pricing, transparent dealings, and trustworthy relationships.',
      icon: '🤝'
    }
  ];

  return (
    <section
      className="py-5"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.6)), url(${aboutBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-5"
        >
          <h2 className="display-4 fw-bold text-primary mb-3">About Bharathiya Tiles</h2>
          <p className="lead text-muted">
            Leading the way in premium tiles and building materials for over 25 years
          </p>
        </motion.div>

        {/* Company Story */}
        <Row className="mb-5">
          <Col lg={6} className="mb-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="h2 mb-4">Our Story</h3>
              <p className="lead mb-4">
                Founded in 1998, Bharathiya Tiles has grown from a small family business to one of the most trusted names in the building materials industry.
              </p>
              <p className="text-muted mb-4">
                We started with a simple mission: to provide high-quality tiles and building materials at fair prices. Today, we're proud to serve thousands of customers across the region, helping them create beautiful spaces they love.
              </p>
              <p className="text-muted">
                Our commitment to quality, customer service, and innovation has made us the preferred choice for homeowners, architects, and contractors alike.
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
                    <p className="text-muted mb-0">{stat.label}</p>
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
        >
          <h3 className="h2 text-center mb-5">Our Values</h3>
          <Row className="g-4">
            {values.map((value, index) => (
              <Col lg={3} md={6} key={index}>
                <Card className="text-center h-100 border-0 shadow-sm">
                  <Card.Body className="py-4">
                    <div className="display-6 mb-3">{value.icon}</div>
                    <h5 className="mb-3">{value.title}</h5>
                    <p className="text-muted mb-0">{value.description}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* THE COMPANY */}
          <Row className="mb-5 mt-5">
            <Col lg={6} className="mb-4">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="h2 mb-4">THE COMPANY</h3>
                {/* <h5 className="text-primary mb-3">Get To Know Us</h5> */}
                <p className="lead mb-4">
                  Bharathiya Tiles was founded in 2003 out of a desire to provide design excellence and service. 
                  With 20 years of experience as a licenced decorator with competitive pricing, our 10,000 sq ft showroom offers 
                  a wide selection of top-quality tile brands from around the world, with options to suit every style and budget.
                </p>
                <p className="text-muted mb-4">
                  The Bharathiya Tiles team is passionate about delivering outcomes for its customers. 
                  We are the best shop in Pondicherry to purchase tiles for your home. 
                  "Our goal is to provide customers with the most recent global products and trends, 
                  as well as the best advice from qualified designers and decorators." 
                  We handle things a little differently in that we don't just sell you tiles; 
                  we work with your project and your budget to get the aesthetic you want.
                </p>
                <p className="text-muted">
                  Our range of products caters to the contract, wellness, residential, medical, and leisure industries, 
                  responding with aplomb to all kinds of requirements from building to living and commercial to luxury.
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
                <h3 className="h2 mb-4">OUR STRENGTH</h3>
                <p className="lead mb-4">
                  In our stores, we have all the contemporary sanitary equipment, 
                  beautiful tiles, and bathroom fixtures you could possibly want.
                </p>
                <p className="text-muted mb-4">
                  We sell adhesives, grout and levelling compound, sealers, protectors, 
                  tile backing boards, and primers for underfloor heating systems, among other things.
                </p>
                <p className="text-muted">
                  We are really delighted with the excellent level of service we give. 
                  We make every attempt to give our clients a pleasant purchasing experience. 
                  Our standards and attention to detail are unrivaled, making us the go-to tile source.
                </p>
              </motion.div>
            </Col>
          </Row>
        </motion.div>
      </Container>
    </section>
  );
};

export default About; 