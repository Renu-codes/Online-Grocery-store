import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import GroceryImage from '../assets/Grocery/Grocery.jpeg';
const About = () => (
  <section id="about" className="py-5">
    <Container>
      <Row className="align-items-center">
        <Col md={6} data-aos="fade-right" data-aos-duration="1000">
          <img src={GroceryImage} alt="Groceries" className="img-fluid rounded w-100" />
        </Col>
        <Col md={6} data-aos="fade-left" data-aos-duration="1000">
          <h2 className="text-success mb-4">About FreshMart</h2>
          <p>
            At FreshMart, we believe in delivering only the best. From organic produce to everyday essentials, we partner with trusted farmers and brands to ensure quality in every item. Whether you're stocking up for the week or planning a last-minute dinner, we've got you covered.
          </p>
        </Col>
      </Row>
    </Container>
  </section>
);

export default About;
