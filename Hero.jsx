import React from 'react';
import { Container } from 'react-bootstrap';

const Hero = () => (
  <section id="hero" className="hero-section d-flex align-items-center text-white text-center">
    <Container data-aos="fade-up" data-aos-duration="1000">
      <h1>Fresh Groceries Delivered To Your Doorstep</h1>
      <p>Shop farm-fresh fruits, vegetables, dairy, and more—delivered within hours!</p>
      <a href="#features" className="btn btn-success btn-lg mt-4">Shop Now</a>
    </Container>
  </section>
);

export default Hero;
