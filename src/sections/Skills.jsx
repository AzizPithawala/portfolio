import React, { useEffect, useRef, useState, useCallback } from 'react';

const Skills = ({ portfolioData }) => {
    const sectionRef = useRef(null);
    const [inView, setInView] = useState(false);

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

    const categories = {
        Frontend: portfolioData.skills.primary.filter(s => s.category === 'frontend')
            .concat(portfolioData.skills.secondary.filter(s => s.category === 'frontend')),
        Backend: portfolioData.skills.primary.filter(s => s.category === 'backend')
            .concat(portfolioData.skills.secondary.filter(s => s.category === 'backend')),
        Database: portfolioData.skills.secondary.filter(s => s.category === 'database'),
        DevOps: portfolioData.skills.secondary.filter(s => s.category === 'devops'),
    };

    return (
        <section id="skills" ref={sectionRef} style={{ padding: '120px 0' }}>
            <div className="section">
                {/* Section label */}
                <div className={`reveal ${inView ? 'visible' : ''}`} style={{ marginBottom: '64px' }}>
                    <span style={{
                        fontSize: '0.7rem',
                        color: 'var(--accent)',
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        fontFamily: "'DM Sans', sans-serif",
                    }}>02 — Skills</span>
                    <h2 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        color: 'var(--text)',
                        marginTop: '12px',
                    }}>
                        TECHNOLOGIES & TOOLS
                    </h2>
                </div>

                {/* Category groups */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '48px',
                    marginBottom: '48px',
                }}>
                    {Object.entries(categories).map(([category, skills], catIdx) => (
                        <div key={category} className={`reveal ${inView ? 'visible' : ''}`}
                            style={{ transitionDelay: `${catIdx * 0.1}s` }}>
                            <h3 style={{
                                fontFamily: "'Bebas Neue', sans-serif",
                                fontSize: '1.3rem',
                                color: 'var(--accent)',
                                marginBottom: '20px',
                                letterSpacing: '0.1em',
                            }}>{category}</h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                                {skills.map((skill, idx) => (
                                    <span
                                        key={skill.name}
                                        className={`skill-tag ${inView ? 'visible' : ''}`}
                                        style={{
                                            animationDelay: `${catIdx * 0.15 + idx * 0.08}s`,
                                            padding: '10px 20px',
                                            background: 'var(--bg-card)',
                                            border: '1px solid var(--border)',
                                            color: 'var(--text)',
                                            fontSize: '0.85rem',
                                            fontFamily: "'DM Sans', sans-serif",
                                            transition: 'border-color 0.3s, color 0.3s, background 0.3s',
                                            cursor: 'none',
                                        }}
                                        onMouseEnter={(e) => {
                                            e.target.style.borderColor = 'var(--accent)';
                                            e.target.style.color = 'var(--accent)';
                                            e.target.style.background = 'var(--accent-dim)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.target.style.borderColor = 'var(--border)';
                                            e.target.style.color = 'var(--text)';
                                            e.target.style.background = 'var(--bg-card)';
                                        }}
                                    >
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional */}
                <div className={`reveal ${inView ? 'visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
                    <h3 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '1.3rem',
                        color: 'var(--text-dim)',
                        marginBottom: '20px',
                        letterSpacing: '0.1em',
                    }}>ADDITIONAL</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {portfolioData.skills.additional.map((skill, idx) => (
                            <span
                                key={skill}
                                className={`skill-tag ${inView ? 'visible' : ''}`}
                                style={{
                                    animationDelay: `${0.5 + idx * 0.05}s`,
                                    padding: '8px 16px',
                                    background: 'transparent',
                                    border: '1px solid var(--text-dim)',
                                    color: 'var(--text-dim)',
                                    fontSize: '0.78rem',
                                    fontFamily: "'DM Sans', sans-serif",
                                    transition: 'border-color 0.3s, color 0.3s',
                                    cursor: 'none',
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.borderColor = 'var(--accent)';
                                    e.target.style.color = 'var(--accent)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.borderColor = 'var(--text-dim)';
                                    e.target.style.color = 'var(--text-dim)';
                                }}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
