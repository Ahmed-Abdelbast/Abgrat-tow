import React from 'react';
import { Link } from 'react-router-dom';

const AboutHeader = ({ currentLang }) => {
  return (
    <header className="about-header">
      <Link to="/" className="logo">
        Abgrat
      </Link>
    </header>
  );
};

export default AboutHeader;