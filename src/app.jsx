import React, { useState, useEffect, useRef, useCallback } from 'react';
import { portfolioData } from './data/portfolio';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

const Portfolio = () => {
    const [loading, setLoading] = useState(true);
    const [githubData, setGithubData] = useState(null);
    const cursorDotRef = useRef(null);
    const cursorRingRef = useRef(null);
    const mousePos = useRef({ x: 0, y: 0 });
    const ringPos = useRef({ x: 0, y: 0 });
    const isTouchDevice = useRef(false);

    // Fetch GitHub data
    useEffect(() => {
        const fetchGitHubData = async () => {
            try {
                const response = await fetch(`https://api.github.com/users/${portfolioData.personal.github}`);
                const data = await response.json();
                setGithubData(data);
            } catch (error) {
                console.error('Error fetching GitHub data:', error);
            }
        };
        fetchGitHubData();
    }, []);

    // Custom cursor
    useEffect(() => {
        isTouchDevice.current = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        if (isTouchDevice.current) return;

        const dot = cursorDotRef.current;
        const ring = cursorRingRef.current;
        if (!dot || !ring) return;

        const onMouseMove = (e) => {
            mousePos.current = { x: e.clientX, y: e.clientY };
            dot.style.left = e.clientX + 'px';
            dot.style.top = e.clientY + 'px';
        };

        let animId;
        const lerp = (start, end, factor) => start + (end - start) * factor;

        const animateRing = () => {
            ringPos.current.x = lerp(ringPos.current.x, mousePos.current.x, 0.15);
            ringPos.current.y = lerp(ringPos.current.y, mousePos.current.y, 0.15);
            ring.style.left = ringPos.current.x + 'px';
            ring.style.top = ringPos.current.y + 'px';
            animId = requestAnimationFrame(animateRing);
        };

        const onMouseOver = (e) => {
            const target = e.target.closest('a, button, .tilt-card, input, textarea, .nav-link');
            if (target) {
                ring.classList.add('expanded');
            }
        };

        const onMouseOut = (e) => {
            const target = e.target.closest('a, button, .tilt-card, input, textarea, .nav-link');
            if (target) {
                ring.classList.remove('expanded');
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseover', onMouseOver);
        document.addEventListener('mouseout', onMouseOut);
        animId = requestAnimationFrame(animateRing);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseout', onMouseOut);
            cancelAnimationFrame(animId);
        };
    }, []);

    // GSAP load animation
    const runLoadAnimation = useCallback(() => {
        const gsap = window.gsap;
        if (!gsap) {
            setLoading(false);
            return;
        }

        const tl = gsap.timeline({
            onComplete: () => setLoading(false)
        });

        tl.to('.load-line', {
            width: '80%',
            duration: 0.6,
            ease: 'power2.inOut',
            left: '10%'
        })
            .to('.load-name-top', {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: 'power3.out'
            }, 0.4)
            .to('.load-name-bottom', {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: 'power3.out'
            }, 0.5)
            .to('.load-tagline', {
                opacity: 1,
                x: 0,
                duration: 0.6,
                ease: 'power2.out'
            }, 1.0)
            .to('.load-screen', {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.inOut'
            }, 1.8)
            .fromTo('.navbar-container',
                { y: -60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
                2.0
            )
            .fromTo('.hero-content > *',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
                2.0
            );
    }, []);

    useEffect(() => {
        // Small delay to ensure DOM is ready
        const timer = setTimeout(runLoadAnimation, 100);
        return () => clearTimeout(timer);
    }, [runLoadAnimation]);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            {/* Load Screen */}
            {loading && (
                <div className="load-screen">
                    <div className="load-line"></div>
                    <div className="load-name-top">AZIZ</div>
                    <div className="load-name-bottom">PITHAWALA</div>
                    <div className="load-tagline">Full-Stack Developer</div>
                </div>
            )}

            {/* Custom Cursor */}
            <div ref={cursorDotRef} className="cursor-dot"></div>
            <div ref={cursorRingRef} className="cursor-ring"></div>

            {/* Grain Overlay */}
            <div className="grain-overlay"></div>

            {/* Main Content */}
            <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
                <Navbar portfolioData={portfolioData} scrollToSection={scrollToSection} />
                <Hero portfolioData={portfolioData} githubData={githubData} scrollToSection={scrollToSection} />
                <About portfolioData={portfolioData} githubData={githubData} />
                <Skills portfolioData={portfolioData} />
                <Projects portfolioData={portfolioData} />
                <Contact portfolioData={portfolioData} />
                <Footer portfolioData={portfolioData} />
            </div>
        </>
    );
};

export default Portfolio;