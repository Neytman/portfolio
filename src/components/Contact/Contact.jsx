import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact">
      <h2>Contact</h2>
      <p>If you'd like to get in touch, feel free to reach out:</p>
      <ul>
        <li><strong>Email:</strong> nathaniel.santos@example.com</li>
        <li><strong>Phone:</strong> +1 (555) 123-4567</li>
        <li><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/nathanielsantos" target="_blank" rel="noreferrer">linkedin.com/in/nathanielsantos</a></li>
      </ul>
    </section>
  );
};

export default Contact;
