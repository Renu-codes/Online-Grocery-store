import React from 'react';
import { Button } from 'react-bootstrap';
import { FaTimes } from 'react-icons/fa';

const CartSidebar = ({ isOpen, onClose, cartItems, setCartItems }) => {
  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter(item => item.id !== id));
  };

  const handleQuantityChange = (id, delta) => {
    setCartItems((prev) =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const totalPrice = cartItems.reduce((sum, item) => {
    // Assuming price is string like "$3.50"
    const priceNum = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return sum + priceNum * item.quantity;
  }, 0);

  return (
    <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="cart-header d-flex justify-content-between align-items-center p-3 border-bottom">
        <h5>Your Cart</h5>
        <Button variant="light" onClick={onClose}><FaTimes /></Button>
      </div>
      <div className="cart-body p-3">
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map(item => (
            <div key={item.id} className="cart-item d-flex align-items-center mb-3">
              <img src={item.image} alt={item.name} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: '5px' }} />
              <div className="ms-3 flex-grow-1">
                <h6>{item.name}</h6>
                <p className="mb-1">{item.price} x {item.quantity}</p>
                <div>
                  <Button variant="outline-secondary" size="sm" onClick={() => handleQuantityChange(item.id, -1)}>-</Button>{' '}
                  <Button variant="outline-secondary" size="sm" onClick={() => handleQuantityChange(item.id, 1)}>+</Button>{' '}
                  <Button variant="outline-danger" size="sm" onClick={() => handleRemove(item.id)}>Remove</Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {cartItems.length > 0 && (
        <div className="cart-footer p-3 border-top">
          <h5>Total: ${totalPrice.toFixed(2)}</h5>
          <Button variant="success" className="w-100">Checkout</Button>
        </div>
      )}
    </div>
  );
};

export default CartSidebar;
