import React from 'react';
import { Mail, Github, Linkedin } from 'lucide-react';

const Contact = ({ portfolioData }) => {
    return (
        <section id="contact" className="relative py-24 px-6 bg-black/20">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Let's Build Something Amazing
                </h2>
                <p className="text-lg text-slate-300 mb-12 max-w-2xl mx-auto">
                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Let's connect!
                </p>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <a href={`mailto:${portfolioData.personal.email}`} className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all group">
                        <Mail className="text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" size={32} />
                        <h3 className="text-lg font-semibold mb-2">Email</h3>
                        <p className="text-sm text-slate-400">{portfolioData.personal.email}</p>
                    </a>

                    <a href={`https://github.com/${portfolioData.personal.github}`} target="_blank" rel="noopener noreferrer" className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all group">
                        <Github className="text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" size={32} />
                        <h3 className="text-lg font-semibold mb-2">GitHub</h3>
                        <p className="text-sm text-slate-400">@{portfolioData.personal.github}</p>
                    </a>

                    <a href={`https://linkedin.com/in/${portfolioData.personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all group">
                        <Linkedin className="text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" size={32} />
                        <h3 className="text-lg font-semibold mb-2">LinkedIn</h3>
                        <p className="text-sm text-slate-400">{portfolioData.personal.linkedin}</p>
                    </a>
                </div>

                <div className="backdrop-blur-xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl p-8 border border-purple-500/30">
                    <h3 className="text-2xl font-bold mb-4">Quick Connect</h3>
                    <p className="text-slate-300 mb-6">
                        Prefer a direct conversation? Click below to send me an email and I'll get back to you within 24 hours.
                    </p>
                    <a href={`mailto:${portfolioData.personal.email}`} className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all transform hover:scale-105 font-semibold">
                        Send Email
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
