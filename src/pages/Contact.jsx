import React from 'react';
import HeroSection from '../components/HeroSection';
import SectionTitle from '../components/SectionTitle';
import '../styles/contact.css';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, Clock } from 'lucide-react';

const Contact = () => {
    return (
        <div>
            <HeroSection
                title="Get In Touch"
                subtitle="We're here to answer your questions, discuss our programs, and guide you through the admissions process."
                bgImage="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            />

            <section className="section-padding contact-section">
                <div className="container">
                    <SectionTitle
                        title="Let's Start a Conversation"
                        subtitle="Contact Us"
                        centered={true}
                    />

                    <div className="contact-grid">
                        {/* Contact Information */}
                        <div className="contact-info-wrapper">
                            <h3 className="contact-info-title">Global Campus. Local Support.</h3>
                            <p className="contact-info-desc">
                                Our admissions and support team is available to assist you Monday through Friday. Reach out to us via phone, email, or by visiting our campus in person.
                            </p>

                            <div className="contact-details-list">
                                <div className="contact-detail-item">
                                    <div className="detail-icon"><MapPin size={20} /></div>
                                    <div className="detail-text">
                                        <h4>Campus Address</h4>
                                        <p>Ascencia Business School, Level 4,<br />St Julian's, Malta</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <div className="detail-icon"><Phone size={20} /></div>
                                    <div className="detail-text">
                                        <h4>Phone</h4>
                                        <p>+356 21 345 678<br />+356 99 876 543 (WhatsApp)</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <div className="detail-icon"><Mail size={20} /></div>
                                    <div className="detail-text">
                                        <h4>Email Inquiries</h4>
                                        <p>Admissions: admission@ascencia-malta.mt<br />General: info@ascencia-malta.mt</p>
                                    </div>
                                </div>

                                <div className="contact-detail-item">
                                    <div className="detail-icon"><Clock size={20} /></div>
                                    <div className="detail-text">
                                        <h4>Office Hours</h4>
                                        <p>Monday - Friday: 8:30 AM - 5:30 PM (CET)<br />Weekends: Closed</p>
                                    </div>
                                </div>
                            </div>

                            <div className="social-connect">
                                <h4>Connect With Us</h4>
                                <div className="contact-social-links">
                                    <a href="#" className="social-link" aria-label="Facebook"><Facebook size={20} /></a>
                                    <a href="#" className="social-link" aria-label="Twitter"><Twitter size={20} /></a>
                                    <a href="#" className="social-link" aria-label="Instagram"><Instagram size={20} /></a>
                                    <a href="#" className="social-link" aria-label="LinkedIn"><Linkedin size={20} /></a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="contact-form-wrapper">
                            <h3 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary-blue)', marginBottom: '1.5rem', fontSize: '1.75rem' }}>Send Us a Message</h3>
                            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="firstName" className="form-label">First Name</label>
                                        <input type="text" id="firstName" className="form-input" placeholder="John" required />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="lastName" className="form-label">Last Name</label>
                                        <input type="text" id="lastName" className="form-input" placeholder="Doe" required />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-group">
                                        <label htmlFor="email" className="form-label">Email Address</label>
                                        <input type="email" id="email" className="form-input" placeholder="john@example.com" required />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="phone" className="form-label">Phone Number</label>
                                        <input type="tel" id="phone" className="form-input" placeholder="+356 1234 5678" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="interest" className="form-label">Program of Interest</label>
                                    <select id="interest" className="form-select">
                                        <option value="">Select a Program</option>
                                        <option value="bba">Bachelor of Business Administration</option>
                                        <option value="mba">Master of Business Administration</option>
                                        <option value="dba">Doctorate of Business Administration</option>
                                        <option value="short">Short Executive Courses</option>
                                        <option value="other">Other / General Inquiry</option>
                                    </select>
                                </div>

                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="message" className="form-label">Your Message</label>
                                    <textarea id="message" className="form-textarea" placeholder="How can we help you?" required></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="section-padding map-section">
                <div className="container">
                    <div className="map-placeholder">
                        <div className="map-ui">
                            <MapPin size={48} className="map-pin" />
                            <h3>Find Us in Malta</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Interactive Map View</p>
                            <button className="btn btn-outline" style={{ marginTop: '1rem' }}>Get Directions</button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
