import React from 'react';

const Achievements = ({ portfolioData }) => {
    return (
        <section id="achievements" className="relative py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                    Achievements & Milestones
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {portfolioData.achievements.map((achievement, idx) => (
                        <div key={idx} className="backdrop-blur-xl bg-white/5 rounded-2xl p-6 border border-white/10 hover:bg-white/10 hover:border-purple-500/30 transition-all text-center group">
                            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{achievement.icon}</div>
                            <h3 className="text-xl font-bold mb-2 text-purple-300">{achievement.title}</h3>
                            <p className="text-sm text-slate-300 mb-3">{achievement.description}</p>
                            <div className="inline-block px-3 py-1 bg-purple-500/20 rounded-full text-xs text-purple-300">
                                {achievement.date}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Achievements;
