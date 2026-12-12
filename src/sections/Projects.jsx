import React, { useState, useEffect, useRef, useCallback } from 'react';

const Projects = ({ portfolioData }) => {
    const [activeFilter, setActiveFilter] = useState('all');
    const sectionRef = useRef(null);
    const [inView, setInView] = useState(false);

    const observerCallback = useCallback((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) setInView(true);
        });
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(observerCallback, { threshold: 0.1 });
        const current = sectionRef.current;
        if (current) observer.observe(current);
        return () => { if (current) observer.unobserve(current); };
    }, [observerCallback]);

    const filteredProjects = activeFilter === 'all'
        ? portfolioData.projects
        : portfolioData.projects.filter(p => p.category === activeFilter);

    const projectCategories = ['all', ...new Set(portfolioData.projects.map(p => p.category))];

    // 3D tilt handler
    const handleTilt = (e, cardEl) => {
        if (!cardEl) return;
        const rect = cardEl.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        cardEl.querySelector('.tilt-card-inner').style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleTiltReset = (cardEl) => {
        if (!cardEl) return;
        cardEl.querySelector('.tilt-card-inner').style.transform =
            'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    };

    return (
        <section id="projects" ref={sectionRef} style={{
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
                    }}>03 — Work</span>
                    <h2 style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        color: 'var(--text)',
                        marginTop: '12px',
                    }}>
                        FEATURED PROJECTS
                    </h2>
                </div>

                {/* Filter */}
                <div className={`reveal ${inView ? 'visible' : ''}`} style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '48px',
                    transitionDelay: '0.1s',
                }}>
                    {projectCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            style={{
                                padding: '8px 20px',
                                background: activeFilter === category ? 'var(--accent)' : 'transparent',
                                color: activeFilter === category ? 'var(--bg)' : 'var(--text-muted)',
                                border: activeFilter === category ? '1px solid var(--accent)' : '1px solid var(--text-dim)',
                                fontFamily: "'DM Sans', sans-serif",
                                fontSize: '0.8rem',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                cursor: 'none',
                                transition: 'all 0.3s',
                            }}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Project Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                    gap: '24px',
                }}>
                    {filteredProjects.map((project, idx) => (
                        <div
                            key={idx}
                            className={`tilt-card stagger-child ${inView ? 'visible' : ''}`}
                            style={{
                                transitionDelay: `${0.15 + idx * 0.1}s`,
                            }}
                            onMouseMove={(e) => handleTilt(e, e.currentTarget)}
                            onMouseLeave={(e) => handleTiltReset(e.currentTarget)}
                        >
                            <div className="tilt-card-inner" style={{
                                background: 'var(--bg-card)',
                                border: '1px solid var(--border)',
                                padding: '32px',
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'border-color 0.3s',
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = 'rgba(245, 166, 35, 0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = 'var(--border)';
                                }}
                            >
                                {/* Header */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    marginBottom: '20px',
                                }}>
                                    <span style={{
                                        fontSize: '0.65rem',
                                        color: 'var(--text-dim)',
                                        letterSpacing: '0.15em',
                                        textTransform: 'uppercase',
                                        fontFamily: "'DM Sans', sans-serif",
                                    }}>{project.category}</span>
                                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                        <span style={{
                                            fontSize: '0.65rem',
                                            padding: '3px 10px',
                                            color: project.status === 'Live' ? '#22c55e' : 'var(--accent)',
                                            border: `1px solid ${project.status === 'Live' ? 'rgba(34,197,94,0.3)' : 'rgba(245,166,35,0.3)'}`,
                                            letterSpacing: '0.1em',
                                            textTransform: 'uppercase',
                                        }}>{project.status}</span>
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 style={{
                                    fontFamily: "'Bebas Neue', sans-serif",
                                    fontSize: '1.8rem',
                                    color: 'var(--text)',
                                    marginBottom: '12px',
                                    lineHeight: 1.1,
                                    letterSpacing: '0.02em',
                                }}>
                                    {project.title}
                                </h3>

                                {/* Description */}
                                <p style={{
                                    fontSize: '0.85rem',
                                    color: 'var(--text-muted)',
                                    lineHeight: 1.7,
                                    marginBottom: '24px',
                                    flex: 1,
                                }}>
                                    {project.description}
                                </p>

                                {/* Tech tags */}
                                <div style={{
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: '6px',
                                    marginBottom: '20px',
                                }}>
                                    {project.technologies.map((tech, i) => (
                                        <span key={i} style={{
                                            padding: '4px 10px',
                                            fontSize: '0.7rem',
                                            color: 'var(--text-dim)',
                                            border: '1px solid rgba(255,255,255,0.04)',
                                            background: 'rgba(255,255,255,0.02)',
                                            letterSpacing: '0.05em',
                                        }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Year + Links */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    borderTop: '1px solid var(--border)',
                                    paddingTop: '16px',
                                }}>
                                    <span style={{
                                        fontFamily: "'Bebas Neue', sans-serif",
                                        fontSize: '1rem',
                                        color: 'var(--text-dim)',
                                    }}>{project.year}</span>
                                    <div style={{ display: 'flex', gap: '16px' }}>
                                        <button style={{
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--text-dim)',
                                            cursor: 'none',
                                            padding: '4px',
                                            transition: 'color 0.3s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            fontSize: '0.7rem',
                                            letterSpacing: '0.1em',
                                            textTransform: 'uppercase',
                                            fontFamily: "'DM Sans', sans-serif",
                                        }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                                            </svg>
                                            Code
                                        </button>
                                        <button style={{
                                            background: 'none',
                                            border: 'none',
                                            color: 'var(--text-dim)',
                                            cursor: 'none',
                                            padding: '4px',
                                            transition: 'color 0.3s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '6px',
                                            fontSize: '0.7rem',
                                            letterSpacing: '0.1em',
                                            textTransform: 'uppercase',
                                            fontFamily: "'DM Sans', sans-serif",
                                        }}
                                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}
                                        >
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                                            </svg>
                                            Demo
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    #projects .section > div:last-child {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Projects;
