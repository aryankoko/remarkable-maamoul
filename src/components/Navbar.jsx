import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import '../styles/navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll event for navbar styling
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when route changes
    useEffect(() => {
        setIsOpen(false);
        window.scrollTo(0, 0);
    }, [window.location.pathname]);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <>
            <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
                <div className="container navbar-container">
                    <Link to="/" className="navbar-logo">
                        <div className="navbar-logo-icon">
                            <GraduationCap size={24} />
                        </div>
                        <span>Ascencia</span>
                    </Link>

                    {/* Desktop & Mobile Menu */}
                    <div className={`navbar-links ${isOpen ? 'open' : ''}`}>
                        <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsOpen(false)}>
                            Home
                        </NavLink>
                        <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsOpen(false)}>
                            About Us
                        </NavLink>
                        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={() => setIsOpen(false)}>
                            Contact
                        </NavLink>
                        <Link to="/contact" className="btn btn-primary navbar-btn" onClick={() => setIsOpen(false)}>
                            Apply Now
                        </Link>
                    </div>

                    {/* Hamburger Icon */}
                    <button className={`hamburger ${isOpen ? 'open' : ''}`} onClick={toggleMenu} aria-label="Menu">
                        <div />
                        <div />
                        <div />
                    </button>
                </div>
            </nav>

            {/* Mobile overlay */}
            <div
                className={`mobile-overlay ${isOpen ? 'open' : ''}`}
                onClick={toggleMenu}
            ></div>
        </>
    );
};

export default Navbar;
