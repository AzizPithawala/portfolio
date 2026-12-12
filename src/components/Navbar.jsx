import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const Navbar = ({ portfolioData, scrollToSection }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/50 border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    {portfolioData.personal.name.split(' ').map(n => n[0]).join('')}
                </h1>
                <div className="hidden md:flex gap-8">
                    {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                        <button
                            key={item}
                            onClick={() => scrollToSection(item.toLowerCase())}
                            className="text-sm hover:text-purple-400 transition-colors relative group"
                        >
                            {item}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-400 group-hover:w-full transition-all duration-300"></span>
                        </button>
                    ))}
                </div>
                <div className="flex gap-4">
                    <a href={`https://github.com/${portfolioData.personal.github}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all">
                        <Github size={20} />
                    </a>
                    <a href={`https://linkedin.com/in/${portfolioData.personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all">
                        <Linkedin size={20} />
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
