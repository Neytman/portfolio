import React from 'react';
import './Header.css';
import profileImage from '../../assets/profile.jpg';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <img src={profileImage} alt="Nathaniel Santos" className="profile-img" />
        <div>
          <h1>Nathaniel Santos</h1>
          <p className="title">IT Professional | Systems Admin | Network Specialist</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
