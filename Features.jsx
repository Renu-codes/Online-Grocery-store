import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Features = () => (
  <section id="features" className="py-5 bg-light text-center">
    <Container>
      <h2 className="mb-5 text-success" data-aos="fade-down" data-aos-duration="800">Why Choose FreshMart?</h2>
      <Row>
        <Col md={4} data-aos="zoom-in" data-aos-delay="100">
          <i className="bi bi-basket-fill display-4 text-success mb-3"></i>
          <h4>Fresh Produce</h4>
          <p>We pick and pack only the freshest fruits and vegetables directly from farms.</p>
        </Col>
        <Col md={4} data-aos="zoom-in" data-aos-delay="200">
          <i className="bi bi-truck display-4 text-success mb-3"></i>
          <h4>Fast Delivery</h4>
          <p>Get your groceries delivered in under 2 hours with real-time tracking.</p>
        </Col>
        <Col md={4} data-aos="zoom-in" data-aos-delay="300">
          <i className="bi bi-wallet2 display-4 text-success mb-3"></i>
          <h4>Affordable Prices</h4>
          <p>Enjoy great deals and discounts without compromising on quality.</p>
        </Col>
      </Row>
    </Container>
  </section>
);

export default Features;
