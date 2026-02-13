import React from 'react';
import './AlbumView.css';

const AlbumView = ({ recipient, message, theme = 'red', images = [] }) => {
    return (
        <div className={`album-view theme-${theme}`}>
            <h1>To: {recipient}</h1>
            <div className="album-grid">
                {images.length > 0 ? (
                    images.map((img, index) => (
                        <div key={index} className="album-photo">
                            <img src={img} alt={`Memory ${index + 1}`} />
                        </div>
                    ))
                ) : (
                    <div className="album-placeholder">
                        <p>No photos added yet.</p>
                    </div>
                )}
            </div>
            <div className="album-message">
                <p>{message}</p>
            </div>
        </div>
    );
};

export default AlbumView;
