import { GraduationCap, Brain, Code, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const highlights = [
    { icon: GraduationCap, text: "BTech CSE Student" },
    { icon: Brain, text: "Passionate about Data Science & AI" },
    { icon: Code, text: "Strong problem-solving skills" },
    { icon: TrendingUp, text: "Experience with Python and Java" },
  ];

  return (
    <section
      id="about"
      className="py-20 bg-primary-dark transition-colors duration-300"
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
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-button mx-auto"></div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Text */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I am a Computer Science student at{" "}
              <span className="font-semibold text-accent-blue">
                Lovely Professional University
              </span>{" "}
              with a strong interest in Data Science, Machine Learning, and
              Software Development.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I enjoy solving real-world problems using data and building
              intelligent applications. I have experience working with Python,
              Java, and data analysis tools like NumPy, Pandas, and
              Scikit-Learn.
            </p>

            <p className="text-lg text-gray-300 leading-relaxed">
              I am constantly learning new technologies and improving my
              problem-solving skills through coding challenges and projects.
            </p>
          </motion.div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 backdrop-blur-md border border-accent-blue/20 rounded-xl hover:bg-white/10 hover:border-accent-blue/40 transition-all duration-300 transform hover:scale-105"
              >
                <item.icon className="w-12 h-12 text-accent-blue mb-4" />
                <p className="text-gray-200 font-medium">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;