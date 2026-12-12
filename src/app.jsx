import React, { useState, useEffect } from 'react';
import { portfolioData } from './data/portfolio';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';

const Portfolio = () => {
    const [githubData, setGithubData] = useState(null);
    // eslint-disable-next-line
    const [loading, setLoading] = useState(true);

    // Fetch GitHub data
    useEffect(() => {
        const fetchGitHubData = async () => {
            try {
                const response = await fetch(`https://api.github.com/users/${portfolioData.personal.github}`);
                const data = await response.json();
                setGithubData(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching GitHub data:', error);
                setLoading(false);
            }
        };

        fetchGitHubData();
    }, []);

    const scrollToSection = (id) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-x-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <Navbar portfolioData={portfolioData} scrollToSection={scrollToSection} />

            <Hero portfolioData={portfolioData} githubData={githubData} scrollToSection={scrollToSection} />

            <About portfolioData={portfolioData} githubData={githubData} />

            <Skills portfolioData={portfolioData} />

            <Experience portfolioData={portfolioData} />

            <Projects portfolioData={portfolioData} />

            <Achievements portfolioData={portfolioData} />

            <Contact portfolioData={portfolioData} />

            <Footer portfolioData={portfolioData} />
        </div>
    );
};

export default Portfolio;