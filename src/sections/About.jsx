import React from 'react';
import { Code2, MapPin, Github, ExternalLink } from 'lucide-react';

const About = ({ portfolioData, githubData }) => {
    return (
        <section id="about" className="relative py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    About Me
                </h2>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all">
                        <div className="flex items-center gap-3 mb-4">
                            <Code2 className="text-purple-400" size={28} />
                            <h3 className="text-2xl font-bold">Who I Am</h3>
                        </div>
                        <p className="text-lg text-slate-300 leading-relaxed">
                            {portfolioData.personal.bio}
                        </p>
                        <div className="mt-6 flex items-center gap-2 text-slate-400">
                            <MapPin size={16} />
                            <span>{portfolioData.personal.location}</span>
                        </div>
                    </div>

                    {githubData && (
                        <div className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all">
                            <div className="flex items-center gap-3 mb-4">
                                <Github className="text-purple-400" size={28} />
                                <h3 className="text-2xl font-bold">GitHub Stats</h3>
                            </div>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-300">Public Repositories</span>
                                    <span className="text-2xl font-bold text-purple-400">{githubData.public_repos}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-300">Followers</span>
                                    <span className="text-2xl font-bold text-blue-400">{githubData.followers}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-slate-300">Following</span>
                                    <span className="text-2xl font-bold text-pink-400">{githubData.following}</span>
                                </div>
                                <a href={githubData.html_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 mt-4">
                                    <span>View GitHub Profile</span>
                                    <ExternalLink size={16} />
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default About;
