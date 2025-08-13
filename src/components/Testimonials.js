import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import bg from '../assets/homebackground/background4.webp';

const simpleReviews = [
  {
    id: 1,
    name: 'Nandini D',
    role: 'Homeowner',
    text: 'Good place for tiles and sanitaryware. Great selection and helpful service!',
    rating: 5
  },
  { id: 2, name: 'Rajesh Kumar', role: 'Interior Designer', text: 'Excellent quality and professional team. Highly recommended!', rating: 5 },
  { id: 3, name: 'Priya Sharma', role: 'Architect', text: 'Outstanding collection and reliable consultation for projects.', rating: 5 }
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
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
          <h2>What Our Customers Say</h2>
          <p>Real words from our happy customers.</p>
        </motion.div>

        <Row className="g-4 justify-content-center">
          {simpleReviews.map((t, idx) => (
            <Col md={6} lg={4} key={t.id}>
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.1 }} viewport={{ once: true }}>
                <Card className="testimonial-card border-0 shadow-lg h-100">
                  <Card.Body className="p-4 text-center">
                    <div className="quote-icon mb-3">
                      <FaQuoteLeft className="text-primary" size={28} />
                    </div>
                    <Card.Text className="mb-3">"{t.text}"</Card.Text>
                    <div className="rating mb-2">
                      {[...Array(t.rating)].map((_, i) => (
                        <FaStar key={i} className="text-warning me-1" />
                      ))}
                    </div>
                    <h6 className="fw-bold mb-0">{t.name}</h6>
                    <small className="text-muted">{t.role}</small>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;