import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const Projects = () => {
  const projects = [
    {
      title: "Sales Insights – Data Analysis & Prediction",
      description:
        "Built a Python-based data analysis system to analyze sales data and generate insights. Used Matplotlib and Seaborn to visualize trends and patterns.",
      tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      gradient: "from-blue-500 to-blue-600",
    },
    {
      title: "AI Chatbot",
      description:
        "Developed a smart chatbot using React and Next.js that interacts with users using the OpenAI API. Designed a responsive UI and real-time messaging system.",
      tech: ["React", "Next.js", "OpenAI API"],
      gradient: "from-teal-500 to-teal-600",
    },
    {
      title: "Portfolio Website",
      description:
        "Created a modern, responsive portfolio website using React, TypeScript, and Tailwind CSS. Features smooth animations, dark mode, and interactive components.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      gradient: "from-purple-500 to-purple-600",
    },
    {
      title: "Machine Learning Model for Image Classification",
      description:
        "Implemented a CNN model using TensorFlow and Keras for image classification. Achieved high accuracy on the CIFAR-10 dataset with data augmentation techniques.",
      tech: ["Python", "TensorFlow", "Keras", "NumPy"],
      gradient: "from-green-500 to-green-600",
    },
    {
      title: "E-commerce Platform",
      description:
        "Developed a full-stack e-commerce website with user authentication, product catalog, shopping cart, and payment integration using Stripe.",
      tech: ["React", "Node.js", "MongoDB", "Stripe API"],
      gradient: "from-red-500 to-red-600",
    },
    {
      title: "Weather App",
      description:
        "Built a weather application that fetches real-time weather data from OpenWeatherMap API. Features location-based forecasts and beautiful UI.",
      tech: ["JavaScript", "HTML", "CSS", "OpenWeatherMap API"],
      gradient: "from-yellow-500 to-yellow-600",
    },
  ];

  return (
    <motion.section
      id="projects"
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
            Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-button mx-auto"></div>
        </motion.div>

        {/* Project Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-600 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 * index }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div
                className={`inline-flex px-4 py-2 rounded-lg bg-gradient-to-r ${project.gradient} mb-4`}
              >
                <ExternalLink className="w-5 h-5 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">
                  Technologies Used:
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium shadow-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="https://github.com/saurabh3114"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
              >
                <Github size={20} />
                View on GitHub
              </a>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Projects;