import React, { useState, useEffect, useRef, useCallback } from 'react';

const Contact = ({ portfolioData }) => {
    const sectionRef = useRef(null);
    const [inView, setInView] = useState(false);
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const observerCallback = useCallback((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) setInView(true);
        });
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(observerCallback, { threshold: 0.15 });
        const current = sectionRef.current;
        if (current) observer.observe(current);
        return () => { if (current) observer.unobserve(current); };
    }, [observerCallback]);

    const headingText = "LET'S BUILD SOMETHING";

    const handleSubmit = (e) => {
        e.preventDefault();
        // Trigger mailto fallback
        const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
        const body = encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`);
        window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section id="contact" ref={sectionRef} style={{
            padding: '120px 0',
            borderTop: '1px solid var(--border)',
        }}>
            <div className="section">
                {/* Section label */}
                <div className={`reveal ${inView ? 'visible' : ''}`} style={{ marginBottom: '48px' }}>
                    <span style={{
                        fontSize: '0.7rem',
                        color: 'var(--accent)',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        fontFamily: "'DM Sans', sans-serif",
                    }}>04 — Contact</span>
                </div>

                {/* Big Heading with per-letter hover */}
                <div className={`reveal ${inView ? 'visible' : ''}`} style={{
                    textAlign: 'center',
                    marginBottom: '64px',
                }}>
                    <h2 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 'clamp(3rem, 8vw, 7rem)',
                        color: 'var(--text)',
                        lineHeight: 1,
                        letterSpacing: '0.02em',
                    }}>
                        {headingText.split('').map((char, i) => (
                            <span key={i} className="bounce-letter" style={{
                                display: char === ' ' ? 'inline' : 'inline-block',
                            }}>
                                {char === ' ' ? '\u00A0' : char}
                            </span>
                        ))}
                    </h2>
                </div>

                {/* Content Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '80px',
                    maxWidth: '900px',
                    margin: '0 auto',
                }} className="contact-grid">
                    {/* Left: Contact Info */}
                    <div className={`reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
                        <p style={{
                            fontSize: '1rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.8,
                            marginBottom: '40px',
                        }}>
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {/* Email */}
                            <a href={`mailto:${portfolioData.personal.email}`}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    color: 'var(--text-muted)',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.3s',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <rect x="2" y="4" width="20" height="16" rx="2" />
                                    <path d="M22 4L12 13L2 4" />
                                </svg>
                                {portfolioData.personal.email}
                            </a>

                            {/* GitHub */}
                            <a href={`https://github.com/${portfolioData.personal.github}`}
                                target="_blank" rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    color: 'var(--text-muted)',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.3s',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                </svg>
                                @{portfolioData.personal.github}
                            </a>

                            {/* LinkedIn */}
                            <a href={`https://linkedin.com/in/${portfolioData.personal.linkedin}`}
                                target="_blank" rel="noopener noreferrer"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    color: 'var(--text-muted)',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    transition: 'color 0.3s',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                                    <rect x="2" y="9" width="4" height="12" />
                                    <circle cx="4" cy="4" r="2" />
                                </svg>
                                {portfolioData.personal.linkedin}
                            </a>
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <form
                        className={`reveal ${inView ? 'visible' : ''}`}
                        style={{ transitionDelay: '0.2s' }}
                        onSubmit={handleSubmit}
                    >
                        <div style={{ marginBottom: '32px' }}>
                            <label style={{
                                fontSize: '0.65rem',
                                color: 'var(--text-dim)',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                display: 'block',
                                marginBottom: '8px',
                            }}>Name</label>
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Your name"
                                value={formState.name}
                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                required
                            />
                        </div>

                        <div style={{ marginBottom: '32px' }}>
                            <label style={{
                                fontSize: '0.65rem',
                                color: 'var(--text-dim)',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                display: 'block',
                                marginBottom: '8px',
                            }}>Email</label>
                            <input
                                type="email"
                                className="form-input"
                                placeholder="your@email.com"
                                value={formState.email}
                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                required
                            />
                        </div>

                        <div style={{ marginBottom: '40px' }}>
                            <label style={{
                                fontSize: '0.65rem',
                                color: 'var(--text-dim)',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                display: 'block',
                                marginBottom: '8px',
                            }}>Message</label>
                            <textarea
                                className="form-input"
                                placeholder="Tell me about your project..."
                                rows={4}
                                style={{ resize: 'vertical' }}
                                value={formState.message}
                                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className={`submit-btn ${submitted ? 'success' : ''}`}
                            style={{ width: '100%' }}
                        >
                            {submitted ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    SENT
                                </span>
                            ) : (
                                'SEND MESSAGE'
                            )}
                        </button>
                    </form>
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .contact-grid {
                        grid-template-columns: 1fr !important;
                        gap: 40px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Contact;
