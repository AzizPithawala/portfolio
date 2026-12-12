import React, { useEffect, useRef } from 'react';

const Hero = ({ portfolioData, githubData, scrollToSection }) => {
    const canvasRef = useRef(null);
    const particleSystemRef = useRef(null);

    useEffect(() => {
        const THREE = window.THREE;
        if (!THREE) return;

        // Detect mobile/touch
        const isMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (isMobile || prefersReduced) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Particles
        const particleCount = 2000;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const velocities = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 5 + Math.random() * 10;

            positions[i3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i3 + 1] = (Math.random() - 0.5) * 8;
            positions[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);

            velocities[i3] = (Math.random() - 0.5) * 0.002;
            velocities[i3 + 1] = (Math.random() - 0.5) * 0.002;
            velocities[i3 + 2] = (Math.random() - 0.5) * 0.002;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            color: 0xF5A623,
            size: 2,
            transparent: true,
            opacity: 0.35,
            sizeAttenuation: true,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);
        particleSystemRef.current = particles;

        camera.position.z = 8;

        const mouse = { x: 0, y: 0 };
        const targetRotation = { x: 0, y: 0 };

        const onMouseMove = (e) => {
            mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });

        let animationId;
        const clock = new THREE.Clock();

        const animate = () => {
            animationId = requestAnimationFrame(animate);
            const elapsed = clock.getElapsedTime();

            // Idle rotation
            targetRotation.x = mouse.y * 0.3 + elapsed * 0.05;
            targetRotation.y = mouse.x * 0.3 + elapsed * 0.08;

            particles.rotation.x += (targetRotation.x - particles.rotation.x) * 0.02;
            particles.rotation.y += (targetRotation.y - particles.rotation.y) * 0.02;

            // Subtle wave
            const pos = geometry.attributes.position.array;
            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                pos[i3 + 1] += Math.sin(elapsed * 0.5 + pos[i3] * 0.5) * 0.001;
                pos[i3] += velocities[i3];
                pos[i3 + 1] += velocities[i3 + 1];
                pos[i3 + 2] += velocities[i3 + 2];
            }
            geometry.attributes.position.needsUpdate = true;

            renderer.render(scene, camera);
        };

        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', handleResize);
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <section
            id="home"
            style={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
            }}
        >
            {/* Three.js Canvas */}
            <canvas ref={canvasRef} id="hero-canvas"></canvas>

            {/* Radial vignette so text stays readable over particles */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at center, rgba(5,5,5,0.75) 0%, rgba(5,5,5,0.3) 55%, transparent 80%)',
                zIndex: 1,
                pointerEvents: 'none',
            }}></div>

            {/* Content */}
            <div className="hero-content" style={{
                position: 'relative',
                zIndex: 2,
                textAlign: 'center',
                padding: '0 24px',
                maxWidth: '900px',
            }}>
                {/* Role badge */}
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '6px 16px',
                    border: '1px solid var(--text-dim)',
                    borderRadius: '2px',
                    marginBottom: '32px',
                    fontSize: '0.75rem',
                    fontFamily: "'DM Sans', sans-serif",
                    color: 'var(--text-muted)',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                }}>
                    <span style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: 'var(--accent)',
                        display: 'inline-block',
                    }}></span>
                    {portfolioData.personal.currentRole} @ {portfolioData.personal.company}
                </div>

                {/* Name */}
                <h1 style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: 'clamp(4rem, 12vw, 10rem)',
                    color: 'var(--text)',
                    lineHeight: 0.9,
                    marginBottom: '16px',
                    letterSpacing: '0.02em',
                }}>
                    {portfolioData.personal.name}
                </h1>

                {/* Subtitle */}
                <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
                    color: 'var(--text-muted)',
                    marginBottom: '48px',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: 1.6,
                }}>
                    {portfolioData.personal.subtitle}
                </p>

                {/* Stats */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '48px',
                    marginBottom: '48px',
                    flexWrap: 'wrap',
                }}>
                    {[
                        { label: 'Years Exp.', value: portfolioData.personal.yearsOfExperience },
                        { label: 'Projects', value: portfolioData.personal.projectsCompleted },
                        { label: 'Repositories', value: githubData?.public_repos || '—' },
                    ].map((stat, i) => (
                        <div key={i} style={{ textAlign: 'center' }}>
                            <div style={{
                                fontFamily: "'Bebas Neue', sans-serif",
                                fontSize: '2.5rem',
                                color: 'var(--accent)',
                                lineHeight: 1,
                            }}>{stat.value}</div>
                            <div style={{
                                fontSize: '0.7rem',
                                color: 'var(--text-dim)',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                marginTop: '4px',
                            }}>{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* CTAs */}
                <div style={{
                    display: 'flex',
                    gap: '16px',
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                }}>
                    <button
                        onClick={() => scrollToSection('projects')}
                        style={{
                            padding: '14px 40px',
                            background: 'var(--accent)',
                            color: 'var(--bg)',
                            border: 'none',
                            fontFamily: "'Bebas Neue', sans-serif",
                            fontSize: '1.1rem',
                            letterSpacing: '0.12em',
                            cursor: 'none',
                            transition: 'transform 0.3s, box-shadow 0.3s',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'scale(1.03)';
                            e.target.style.boxShadow = '0 0 30px rgba(245,166,35,0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'scale(1)';
                            e.target.style.boxShadow = 'none';
                        }}
                    >
                        VIEW MY WORK
                    </button>
                    <button
                        onClick={() => scrollToSection('contact')}
                        style={{
                            padding: '14px 40px',
                            background: 'transparent',
                            color: 'var(--text)',
                            border: '1px solid var(--text-dim)',
                            fontFamily: "'Bebas Neue', sans-serif",
                            fontSize: '1.1rem',
                            letterSpacing: '0.12em',
                            cursor: 'none',
                            transition: 'border-color 0.3s, color 0.3s',
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.borderColor = 'var(--accent)';
                            e.target.style.color = 'var(--accent)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.borderColor = 'var(--text-dim)';
                            e.target.style.color = 'var(--text)';
                        }}
                    >
                        GET IN TOUCH
                    </button>
                </div>

                {/* Scroll indicator */}
                <div style={{
                    position: 'absolute',
                    bottom: '40px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                }}>
                    <button
                        onClick={() => scrollToSection('about')}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'none',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '8px',
                        }}
                    >
                        <span style={{
                            fontSize: '0.65rem',
                            color: 'var(--text-dim)',
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                        }}>Scroll</span>
                        <div style={{
                            width: '1px',
                            height: '40px',
                            background: 'linear-gradient(to bottom, var(--text-dim), transparent)',
                        }}></div>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
