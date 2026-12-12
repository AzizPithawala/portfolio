import React from 'react';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';

const Experience = ({ portfolioData }) => {
    return (
        <section id="experience" className="relative py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Experience & Education
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Experience */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <Briefcase className="text-purple-400" />
                            Work Experience
                        </h3>
                        {portfolioData.experience.map((exp, idx) => (
                            <div key={idx} className="backdrop-blur-xl bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all mb-4">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="text-xl font-bold text-purple-300">{exp.role}</h4>
                                    <span className="px-3 py-1 bg-purple-500/20 rounded-full text-xs text-purple-300">{exp.type}</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-300 mb-2">
                                    <span className="font-semibold">{exp.company}</span>
                                    <span>•</span>
                                    <span className="text-sm">{exp.location}</span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                                    <Calendar size={14} />
                                    <span>{exp.duration}</span>
                                </div>
                                <p className="text-slate-300 mb-4">{exp.description}</p>
                                <div className="mb-3">
                                    <p className="text-sm font-semibold text-purple-300 mb-2">Key Highlights:</p>
                                    <ul className="space-y-1">
                                        {exp.highlights.map((highlight, i) => (
                                            <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                                                <span className="text-purple-400 mt-1">•</span>
                                                <span>{highlight}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech, i) => (
                                        <span key={i} className="px-2 py-1 bg-white/5 rounded text-xs text-slate-300">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Education */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                            <GraduationCap className="text-blue-400" />
                            Education
                        </h3>
                        {portfolioData.education.map((edu, idx) => (
                            <div key={idx} className="backdrop-blur-xl bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all mb-4">
                                <h4 className="text-xl font-semibold text-blue-300 mb-1">{edu.degree}</h4>
                                <p className="text-slate-300 mb-1">{edu.institution}</p>
                                <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                                    <Calendar size={14} />
                                    <span>{edu.duration}</span>
                                    <span>•</span>
                                    <span>{edu.location}</span>
                                </div>
                                <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-sm text-blue-300">
                                    {edu.grade}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
