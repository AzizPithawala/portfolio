import React, { useEffect, useRef, useCallback } from 'react';

// Text scramble effect
const useTextScramble = (text, inView) => {
    const ref = useRef(null);
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&';

    useEffect(() => {
        if (!inView || !ref.current) return;

        const el = ref.current;
        let iteration = 0;
        const speed = 30;
        const totalLength = text.length;

        const interval = setInterval(() => {
            el.textContent = text
                .split('')
                .map((char, idx) => {
                    if (idx < iteration) return text[idx];
                    if (char === ' ') return ' ';
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            iteration += 1 / 2;

            if (iteration >= totalLength) {
                el.textContent = text;
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView, text]);

    return ref;
};

const About = ({ portfolioData, githubData }) => {
    const sectionRef = useRef(null);
    const [inView, setInView] = React.useState(false);

    const observerCallback = useCallback((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) setInView(true);
        });
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(observerCallback, { threshold: 0.2 });
        const current = sectionRef.current;
        if (current) observer.observe(current);
        return () => { if (current) observer.unobserve(current); };
    }, [observerCallback]);

    const bioRef = useTextScramble(portfolioData.personal.bio, inView);

    const allSkills = [
        ...portfolioData.skills.primary.map(s => s.name),
        ...portfolioData.skills.secondary.map(s => s.name),
        ...portfolioData.skills.additional,
    ];

    const exp = portfolioData.experience[0];

    return (
        <section id="about" ref={sectionRef} style={{ padding: '120px 0' }}>
            <div className="section">
                {/* Section label */}
                <div className={`reveal ${inView ? 'visible' : ''}`} style={{
                    marginBottom: '64px',
                }}>
                    <span style={{
                        fontSize: '0.7rem',
                        color: 'var(--accent)',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        fontFamily: "'DM Sans', sans-serif",
                    }}>01 — About</span>
                </div>

                {/* Split Layout */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '80px',
                    alignItems: 'center',
                }} className="about-grid">
                    {/* Left: Text */}
                    <div className={`reveal ${inView ? 'visible' : ''}`}>
                        <h2 style={{
                            fontFamily: "'Bebas Neue', sans-serif",
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            color: 'var(--text)',
                            marginBottom: '24px',
                            lineHeight: 1.1,
                        }}>
                            WHO I AM
                        </h2>

                        <p ref={bioRef} style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: '1rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.8,
                            marginBottom: '32px',
                        }}>
                            {portfolioData.personal.bio}
                        </p>

                        {/* Experience info */}
                        {exp && (
                            <div style={{
                                borderLeft: '2px solid var(--accent)',
                                paddingLeft: '20px',
                                marginBottom: '24px',
                            }}>
                                <div style={{
                                    fontFamily: "'Bebas Neue', sans-serif",
                                    fontSize: '1.4rem',
                                    color: 'var(--text)',
                                    marginBottom: '4px',
                                }}>{exp.role}</div>
                                <div style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--accent)',
                                    marginBottom: '8px',
                                    fontFamily: "'DM Sans', sans-serif",
                                }}>{exp.company} — {exp.duration}</div>
                                <p style={{
                                    fontSize: '0.9rem',
                                    color: 'var(--text-muted)',
                                    lineHeight: 1.6,
                                }}>{exp.description}</p>
                            </div>
                        )}

                        {/* Location */}
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: 'var(--text-dim)',
                            fontSize: '0.85rem',
                        }}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                            </svg>
                            {portfolioData.personal.location}
                        </div>
                    </div>

                    {/* Right: Avatar + Stats */}
                    <div className={`reveal ${inView ? 'visible' : ''}`}
                        style={{ transitionDelay: '0.2s', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '40px' }}>
                        {/* Avatar with rotating border */}
                        <div style={{
                            position: 'relative',
                            width: '200px',
                            height: '200px',
                        }}>
                            <div className="rotating-border"></div>
                            <div style={{
                                width: '100%',
                                height: '100%',
                                borderRadius: '50%',
                                background: 'var(--bg-card)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                overflow: 'hidden',
                                border: '2px solid var(--border)',
                            }}>
                                <span style={{
                                    fontFamily: "'Bebas Neue', sans-serif",
                                    fontSize: '4rem',
                                    color: 'var(--accent)',
                                    opacity: 0.4,
                                }}>
                                    {portfolioData.personal.name.split(' ').map(n => n[0]).join('')}
                                </span>
                            </div>
                        </div>

                        {/* GitHub Stats */}
                        {githubData && (
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 1fr 1fr',
                                gap: '24px',
                                width: '100%',
                            }}>
                                {[
                                    { label: 'Repos', value: githubData.public_repos },
                                    { label: 'Followers', value: githubData.followers },
                                    { label: 'Following', value: githubData.following },
                                ].map((stat, i) => (
                                    <div key={i} style={{ textAlign: 'center' }}>
                                        <div style={{
                                            fontFamily: "'Bebas Neue', sans-serif",
                                            fontSize: '2rem',
                                            color: 'var(--accent)',
                                        }}>{stat.value}</div>
                                        <div style={{
                                            fontSize: '0.65rem',
                                            color: 'var(--text-dim)',
                                            letterSpacing: '0.15em',
                                            textTransform: 'uppercase',
                                        }}>{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {githubData && (
                            <a
                                href={githubData.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    color: 'var(--text-muted)',
                                    fontSize: '0.8rem',
                                    textDecoration: 'none',
                                    letterSpacing: '0.1em',
                                    textTransform: 'uppercase',
                                    fontFamily: "'DM Sans', sans-serif",
                                    transition: 'color 0.3s',
                                }}
                                onMouseEnter={(e) => e.target.style.color = 'var(--accent)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
                            >
                                View GitHub Profile
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                                </svg>
                            </a>
                        )}
                    </div>
                </div>

                {/* Marquee Ticker */}
                <div style={{
                    marginTop: '80px',
                    overflow: 'hidden',
                    borderTop: '1px solid var(--border)',
                    borderBottom: '1px solid var(--border)',
                    padding: '20px 0',
                }}>
                    <div className="marquee-track">
                        {[...allSkills, ...allSkills].map((skill, i) => (
                            <span key={i} style={{
                                fontFamily: "'Bebas Neue', sans-serif",
                                fontSize: '1.4rem',
                                color: 'var(--text-dim)',
                                whiteSpace: 'nowrap',
                                letterSpacing: '0.05em',
                            }}>
                                {skill}
                                <span style={{ color: 'var(--accent)', margin: '0 12px' }}>◆</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .about-grid {
                        grid-template-columns: 1fr !important;
                        gap: 40px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;
