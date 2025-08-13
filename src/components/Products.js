// src/components/Products.js
import React, { useMemo, useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye, FaHeart, FaWhatsapp, FaPhone } from 'react-icons/fa';
// Section background
import productsBg from '../assets/homebackground/background5.webp';

// (your image imports unchanged) ...
import tiles1 from '../assets/products/tiles/tiles1.jpg';
import tiles2 from '../assets/products/tiles/tiles2.webp';
import tiles3 from '../assets/products/tiles/tiles3.jpg';
import tiles4 from '../assets/products/tiles/tiles4.webp';
import tiles5 from '../assets/products/tiles/tiles5.webp';
import tiles6 from '../assets/products/tiles/tiles6.webp';
import tiles7 from '../assets/products/tiles/tiles7.jpg';
import tiles8 from '../assets/products/tiles/tiles8.webp';

import basins1 from '../assets/products/Basins/Basins1.webp';
import basins2 from '../assets/products/Basins/Basins2.jpg';
import basins3 from '../assets/products/Basins/Basins3.jpg';
import basins4 from '../assets/products/Basins/Basins4.jpg';
import basins5 from '../assets/products/Basins/Basins5.jpg';
import basins6 from '../assets/products/Basins/Basins6.jpg';

import faucets1 from '../assets/products/Faucets/Faucets1.jpg';
import faucets2 from '../assets/products/Faucets/Faucets2.webp';
import faucets3 from '../assets/products/Faucets/Faucets3.webp';
import faucets4 from '../assets/products/Faucets/Faucets4.webp';
import faucets5 from '../assets/products/Faucets/Faucets5.webp';
import faucets6 from '../assets/products/Faucets/Faucets6.webp';

import doors1 from '../assets/products/doors/doors1.webp';
import doors2 from '../assets/products/doors/doors2.jpg';
import doors3 from '../assets/products/doors/doors3.jpg';
import doors4 from '../assets/products/doors/doors4.jpg';
import doors5 from '../assets/products/doors/doors5.webp';
import doors6 from '../assets/products/doors/doors6.webp';
import doors7 from '../assets/products/doors/doors7.webp';

import bathroom1 from '../assets/products/bathrom/bathroom1.webp';
import bathroom2 from '../assets/products/bathrom/bathroom2.webp';
import bathroom3 from '../assets/products/bathrom/bathroom3.webp';
import bathroom4 from '../assets/products/bathrom/bathroom4.webp';
import bathroom5 from '../assets/products/bathrom/bathroom5.webp';
import bathroom6 from '../assets/products/bathrom/bathroom6.webp';
import bathroom7 from '../assets/products/bathrom/bathroom7.webp';
import bathroom8 from '../assets/products/bathrom/Bathroom8.webp';

import shower1 from '../assets/products/Shower/Shower1.jpg';
import shower2 from '../assets/products/Shower/Shower2.jpg';
import shower3 from '../assets/products/Shower/Shower3.jpg';
import shower4 from '../assets/products/Shower/Shower4.jpg';

import toilets1 from '../assets/products/Toilets/Toilets1.webp';
import toilets2 from '../assets/products/Toilets/Toilets2.jpg';
import toilets3 from '../assets/products/Toilets/Toilets3.jpg';
import toilets7 from '../assets/products/Toilets/Toilets7.jpg';
import toilets8 from '../assets/products/Toilets/Toilets8.jpg';
import toilets9 from '../assets/products/Toilets/Toilets9.jpg';

import urinals1 from '../assets/products/Urinals/Urinals1.jpg';
import urinals2 from '../assets/products/Urinals/Urinals2.jpg';
import urinals3 from '../assets/products/Urinals/Urinals3.jpg';
import urinals4 from '../assets/products/Urinals/Urinals4.jpg';
import urinals5 from '../assets/products/Urinals/Urinals5.webp';

