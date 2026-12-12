import React from 'react';
import { Briefcase, ChevronDown } from 'lucide-react';

const Hero = ({ portfolioData, githubData, scrollToSection }) => {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
            <div className="max-w-6xl mx-auto text-center z-10">
                <div className="mb-8 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 backdrop-blur-sm">
                    <Briefcase size={16} className="text-purple-300" />
                    <span className="text-purple-300 text-sm font-medium">
                        {portfolioData.personal.currentRole} @ {portfolioData.personal.company}
                    </span>
                </div>

                <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                    {portfolioData.personal.name}
                </h1>

                <p className="text-3xl md:text-4xl text-purple-300 mb-4 font-semibold">
                    {portfolioData.personal.title}
                </p>

                <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
                    {portfolioData.personal.subtitle}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
                    <div className="backdrop-blur-xl bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                        <div className="text-3xl font-bold text-purple-400">{portfolioData.personal.yearsOfExperience}</div>
                        <div className="text-sm text-slate-400">Years Experience</div>
                    </div>
                    <div className="backdrop-blur-xl bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                        <div className="text-3xl font-bold text-blue-400">{portfolioData.personal.projectsCompleted}</div>
                        <div className="text-sm text-slate-400">Projects Built</div>
                    </div>
                    <div className="backdrop-blur-xl bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                        <div className="text-3xl font-bold text-pink-400">{githubData?.public_repos || '...'}</div>
                        <div className="text-sm text-slate-400">GitHub Repos</div>
                    </div>
                </div>

                <div className="flex gap-4 justify-center mb-12">
                    <button onClick={() => scrollToSection('projects')} className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 font-semibold">
                        View My Work
                    </button>
                    <button onClick={() => scrollToSection('contact')} className="px-8 py-4 border border-purple-500/50 rounded-lg hover:bg-purple-500/20 transition-all backdrop-blur-sm font-semibold">
                        Get In Touch
                    </button>
                </div>

                <button onClick={() => scrollToSection('about')} className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <ChevronDown size={32} className="text-purple-400" />
                </button>
            </div>
        </section>
    );
};

export default Hero;
