import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import Lady1 from '../assets/Lady1/Lady1.jpeg';
import Lady2 from '../assets/Lady2/Lady2.jpeg';
import Male from '../assets/Male/Male1.jpeg';

const testimonials = [
  {
    id: 1,
    name: 'Riya Sharma',
    review: 'FreshMart delivers super fast and the veggies are always fresh. I love the convenience!',
    rating: 5,
    image: Lady1,
  },
  {
    id: 2,
    name: 'Priya Mehta',
    review: 'Great service and affordable prices. Highly recommended for busy professionals!',
    rating: 4.5,
    image: Lady2,
  },
  {
    id: 3,
    name: 'Amit Verma',
    review: 'The app is easy to use and delivery is always on time. No complaints!',
    rating: 4,
    image: Male,
  },
];

const getStars = (rating) => {
  const stars = [];
  const full = Math.floor(rating);
  const half = rating % 1 !== 0;

  for (let i = 0; i < full; i++) stars.push(<FaStar key={i} className="text-warning me-1" />);
  if (half) stars.push(<FaStarHalfAlt key="half" className="text-warning me-1" />);
  while (stars.length < 5) stars.push(<FaRegStar key={`empty-${stars.length}`} className="text-warning me-1" />);

  return stars;
};

const Testimonials = () => (
  <section id="testimonials" className="bg-light py-5">
    <Container>
      <h2 className="text-center mb-5 text-success" data-aos="fade-up">What Our Customers Say</h2>
      <Row>
        {testimonials.map((t, index) => (
          <Col md={4} sm={12} className="mb-4" key={t.id} data-aos="fade-up" data-aos-delay={index * 100}>
            <Card className="h-100 text-center shadow-sm">
              <Card.Img
                variant="top"
                src={t.image}
                alt={t.name}
                className="rounded-circle mx-auto mt-4"
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
              />
              <Card.Body>
                <Card.Title>{t.name}</Card.Title>
                <div className="mb-2">{getStars(t.rating)}</div>
                <Card.Text>"{t.review}"</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  </section>
);

export default Testimonials;
