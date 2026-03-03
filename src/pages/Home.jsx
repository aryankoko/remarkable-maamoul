import React from 'react';
import HeroSection from '../components/HeroSection';
import SectionTitle from '../components/SectionTitle';
import '../styles/home.css';
import { Clock, Calendar, ArrowRight, Globe, Award, Users, BookOpen, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <HeroSection
                title="Shape Your Future with European Excellence"
                subtitle="Ascencia Business School Malta offers world-class accredited programs designed to empower the next generation of global business leaders."
                primaryBtnText="Explore Programs"
                primaryBtnLink="/about"
                secondaryBtnText="Contact Admissions"
                secondaryBtnLink="/contact"
                bgImage="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            />

            {/* Programs Overview Section */}
            <section className="section-padding programs-section">
                <div className="container">
                    <SectionTitle
                        title="Our Premier Programs"
                        subtitle="Academic Excellence"
                        centered={true}
                    />

                    <div className="programs-grid">
                        {/* Program 1 */}
                        <div className="program-card">
                            <div className="program-img-wrapper">
                                <span className="program-category">Undergraduate</span>
                                <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="BBA Program" />
                            </div>
                            <div className="program-content">
                                <h3 className="program-title">Bachelor of Business Administration (BBA)</h3>
                                <p className="program-desc">A comprehensive 3-year program providing a solid foundation in global business principles, management, and leadership.</p>
                                <div className="program-meta">
                                    <span className="meta-item"><Clock size={16} /> 3 Years</span>
                                    <span className="meta-item"><Calendar size={16} /> Oct Intake</span>
                                </div>
                                <div className="program-footer">
                                    <Link to="/about" className="read-more">Discover More <ArrowRight size={16} /></Link>
                                </div>
                            </div>
                        </div>

                        {/* Program 2 */}
                        <div className="program-card">
                            <div className="program-img-wrapper">
                                <span className="program-category">Postgraduate</span>
                                <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="MBA Program" />
                            </div>
                            <div className="program-content">
                                <h3 className="program-title">Master of Business Administration (MBA)</h3>
                                <p className="program-desc">Accelerate your career with our specialized MBA. Focus on strategic thinking, digital transformation, and international finance.</p>
                                <div className="program-meta">
                                    <span className="meta-item"><Clock size={16} /> 1-2 Years</span>
                                    <span className="meta-item"><Calendar size={16} /> Feb / Oct</span>
                                </div>
                                <div className="program-footer">
                                    <Link to="/about" className="read-more">Discover More <ArrowRight size={16} /></Link>
                                </div>
                            </div>
                        </div>

                        {/* Program 3 */}
                        <div className="program-card">
                            <div className="program-img-wrapper">
                                <span className="program-category">Doctorate</span>
                                <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="DBA Program" />
                            </div>
                            <div className="program-content">
                                <h3 className="program-title">Doctorate of Business Administration (DBA)</h3>
                                <p className="program-desc">Designed for senior executives. Apply rigorous academic research to complex, real-world business challenges.</p>
                                <div className="program-meta">
                                    <span className="meta-item"><Clock size={16} /> 3-4 Years</span>
                                    <span className="meta-item"><Calendar size={16} /> Flexible</span>
                                </div>
                                <div className="program-footer">
                                    <Link to="/about" className="read-more">Discover More <ArrowRight size={16} /></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Ascencia Section */}
            <section className="section-padding why-us-section">
                <div className="container">
                    <SectionTitle
                        title="The Malta Advantage"
                        subtitle="Why Choose Us"
                        centered={true}
                    />

                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="feature-icon"><Globe size={28} /></div>
                            <h4 className="feature-title">European Hub</h4>
                            <p className="feature-desc">Study in Malta, a vibrant English-speaking Mediterranean island bridging Europe, Africa, and the Middle East.</p>
                        </div>

                        <div className="feature-item">
                            <div className="feature-icon"><Award size={28} /></div>
                            <h4 className="feature-title">Accredited Degrees</h4>
                            <p className="feature-desc">Internationally recognized qualifications ensuring your degree holds global value and prestige.</p>
                        </div>

                        <div className="feature-item">
                            <div className="feature-icon"><Users size={28} /></div>
                            <h4 className="feature-title">Global Network</h4>
                            <p className="feature-desc">Join a diverse alumni community and build lifelong connections with professionals from across the globe.</p>
                        </div>

                        <div className="feature-item">
                            <div className="feature-icon"><BookOpen size={28} /></div>
                            <h4 className="feature-title">Practical Learning</h4>
                            <p className="feature-desc">Learn from industry experts using a curriculum designed around real-world application and case studies.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlights / Testimonials Section */}
            <section className="section-padding testimonials-section">
                <div className="container">
                    <SectionTitle
                        title="Student Voices"
                        subtitle="Success Stories"
                    />

                    <div className="testimonials-slider">
                        <div className="testimonial-card">
                            <div className="quote-icon"><Quote size={48} /></div>
                            <p className="testimony-text">"The MBA program at Ascencia Malta transformed my approach to leadership. The diverse cohort and expert faculty provided insights I immediately applied to my career."</p>
                            <div className="testimony-author">
                                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Sarah J." className="author-avatar" />
                                <div className="author-info">
                                    <h4>Sarah Jenkins</h4>
                                    <p>MBA Graduate, 2024</p>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <div className="quote-icon"><Quote size={48} /></div>
                            <p className="testimony-text">"Studying in Malta was incredible. The blend of high-quality European education and the Mediterranean lifestyle made my BBA experience truly unforgettable."</p>
                            <div className="testimony-author">
                                <img src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="Marco L." className="author-avatar" />
                                <div className="author-info">
                                    <h4>Marco Rossi</h4>
                                    <p>BBA Student</p>
                                </div>
                            </div>
                        </div>

                        <div className="testimonial-card">
                            <div className="quote-icon"><Quote size={48} /></div>
                            <p className="testimony-text">"The practical, case-study driven approach at Ascencia prepared me perfectly for the realities of modern business. I secured a management role before even graduating."</p>
                            <div className="testimony-author">
                                <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" alt="David K." className="author-avatar" />
                                <div className="author-info">
                                    <h4>David Kim</h4>
                                    <p>MBA Graduate, 2023</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <div className="container" style={{ padding: '0 var(--spacing-sm)' }}>
                <section className="cta-section">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to Begin Your Journey?</h2>
                        <p className="cta-desc">Take the first step towards an international business career. Apply for our upcoming intake today.</p>
                        <div className="hero-actions" style={{ justifyContent: 'center' }}>
                            <Link to="/contact" className="btn btn-primary">Start Your Application</Link>
                            <Link to="/about" className="btn btn-outline" style={{ color: 'var(--bg-white)', borderColor: 'var(--bg-white)' }}>Learn More About Us</Link>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Home;
