import { Code2, Database, Wrench } from "lucide-react";
import { motion } from "framer-motion";

const TechStack = () => {
  const technologies = {
    languages: ["Java", "Python", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],

    frameworks: [
      "NumPy",
      "Pandas",
      "Scikit-Learn",
      "Matplotlib",
      "Seaborn",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "TensorFlow",
      "Keras",
    ],

    tools: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Power BI",
      "Excel",
      "VS Code",
      "Jupyter Notebook",
      "Git & GitHub",
      "Docker",
      "AWS",
    ],
  };

  const sections = [
    {
      title: "Languages",
      icon: Code2,
      items: technologies.languages,
      gradient: "from-blue-500 to-blue-600",
    },
    {
      title: "Libraries / Frameworks",
      icon: Database,
      items: technologies.frameworks,
      gradient: "from-teal-500 to-teal-600",
    },
    {
      title: "Tools",
      icon: Wrench,
      items: technologies.tools,
      gradient: "from-cyan-500 to-cyan-600",
    },
  ];

  return (
    <motion.section
      id="tech"
      className="py-20 bg-primary-dark transition-colors duration-300"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Tech Stack
          </h2>
          <div className="w-20 h-1 bg-gradient-button mx-auto"></div>
        </motion.div>

        {/* Tech Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {sections.map((section, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-slate-700 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 * index }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Icon */}
              <div
                className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${section.gradient} mb-6`}
              >
                <section.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                {section.title}
              </h3>

              {/* Items */}
              <div className="space-y-3">
                {section.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-600 rounded-lg hover:bg-blue-50 dark:hover:bg-slate-500 transition-colors duration-300"
                  >
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-200 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TechStack;