import waterTank1 from '../assets/products/water tank/WATER TANK1.jpg';
import waterTank2 from '../assets/products/water tank/WATER TANK2.jpg';
import waterTank3 from '../assets/products/water tank/WATER TANK3.jpg';
import waterTank5 from '../assets/products/water tank/WATER TANK5.webp';

import chimney1 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB1.webp';
import chimney2 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB2.webp';
import chimney3 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB3.webp';
import chimney4 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB4.webp';
import chimney5 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB5.webp';
import chimney6 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB6.webp';
import chimney7 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB7.webp';
import chimney8 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB8.webp';
import chimney9 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB9.webp';
import chimney10 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB10.webp';
import chimney11 from '../assets/products/CHIMNEY HOB/CHIMNEYHOB11.webp';

import manhole1 from '../assets/products/manhole cover/MANHOLE COVERS1.webp';
import manhole2 from '../assets/products/manhole cover/MANHOLE COVERS2.webp';
import manhole3 from '../assets/products/manhole cover/MANHOLE COVERS3.webp';
import manhole4 from '../assets/products/manhole cover/MANHOLE COVERS4.webp';

const Products = ({ maxItems, showViewAllLink = false, randomize = false }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [imageLoadedMap, setImageLoadedMap] = useState({});
  const [modalImageLoaded, setModalImageLoaded] = useState(false);

  // ====== NOTE: removed the reset-on-category-change effect ======
  // useEffect(() => {
  //   // Reset image load states on category change so skeletons behave correctly
  //   setImageLoadedMap({});
  // }, [selectedCategory]);

  const categories = [
    { id: 'all', name: 'All Products', icon: '🏠' },
    { id: 'tiles', name: 'Tiles', icon: '🧱' },
    { id: 'basins', name: 'Basins', icon: '🚿' },
    { id: 'faucets', name: 'Faucets', icon: '🔧' },
    { id: 'doors', name: 'Doors', icon: '🚪' },
    { id: 'bathroom', name: 'Bathroom', icon: '🛁' },
    { id: 'shower', name: 'Showers', icon: '🚿' },
    { id: 'toilets', name: 'Toilets', icon: '🚽' },
    { id: 'urinals', name: 'Urinals', icon: '🚹' },
    { id: 'waterTank', name: 'Water Tanks', icon: '🛢️' },
    { id: 'chimney', name: 'Chimney & Hob', icon: '🔥' },
    { id: 'manhole', name: 'Manhole Covers', icon: '🛡️' }
  ];

  const products = useMemo(() => {
    let idCounter = 1;
    const addGroup = (category, files) =>
      files.map((f) => ({
        id: idCounter++,
        category,
        image: f.src
      }));

    const tilesGroup = addGroup('tiles', [
      { src: tiles1 }, { src: tiles2 }, { src: tiles3 }, { src: tiles4 },
      { src: tiles5 }, { src: tiles6 }, { src: tiles7 }, { src: tiles8 }
    ]);

    const basinsGroup = addGroup('basins', [
      { src: basins1 }, { src: basins2 }, { src: basins3 },
      { src: basins4 }, { src: basins5 }, { src: basins6 }
    ]);

    const faucetsGroup = addGroup('faucets', [
      { src: faucets1 }, { src: faucets2 }, { src: faucets3 },
      { src: faucets4 }, { src: faucets5 }, { src: faucets6 }
    ]);

    const doorsGroup = addGroup('doors', [
      { src: doors1 }, { src: doors2 }, { src: doors3 }, { src: doors4 },
      { src: doors5 }, { src: doors6 }, { src: doors7 }
    ]);

    const bathroomGroup = addGroup('bathroom', [
      { src: bathroom1 }, { src: bathroom2 }, { src: bathroom3 }, { src: bathroom4 },
      { src: bathroom5 }, { src: bathroom6 }, { src: bathroom7 }, { src: bathroom8 }
    ]);

    const showerGroup = addGroup('shower', [
      { src: shower1 }, { src: shower2 }, { src: shower3 }, { src: shower4 }
    ]);

    const toiletsGroup = addGroup('toilets', [
      { src: toilets1 }, { src: toilets2 }, { src: toilets3 },
      { src: toilets7 }, { src: toilets8 }, { src: toilets9 }
    ]);

    const urinalsGroup = addGroup('urinals', [
      { src: urinals1 }, { src: urinals2 }, { src: urinals3 }, { src: urinals4 }, { src: urinals5 }
    ]);

    const waterTankGroup = addGroup('waterTank', [
      { src: waterTank1 }, { src: waterTank2 }, { src: waterTank3 }, { src: waterTank5 }
    ]);

    const chimneyGroup = addGroup('chimney', [
      { src: chimney1 }, { src: chimney2 }, { src: chimney3 }, { src: chimney4 },
      { src: chimney5 }, { src: chimney6 }, { src: chimney7 }, { src: chimney8 },
      { src: chimney9 }, { src: chimney10 }, { src: chimney11 }
    ]);

    const manholeGroup = addGroup('manhole', [
      { src: manhole1 }, { src: manhole2 }, { src: manhole3 }, { src: manhole4 }
    ]);

    return [
      ...tilesGroup,
      ...basinsGroup,
      ...faucetsGroup,
      ...doorsGroup,
      ...bathroomGroup,
      ...showerGroup,
      ...toiletsGroup,
      ...urinalsGroup,
      ...waterTankGroup,
      ...chimneyGroup,
      ...manholeGroup
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const displayedProducts = useMemo(() => {
    if (!maxItems) return filteredProducts;
    if (randomize) {
      const shuffled = [...filteredProducts];
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled.slice(0, maxItems);
    }
    return filteredProducts.slice(0, maxItems);
  }, [filteredProducts, maxItems, randomize]);

  const toggleFavorite = (productId) => {
    setFavorites(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setModalImageLoaded(false);
    setShowModal(true);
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
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  };

  const handleImageLoad = (id) => {
    setImageLoadedMap((prev) => ({ ...prev, [id]: true }));
  };

  const productImgSizes = '(max-width: 576px) 100vw, (max-width: 992px) 50vw, 33vw';

  return (
    <section
      id="products"
      className="section-padding"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.6)), url(${productsBg})`,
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
          <h2>Our Premium Products</h2>
          <p>Click any category to view products</p>
          {showViewAllLink && (
            <div className="text-center mt-3">
              <Button className="btn-custom" href="/products">View All Products</Button>
            </div>
          )}
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="category-filter mb-5"
        >
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`btn ${selectedCategory === category.id ? 'btn-primary' : 'btn-outline-primary'} rounded-pill px-4 py-2`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="me-2">{category.icon}</span>
                {category.name}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-5"
          >
            <h4 className="text-muted">No products found in this category</h4>
            <p className="text-muted">Please select a different category or contact us for more information.</p>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible" // <-- changed from whileInView + viewport to animate
          >
            <Row className="g-4">
              <AnimatePresence mode="popLayout">
                {displayedProducts.map((product, idx) => (
                <Col lg={4} md={6} key={product.id}>
                  <motion.div
                    variants={itemVariants}
                    layout
                    whileHover={{ y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="product-card h-100 border-0 shadow-sm">
                      <div className="product-image-container position-relative" style={{ minHeight: 220 }}>
                        {/* Skeleton overlay */}
                        {!imageLoadedMap[product.id] && (
                          <div className="position-absolute top-0 start-0 w-100 h-100 placeholder-glow" style={{ borderRadius: '0.5rem', backgroundColor: 'rgba(255,255,255,0.08)', pointerEvents: 'none' }}>
                            <span className="placeholder d-block w-100 h-100" style={{ borderRadius: '0.5rem' }} />
                          </div>
                        )}
                        <Card.Img 
                          variant="top" 
                          src={product.image} 
                          alt={`${product.category} product`}
                          className="product-image"
                          loading="lazy"
                          decoding="async"
                          sizes={productImgSizes}
                          fetchpriority={idx < 6 ? 'high' : 'low'}
                          onLoad={() => handleImageLoad(product.id)}
                          onError={() => handleImageLoad(product.id)}
                          style={{ opacity: imageLoadedMap[product.id] ? 1 : 0, transition: 'opacity 0.3s ease' }}
                        />

                        {/* Action Buttons */}
                        <div className="product-actions position-absolute top-0 end-0 m-3 d-flex flex-column gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="btn btn-light btn-sm rounded-circle"
                            onClick={() => toggleFavorite(product.id)}
                          >
                            <FaHeart className={favorites.includes(product.id) ? 'text-danger' : 'text-muted'} />
                          </motion.button>
                          
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="btn btn-light btn-sm rounded-circle"
                            onClick={() => openProductModal(product)}
                          >
                            <FaEye className="text-primary" />
                          </motion.button>
                        </div>
                        {/* Direct contact quick actions */}
                        <div className="position-absolute top-0 start-0 m-3 d-flex gap-2">
                          <a className="btn btn-success btn-sm rounded-pill" href="https://wa.me/7500275005" target="_blank" rel="noreferrer">
                            <FaWhatsapp className="me-1" /> WhatsApp
                          </a>
                          <a className="btn btn-outline-light btn-sm rounded-pill" href="tel:7500275005">
                            <FaPhone className="me-1" /> Call
                          </a>
                        </div>
                      </div>

                      <Card.Body className="p-3">
                        <div className="d-grid gap-2">
                          <Button variant="primary" className="btn-custom w-100" onClick={() => openProductModal(product)}>
                            <FaEye className="me-2" /> View Details
                          </Button>
                          <Button variant="outline-primary" className="btn-custom w-100" onClick={() => window.open('https://wa.me/7500275005', '_blank', 'noopener,noreferrer')}>
                            <FaWhatsapp className="me-2" /> Direct WhatsApp
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </AnimatePresence>
          </Row>
        </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-5 pt-5"
        >
          <h3 className="mb-4">Need Custom Solutions?</h3>
          <p className="lead mb-4">Call or WhatsApp us for quick assistance.</p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <Button size="lg" className="btn-custom" href="/contact">
              Contact Us
            </Button>
            <Button size="lg" variant="outline-primary" className="btn-custom" href="tel:7500275005">
              <FaPhone className="me-2" />
              Call Now
            </Button>
          </div>
        </motion.div>
      </Container>

      {/* Product Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered>
        {selectedProduct && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>Product Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row>
                <Col md={8} className="mx-auto text-center position-relative">
                  {!modalImageLoaded && (
                    <div className="position-absolute top-0 start-0 w-100 h-100 placeholder-glow" style={{ borderRadius: '0.5rem' }}>
                      <span className="placeholder d-block w-100 h-100" style={{ borderRadius: '0.5rem' }} />
                    </div>
                  )}
                  <img 
                    src={selectedProduct.image} 
                    alt="Product" 
                    className="img-fluid rounded shadow"
                    style={{ maxHeight: '500px', width: 'auto', opacity: modalImageLoaded ? 1 : 0, transition: 'opacity 0.3s ease' }}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => setModalImageLoaded(true)}
                    onError={() => setModalImageLoaded(true)}
                  />
                  <div className="mt-4 d-flex justify-content-center gap-3">
                    <Button variant="success" className="btn-custom" href="https://wa.me/7500275005" target="_blank" rel="noreferrer">
                      <FaWhatsapp className="me-2" /> WhatsApp Us
                    </Button>
                    <Button variant="outline-primary" className="btn-custom" href="tel:7500275005">
                      <FaPhone className="me-2" /> Call Now
                    </Button>
                  </div>
                </Col>
              </Row>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Close
              </Button>
              <Button variant="primary" className="btn-custom" href="https://wa.me/7500275005" target="_blank" rel="noreferrer">
                <FaWhatsapp className="me-2" /> Get Quote on WhatsApp
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </section>
  );
};

export default Products;
