import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import AppleImage from '../assets/Apple/Apple.jpeg';
import BananaImage from '../assets/Apple/Banana/Banana.jpeg';
import Tomato from '../assets/Tomato/Tomato.jpeg';
import Carrot from '../assets/Carrot/Carrot.jpeg';
import Grape from '../assets/Grape/Grape.jpeg';
import Potato from '../assets/Potato/Potato.jpeg';
import Brocoli from '../assets/Brocoli/Brocoli.jpeg';
import Mango from '../assets/Mango/Mango.jpeg';
import Onion from '../assets/Onion/Onion.jpeg';
const products = [
  {
    id: 1,
    name: 'Fresh Apples',
    price: '₹80 / kg',
    image: AppleImage,
  },
  {
    id: 2,
    name: 'Organic Bananas',
    price: '₹45 / dozen',
    image: BananaImage,
  },
  {
    id: 3,
    name: 'Tomatoes',
    price: '₹30 / kg',
    image: Tomato,
  },
  {
    id: 4,
    name: 'Carrots',
    price: '₹50 / kg',
    image: Carrot,
  },
  {
    id: 5,
    name: 'Green Grapes',
    price: '₹90 / kg',
    image: Grape,
  },
  {
    id: 6,
    name: 'Potatoes',
    price: '₹25 / kg',
    image: Potato,
  },
  {
    id: 7,
    name: 'Broccoli',
    price: '₹60 / piece',
    image: Brocoli,
  },
  {
    id: 8,
    name: 'Mangoes',
    price: '₹100 / kg',
    image: Mango,
  },
  {
    id: 9,
    name: 'Onions',
    price: '₹35 / kg',
    image: Onion,
  },
];

const ProductShowcase = ({ onAddToCart }) => {
  return (
    <section id="products" className="py-5 bg-white">
      <Container>
        <h2 className="text-center mb-5 text-success" data-aos="fade-up">
          Popular Products
        </h2>
        <Row>
          {products.map((product, index) => (
            <Col lg={4} md={6} sm={12} className="mb-4" key={product.id} data-aos="zoom-in" data-aos-delay={index * 100}>
              <Card className="h-100 shadow-sm">
                <Card.Img variant="top" src={product.image} alt={product.name} className="product-img" />
                <Card.Body className="d-flex flex-column">
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text className="text-muted">{product.price}</Card.Text>
                  <Button variant="success" className="mt-auto" onClick={() => onAddToCart(product)}>
                    Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

  

export default ProductShowcase;
