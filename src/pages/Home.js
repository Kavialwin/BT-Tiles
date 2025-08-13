import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import About from '../components/About';
import Products from '../components/Products';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <Features />
      <About />
      <Products maxItems={6} randomize showViewAllLink />
      <Testimonials />
      <Contact />
    </>
  );
};

export default Home; 