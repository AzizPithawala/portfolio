import React from 'react';

const Footer = ({ portfolioData }) => {
    return (
        <footer style={{
            padding: '40px 24px',
            borderTop: '1px solid var(--border)',
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px',
            }}>
                <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-dim)',
                    fontFamily: "'DM Sans', sans-serif",
                }}>
                    © {new Date().getFullYear()} {portfolioData.personal.name}
                </div>

                <div style={{ display: 'flex', gap: '24px' }}>
                    {/* GitHub */}
                    <a
                        href={`https://github.com/${portfolioData.personal.github}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-lift"
                        style={{ color: 'var(--text-dim)', textDecoration: 'none' }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                        </svg>
                    </a>

                    {/* LinkedIn */}
                    <a
                        href={`https://linkedin.com/in/${portfolioData.personal.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-lift"
                        style={{ color: 'var(--text-dim)', textDecoration: 'none' }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect x="2" y="9" width="4" height="12" />
                            <circle cx="4" cy="4" r="2" />
                        </svg>
                    </a>

                    {/* Email */}
                    <a
                        href={`mailto:${portfolioData.personal.email}`}
                        className="social-lift"
                        style={{ color: 'var(--text-dim)', textDecoration: 'none' }}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="M22 4L12 13L2 4" />
                        </svg>
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
