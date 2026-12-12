import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = ({ portfolioData }) => {
    return (
        <footer className="relative py-8 px-6 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-slate-400 text-sm">
                        © 2025 {portfolioData.personal.name}. Built with React & Tailwind CSS.
                    </div>
                    <div className="flex gap-6">
                        <a href={`https://github.com/${portfolioData.personal.github}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-purple-400 transition-colors">
                            <Github size={20} />
                        </a>
                        <a href={`https://linkedin.com/in/${portfolioData.personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-purple-400 transition-colors">
                            <Linkedin size={20} />
                        </a>
                        <a href={`mailto:${portfolioData.personal.email}`} className="text-slate-400 hover:text-purple-400 transition-colors">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
