import React from 'react';
import HeroSection from '../components/HeroSection';
import SectionTitle from '../components/SectionTitle';
import '../styles/about.css';
import { Target, Compass, Award, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
    return (
        <div>
            <HeroSection
                title="About Ascencia Malta"
                subtitle="A profound commitment to cultivating global thinkers, innovative leaders, and progressive business professionals."
                bgImage="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            />

            {/* School Overview */}
            <section className="section-padding about-intro-section">
                <div className="container">
                    <div className="about-intro-grid">
                        <div className="intro-content">
                            <SectionTitle
                                title="A Legacy of Excellence"
                                subtitle="Our Story"
                            />
                            <p>
                                Founded on the principles of academic rigor and practical relevance, Ascencia Business School Malta represents a hub of European business education in the heart of the Mediterranean.
                            </p>
                            <p>
                                As part of the prestigious Collège de Paris network, we bring unparalleled expertise, globally recognized accreditations, and a truly international perspective to every program we offer. Our mission is to democratize elite education, making it accessible to aspiring leaders from all corners of the world while maintaining uncompromising standards of quality.
                            </p>

                            <div className="stats-grid">
                                <div className="stat-item">
                                    <div className="stat-number">15+</div>
                                    <div className="stat-label">Programs</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">30K+</div>
                                    <div className="stat-label">Alumni Network</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">40+</div>
                                    <div className="stat-label">Nationalities</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-number">5</div>
                                    <div className="stat-label">Global Campuses</div>
                                </div>
                            </div>
                        </div>

                        <div className="intro-image">
                            <img src="https://images.unsplash.com/photo-1576495199011-eb94736d05d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Ascencia Malta Campus" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding mission-vision-section">
                <div className="container">
                    <div className="mission-grid">
                        <div className="mission-card">
                            <div className="mission-icon">
                                <Target size={36} />
                            </div>
                            <h3>Our Mission</h3>
                            <p>
                                To empower individuals through transformative education. We bridge the gap between academic theory and business reality, equipping our students with the critical thinking, ethical grounding, and practical skills required to navigate and shape the future of global commerce.
                            </p>
                        </div>

                        <div className="mission-card">
                            <div className="mission-icon">
                                <Compass size={36} />
                            </div>
                            <h3>Our Vision</h3>
                            <p>
                                To be the premier business institution in the Mediterranean region, recognized globally for fostering innovation, entrepreneurial spirit, and responsible leadership. We endeavor to create a diverse ecosystem where ideas flourish and tomorrow's business paradigms are forged.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Accreditations */}
            <section className="section-padding accreditations-section">
                <div className="container">
                    <SectionTitle
                        title="Recognized Globally"
                        subtitle="Accreditations & Partners"
                        centered={true}
                    />
                    <p style={{ maxWidth: '700px', margin: '0 auto', color: 'var(--text-muted)' }}>
                        Our programs are meticulously designed to meet stringent European standards and hold recognitions from prestigious international bodies.
                    </p>

                    <div className="accreditations-logos">
                        <div className="accreditation-item">
                            <Award size={20} style={{ marginRight: '8px' }} /> RNCP Level 7
                        </div>
                        <div className="accreditation-item">
                            <Award size={20} style={{ marginRight: '8px' }} /> MFHEA Malta
                        </div>
                        <div className="accreditation-item">
                            <Award size={20} style={{ marginRight: '8px' }} /> Collège de Paris
                        </div>
                        <div className="accreditation-item">
                            <Award size={20} style={{ marginRight: '8px' }} /> Qualiopi
                        </div>
                        <div className="accreditation-item">
                            <Award size={20} style={{ marginRight: '8px' }} /> Eduniversal
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership Section */}
            <section className="section-padding leadership-section">
                <div className="container">
                    <SectionTitle
                        title="Our Leadership"
                        subtitle="Guiding Vision"
                        centered={true}
                        light={true}
                    />

                    <div className="leadership-grid">
                        <div className="leader-card">
                            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Dr. Oliver Rossi" className="leader-img" />
                            <div className="leader-info">
                                <h4 className="leader-name">Dr. Oliver Rossi</h4>
                                <p className="leader-role">Academic Director</p>
                            </div>
                        </div>

                        <div className="leader-card">
                            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Prof. Elena Vella" className="leader-img" />
                            <div className="leader-info">
                                <h4 className="leader-name">Prof. Elena Vella</h4>
                                <p className="leader-role">Dean of Business Studies</p>
                            </div>
                        </div>

                        <div className="leader-card">
                            <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Michael Chen" className="leader-img" />
                            <div className="leader-info">
                                <h4 className="leader-name">Michael Chen</h4>
                                <p className="leader-role">Head of Global Partnerships</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Join Us CTA */}
            <section className="section-padding" style={{ backgroundColor: 'var(--bg-light)', textAlign: 'center' }}>
                <div className="container">
                    <h2 style={{ fontFamily: 'var(--font-heading)', color: 'var(--primary-blue)', marginBottom: '1rem', fontSize: '2rem' }}>Become Part of Our Community</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto 2rem', color: 'var(--text-muted)' }}>Join a vibrant cohort of ambitious professionals. Discover how Ascencia Malta can accelerate your career trajectory.</p>
                    <Link to="/contact" className="btn btn-primary">Contact Admissions</Link>
                </div>
            </section>

        </div>
    );
};

export default About;
