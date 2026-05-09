import React, { useState } from 'react';
import { Container, Form, Button, Row, Col, Alert } from 'react-bootstrap';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000); // Reset after 4s
  };

  return (
    <section id="newsletter" className="bg-success text-white py-5">
      <Container data-aos="fade-up">
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <h2 className="mb-3">Stay Updated!</h2>
            <p className="mb-4">Get the latest deals, fresh arrivals, and grocery tips straight to your inbox.</p>

            <Form onSubmit={handleSubmit} className="d-flex flex-column flex-md-row gap-2 justify-content-center">
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button variant="light" type="submit">Subscribe</Button>
            </Form>

            {subscribed && (
              <Alert variant="light" className="mt-3 text-success">
                ✅ You're subscribed! Thanks for joining FreshMart.
              </Alert>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Newsletter;
