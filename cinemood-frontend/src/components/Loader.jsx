import React from 'react';
import './Loader.css';

export default function Loader({ message = "Curating your emotional experience..." }) {
    return (
        <div className="loader-container">
            <div className="loader-ring"></div>
            <p className="loader-message">{message}</p>
        </div>
    );
}
