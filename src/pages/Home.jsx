import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home-page">
            <h1>Create Your Valentine's Surprise</h1>
            <p>Design a beautiful card or album and share it with your special someone.</p>
            <Link to="/create" className="cta-button">Get Started</Link>
        </div>
    );
};

export default Home;
