import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/hero.css';

const HeroSection = ({
    title,
    subtitle,
    primaryBtnText,
    primaryBtnLink,
    secondaryBtnText,
    secondaryBtnLink,
    bgImage
}) => {
    return (
        <section className="hero-section">
            {bgImage && <img src={bgImage} alt="Background" className="hero-bg-image" />}
            <div className="hero-overlay"></div>

            <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}>
                <div className="hero-content">
                    <h1 className="hero-title">{title}</h1>
                    {subtitle && <p className="hero-subtitle">{subtitle}</p>}

                    <div className="hero-actions">
                        {primaryBtnText && (
                            <Link to={primaryBtnLink || '/'} className="btn btn-primary">
                                {primaryBtnText}
                            </Link>
                        )}
                        {secondaryBtnText && (
                            <Link to={secondaryBtnLink || '/'} className="btn btn-outline">
                                {secondaryBtnText}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
