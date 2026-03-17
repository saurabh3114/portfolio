import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const Experience = () => {
    const experiences = [
        {
            title: 'Freelance Developer',
            company: 'Self-Employed',
            period: '2022 - Present',
            description: 'Worked on real-world projects including web apps, UI design, and frontend development using modern technologies.',
            technologies: ['React', 'JavaScript', 'CSS', 'HTML'],
        },
    ];

    return (
        <motion.section
            id="experience"
            className="py-20 bg-primary-dark transition-colors duration-300"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Experience
                    </h2>
                    <div className="w-20 h-1 bg-gradient-button mx-auto"></div>
                </motion.div>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className="bg-white/5 backdrop-blur-md border border-accent-blue/20 rounded-2xl p-8 hover:border-accent-blue/40 hover:bg-white/10 transition-all duration-300"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">
                                        {exp.title}
                                    </h3>
                                    <p className="text-lg text-accent-blue font-medium mb-2">
                                        {exp.company}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400 mt-2 md:mt-0">
                                    <Calendar size={18} />
                                    <span>{exp.period}</span>
                                </div>
                            </div>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                {exp.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {exp.technologies.map((tech, techIndex) => (
                                    <span
                                        key={techIndex}
                                        className="px-3 py-1 bg-accent-blue/20 border border-accent-blue/40 text-accent-blue rounded-full text-sm font-medium"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

export default Experience;