import React from 'react';
import { Navbar as BsNavbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = ({ cartCount , onCartClick}) => (
  <BsNavbar bg="light" expand="lg" fixed="top">
    <Container>
      <BsNavbar.Brand href="#">FreshMart</BsNavbar.Brand>
      <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
      <BsNavbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto align-items-center">
          <Nav.Link href="#hero">Home</Nav.Link>
          <Nav.Link href="#features">Why Us</Nav.Link>
          <Nav.Link href="#products">Products</Nav.Link>
          <Nav.Link href="#about">About</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>

          <Nav.Link onClick={onCartClick} style={{ position: 'relative' }}>
            <FaShoppingCart size={20} />
            {cartCount > 0 && (
              <Badge bg="success" pill style={{ position: 'absolute', top: '-8px', right: '-10px' }}>
                {cartCount}
              </Badge>
            )}
          </Nav.Link>
        </Nav>
      </BsNavbar.Collapse>
    </Container>
  </BsNavbar>
);

export default Navbar;
