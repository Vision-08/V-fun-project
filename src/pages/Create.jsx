import React, { useState } from 'react';
import CardView from '../components/CardView';
import AlbumView from '../components/AlbumView';
import './Create.css';

const Create = () => {
    const [recipient, setRecipient] = useState('');
    const [message, setMessage] = useState('');
    const [mode, setMode] = useState('card');
    const [theme, setTheme] = useState('red');
    const [previewImages, setPreviewImages] = useState([]);

    // Handle image upload simulating local preview
    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => URL.createObjectURL(file));
        setPreviewImages(prev => [...prev, ...newImages]);
    };

    const generateLink = () => {
        const params = new URLSearchParams({
            recipient,
            message,
            mode,
            theme
        });
        return `${window.location.origin}/view?${params.toString()}`;
    };

    const copyLink = () => {
        const link = generateLink();
        navigator.clipboard.writeText(link);
        alert('Link copied to clipboard! (Note: Images will not be saved in the link)');
    };

    return (
        <div className="create-page">
            <h1>Create Your Valentine's Surprise</h1>

            <div className="editor-controls">
                {/* Mode Selection */}
                <div className="form-group">
                    <label>Select Type:</label>
                    <div className="mode-selector">
                        <button
                            className={`mode-btn ${mode === 'card' ? 'active' : ''}`}
                            onClick={() => setMode('card')}
                        >
                            Card
                        </button>
                        <button
                            className={`mode-btn ${mode === 'album' ? 'active' : ''}`}
                            onClick={() => setMode('album')}
                        >
                            Album
                        </button>
                    </div>
                </div>

                {/* Theme Selection */}
                <div className="form-group">
                    <label>Select Theme:</label>
                    <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                        <option value="red">Classic Red</option>
                        <option value="pink">Soft Pink</option>
                        <option value="dark">Midnight Romance</option>
                    </select>
                </div>

                {/* Text Inputs */}
                <div className="form-group">
                    <label>To:</label>
                    <input
                        type="text"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="Recipient's Name"
                    />
                </div>

                <div className="form-group">
                    <label>Message:</label>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your heartfelt message here..."
                    />
                </div>

                {/* Image Upload (Album Mode Only) */}
                {mode === 'album' && (
                    <div className="form-group">
                        <label>Add Photos (Local Preview Only):</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*"
                            onChange={handleImageUpload}
                        />
                        <p className="note">Note: Photos are for local preview only and won't save in the link without a backend.</p>
                    </div>
                )}

                <button className="generate-btn" onClick={copyLink}>
                    Copy Shareable Link
                </button>
            </div>

            {/* Live Preview */}
            <div className="preview-section">
                <h2>Live Preview</h2>
                <div className="preview-container">
                    {mode === 'card' ? (
                        <CardView recipient={recipient || 'Name'} message={message || 'Your message...'} theme={theme} />
                    ) : (
                        <AlbumView
                            recipient={recipient || 'Name'}
                            message={message || 'Your message...'}
                            theme={theme}
                            images={previewImages}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Create;
