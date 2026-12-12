import React, { useState } from 'react';
import { Github, ExternalLink } from 'lucide-react';

const Projects = ({ portfolioData }) => {
    const [activeFilter, setActiveFilter] = useState('all');

    const filterProjects = (category) => {
        setActiveFilter(category);
    };

    const filteredProjects = activeFilter === 'all'
        ? portfolioData.projects
        : portfolioData.projects.filter(p => p.category === activeFilter);

    const projectCategories = ['all', ...new Set(portfolioData.projects.map(p => p.category))];

    return (
        <section id="projects" className="relative py-24 px-6 bg-black/20">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-5xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Featured Projects
                </h2>

                <p className="text-center text-slate-300 mb-12 max-w-2xl mx-auto">
                    A showcase of my work spanning full-stack development, AI integration, mobile apps, and DevOps automation
                </p>

                {/* Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-12">
                    {projectCategories.map((category) => (
                        <button
                            key={category}
                            onClick={() => filterProjects(category)}
                            className={`px-6 py-2 rounded-lg font-medium transition-all ${activeFilter === category
                                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                                    : 'bg-white/5 border border-white/10 hover:bg-white/10'
                                }`}
                        >
                            {category.charAt(0).toUpperCase() + category.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project, idx) => (
                        <div key={idx} className={`group backdrop-blur-xl bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-300 ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                            <div className="flex justify-between items-start mb-4">
                                <div className="text-4xl">{project.image}</div>
                                <div className="flex gap-2">
                                    <span className={`px-3 py-1 rounded-full text-xs ${project.status === 'Live'
                                            ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                                            : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                                        }`}>
                                        {project.status}
                                    </span>
                                    {project.featured && (
                                        <span className="px-3 py-1 rounded-full text-xs bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                            Featured
                                        </span>
                                    )}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-300 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-sm text-slate-400 mb-3">{project.description}</p>

                            <div className="mb-4">
                                <p className="text-xs font-semibold text-purple-300 mb-2">Key Features:</p>
                                <ul className="text-xs text-slate-300 space-y-1">
                                    {project.features.slice(0, 3).map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <span className="text-purple-400 mt-0.5">•</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.technologies.slice(0, 4).map((tech, i) => (
                                    <span key={i} className="px-2 py-1 bg-white/5 rounded text-xs text-slate-300">
                                        {tech}
                                    </span>
                                ))}
                                {project.technologies.length > 4 && (
                                    <span className="px-2 py-1 bg-white/5 rounded text-xs text-slate-400">
                                        +{project.technologies.length - 4}
                                    </span>
                                )}
                            </div>

                            {project.stats && (
                                <div className="flex gap-4 mb-4 text-xs text-slate-400">
                                    {Object.entries(project.stats).map(([key, value]) => (
                                        <div key={key}>
                                            <span className="font-semibold text-purple-400">{value}</span> {key}
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="flex gap-2">
                                <button className="flex-1 py-2 px-4 bg-purple-500/20 border border-purple-500/30 rounded-lg text-sm hover:bg-purple-500/30 transition-all flex items-center justify-center gap-2 group">
                                    <Github size={16} className="group-hover:rotate-12 transition-transform" />
                                    Code
                                </button>
                                <button className="flex-1 py-2 px-4 bg-blue-500/20 border border-blue-500/30 rounded-lg text-sm hover:bg-blue-500/30 transition-all flex items-center justify-center gap-2 group">
                                    <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    Demo
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
