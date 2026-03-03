import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import '../styles/footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">

                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <div className="navbar-logo-icon">
                                <GraduationCap size={24} />
                            </div>
                            <span>Ascencia Malta</span>
                        </Link>
                        <p className="footer-desc">
                            Empowering future leaders with world-class European business education. Elevate your career with our accredited programs.
                        </p>
                        <div className="footer-socials">
                            <a href="#" className="social-link" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" className="social-link" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" className="social-link" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" className="social-link" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-heading">Quick Links</h4>
                        <div className="footer-links">
                            <Link to="/" className="footer-link">Home</Link>
                            <Link to="/about" className="footer-link">About Us</Link>
                            <Link to="/contact" className="footer-link">Contact</Link>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-heading">Programs</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">BBA Programs</a>
                            <a href="#" className="footer-link">MBA Programs</a>
                            <a href="#" className="footer-link">DBA Programs</a>
                            <a href="#" className="footer-link">Short Courses</a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4 className="footer-heading">Contact Us</h4>
                        <div className="footer-links">
                            <span className="footer-link" style={{ display: 'flex', gap: '0.5rem', cursor: 'default' }}>
                                <MapPin size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                                Ascencia Malta Campus, Valetta
                            </span>
                            <a href="tel:+35612345678" className="footer-link" style={{ display: 'flex', gap: '0.5rem' }}>
                                <Phone size={18} />
                                +356 1234 5678
                            </a>
                            <a href="mailto:info@ascencia-malta.mt" className="footer-link" style={{ display: 'flex', gap: '0.5rem' }}>
                                <Mail size={18} />
                                info@ascencia-malta.mt
                            </a>
                        </div>
                    </div>

                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Ascencia Business School Malta. All rights reserved.</p>
                    <div className="footer-bottom-links">
                        <Link to="#" className="footer-link">Privacy Policy</Link>
                        <Link to="#" className="footer-link">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
