import React from 'react';

const Skills = ({ portfolioData }) => {
    return (
        <section id="skills" className="relative py-24 px-6 bg-black/20">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Skills & Technologies
                </h2>

                <div className="space-y-12">
                    <div>
                        <h3 className="text-2xl font-semibold mb-6 text-purple-300">Core Technologies</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {portfolioData.skills.primary.map((skill, idx) => (
                                <div key={idx} className="backdrop-blur-xl bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                                    <div className="flex justify-between mb-2">
                                        <span className="font-semibold text-white">{skill.name}</span>
                                        <span className="text-purple-400">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold mb-6 text-blue-300">Secondary Skills</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {portfolioData.skills.secondary.map((skill, idx) => (
                                <div key={idx} className="backdrop-blur-xl bg-white/5 rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all">
                                    <div className="flex justify-between mb-2">
                                        <span className="font-semibold text-white">{skill.name}</span>
                                        <span className="text-blue-400">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000 ease-out"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold mb-6 text-slate-300">Additional Technologies</h3>
                        <div className="flex flex-wrap gap-3">
                            {portfolioData.skills.additional.map((skill, idx) => (
                                <span key={idx} className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-slate-300 hover:bg-white/10 hover:border-purple-500/30 transition-all">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
