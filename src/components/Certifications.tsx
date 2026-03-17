import { Award, Calendar, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const Certifications = () => {
  const certifications = [
    {
      title: 'Java Programming',
      issuer: 'NeoColab',
      year: '2025',
      color: 'from-accent-blue to-accent-indigo',
      certificateLink: '/certificates/java-programming.jpg',
    },
    {
      title: 'Data Structures & Algorithms',
      issuer: 'NeoColab',
      year: '2024',
      color: 'from-accent-indigo to-accent-purple',
      certificateLink: '/certificates/dsa.jpg',
    },
    {
      title: 'Responsive Web Design',
      issuer: 'freeCodeCamp',
      year: '2023',
      color: 'from-accent-purple to-accent-violet',
      certificateLink: '/certificates/responsive-web-design.jpg',
    },
  ];

  return (
    <motion.section
      className="py-20 bg-primary-dark transition-colors duration-300"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-button mx-auto"></div>
        </div>

        <motion.div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.a
              key={index}
              href={cert.certificateLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 backdrop-blur-md border border-accent-blue/20 rounded-2xl p-8 hover:border-accent-blue/40 hover:bg-white/10 transition-all duration-300 cursor-pointer no-underline text-inherit"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${cert.color} mb-6 group-hover:shadow-lg group-hover:shadow-accent-blue/30 transition-all duration-300`}>
                <Award className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent-blue transition-colors duration-300">
                {cert.title}
              </h3>
              <p className="text-lg text-gray-300 mb-4 font-medium">
                {cert.issuer}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-gray-400">
                  <Calendar size={18} />
                  <span>{cert.year}</span>
                </div>
                <div className="p-2 bg-accent-blue/10 rounded-lg group-hover:bg-accent-blue/20 transition-all duration-300 opacity-0 group-hover:opacity-100 transform group-hover:scale-100 scale-75">
                  <ExternalLink size={18} className="text-accent-blue" />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Certifications;
