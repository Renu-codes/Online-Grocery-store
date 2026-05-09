import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingChat = () => {
  const phoneNumber = '919876543210'; // ✅ Replace with your WhatsApp number (no + sign)

  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      className="floating-chat"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} />
    </a>
  );
};

export default FloatingChat;
