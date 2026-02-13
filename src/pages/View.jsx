import React from 'react';
import { useSearchParams } from 'react-router-dom';
import CardView from '../components/CardView';
import AlbumView from '../components/AlbumView';
import './View.css'; // Create this if needed, or rely on global

const View = () => {
    const [searchParams] = useSearchParams();
    const recipient = searchParams.get('recipient') || 'Someone Special';
    const message = searchParams.get('message') || 'Happy Valentine\'s Day!';
    const mode = searchParams.get('mode') || 'card';
    const theme = searchParams.get('theme') || 'red';

    return (
        <div className="view-container">
            {mode === 'album' ? (
                <AlbumView recipient={recipient} message={message} theme={theme} />
            ) : (
                <CardView recipient={recipient} message={message} theme={theme} />
            )}
        </div>
    );
};

export default View;
