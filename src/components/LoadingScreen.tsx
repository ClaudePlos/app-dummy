import React from 'react';
import './LoadingScreen.css';

const LoadingScreen: React.FC = () => {
    return (
        <div className="loading-screen">
            <div className="loading-container">
                {/* Animated Circle */}
                <div className="loading-spinner"></div>

                {/* Loading Text with pulse effect */}
                <div className="loading-text">
                    LOADING
                </div>

                {/* Glow effect behind */}
                <div className="loading-glow"></div>
            </div>
        </div>
    );
};

export default LoadingScreen;
