import React, { useState, useEffect, useRef } from 'react';

const Navbar = ({ portfolioData, scrollToSection }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const navRef = useRef(null);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 80);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navItems = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

    const handleNav = (item) => {
        scrollToSection(item.toLowerCase());
        setMobileOpen(false);
    };

    return (
        <nav
            ref={navRef}
            className="navbar-container"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: '0 24px',
                transition: 'background 0.4s, backdrop-filter 0.4s',
                background: scrolled ? 'rgba(5, 5, 5, 0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
            }}
        >
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px 0',
            }}>
                {/* Logo */}
                <button
                    onClick={() => scrollToSection('home')}
                    style={{
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '1.8rem',
                        color: 'var(--accent)',
                        background: 'none',
                        border: 'none',
                        cursor: 'none',
                        letterSpacing: '0.05em',
                    }}
                >
                    {portfolioData.personal.name.split(' ').map(n => n[0]).join('')}
                </button>

                {/* Desktop Nav */}
                <div style={{ display: 'flex', gap: '32px' }}
                    className="hidden md:flex"
                >
                    {navItems.map((item) => (
                        <button
                            key={item}
                            onClick={() => handleNav(item)}
                            className="nav-link"
                            style={{
                                background: 'none',
                                border: 'none',
                                fontSize: '0.85rem',
                                fontFamily: "'DM Sans', sans-serif",
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                cursor: 'none',
                                padding: '4px 0',
                            }}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'none',
                        padding: '8px',
                    }}
                    aria-label="Toggle menu"
                >
                    <div style={{
                        width: '24px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: mobileOpen ? '0' : '6px',
                        transition: 'gap 0.3s',
                    }}>
                        <span style={{
                            display: 'block',
                            height: '1.5px',
                            background: 'var(--text)',
                            transition: 'transform 0.3s',
                            transform: mobileOpen ? 'rotate(45deg) translateY(1px)' : 'none',
                        }}></span>
                        <span style={{
                            display: 'block',
                            height: '1.5px',
                            background: 'var(--text)',
                            transition: 'opacity 0.3s',
                            opacity: mobileOpen ? 0 : 1,
                        }}></span>
                        <span style={{
                            display: 'block',
                            height: '1.5px',
                            background: 'var(--text)',
                            transition: 'transform 0.3s',
                            transform: mobileOpen ? 'rotate(-45deg) translateY(-1px)' : 'none',
                        }}></span>
                    </div>
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    background: 'rgba(5, 5, 5, 0.95)',
                    backdropFilter: 'blur(20px)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                }}>
                    {navItems.map((item) => (
                        <button
                            key={item}
                            onClick={() => handleNav(item)}
                            className="nav-link"
                            style={{
                                background: 'none',
                                border: 'none',
                                fontSize: '1rem',
                                fontFamily: "'DM Sans', sans-serif",
                                letterSpacing: '0.08em',
                                textTransform: 'uppercase',
                                cursor: 'none',
                                textAlign: 'left',
                                padding: '8px 0',
                                color: 'var(--text-muted)',
                            }}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
