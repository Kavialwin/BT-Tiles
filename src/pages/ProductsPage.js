import React from 'react';
import { Container } from 'react-bootstrap';
import tilesBg from '../assets/homebackground/background3.webp';
import Products from '../components/Products';

const ProductsPage = () => {
  return (
    <div className="py-5">
      <section
        className="text-white py-5"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.8), rgba(231,76,60,0.5)), url(${tilesBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <Container>
          <div className="text-center">
            <h1 className="display-3 fw-bold mb-3">Our Products</h1>
            <p className="lead mb-0">Explore our full image catalog below.</p>
          </div>
        </Container>
      </section>

      <Products />
    </div>
  );
};

export default ProductsPage; 