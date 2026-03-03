import React from 'react';

const SectionTitle = ({ title, subtitle, centered = false, light = false }) => {
    return (
        <div style={{
            marginBottom: 'var(--spacing-lg)',
            textAlign: centered ? 'center' : 'left',
            maxWidth: centered ? '700px' : '100%',
            margin: centered ? '0 auto var(--spacing-lg)' : '0 0 var(--spacing-lg) 0'
        }}>
            {subtitle && (
                <span style={{
                    display: 'inline-block',
                    color: 'var(--secondary-gold)',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontSize: '0.875rem',
                    marginBottom: '0.5rem'
                }}>
                    {subtitle}
                </span>
            )}
            <h2 style={{
                color: light ? 'var(--bg-white)' : 'var(--primary-blue)',
                marginBottom: '1rem',
                position: 'relative',
                display: 'inline-block'
            }}>
                {title}
                <div style={{
                    position: 'absolute',
                    bottom: '-10px',
                    left: centered ? '50%' : '0',
                    transform: centered ? 'translateX(-50%)' : 'none',
                    width: '60px',
                    height: '3px',
                    backgroundColor: 'var(--secondary-gold)',
                    borderRadius: '2px'
                }}></div>
            </h2>
        </div>
    );
};

export default SectionTitle;
