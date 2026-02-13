import React from 'react';
import './CardView.css';

const CardView = ({ recipient, message, theme = 'red' }) => {
    return (
        <div className={`card-view theme-${theme}`}>
            <div className="card-inner">
                <div className="card-front">
                    <h1>For {recipient}</h1>
                    <div className="heart-icon">❤️</div>
                </div>
                <div className="card-content">
                    <p>{message}</p>
                    <div className="signature">With Love</div>
                </div>
            </div>
        </div>
    );
};

export default CardView;
