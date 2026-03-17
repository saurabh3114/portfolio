import { BarChart3, Brain, PieChart, Lightbulb, Package, Globe, Users } from 'lucide-react';

const Competencies = () => {
  const competencies = [
    {
      icon: BarChart3,
      title: 'Data Analysis',
      description: 'Analyzing and interpreting complex datasets',
    },
    {
      icon: Brain,
      title: 'Machine Learning Basics',
      description: 'Building predictive models and algorithms',
    },
    {
      icon: PieChart,
      title: 'Data Visualization',
      description: 'Creating insightful visual representations',
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Solving complex computational challenges',
    },
    {
      icon: Package,
      title: 'Object Oriented Programming',
      description: 'Designing scalable software solutions',
    },
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Building modern web applications',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Working effectively in team environments',
    },
  ];

  return (
    <section className="py-20 bg-primary-dark transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Competencies
          </h2>
          <div className="w-20 h-1 bg-gradient-button mx-auto"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {competencies.map((competency, index) => (
            <div
              key={index}
              className="group p-6 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-slate-700 dark:to-slate-600 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover:from-blue-100 hover:to-teal-100 dark:hover:from-slate-600 dark:hover:to-slate-500"
            >
              <div className="mb-4 inline-flex p-3 bg-white dark:bg-slate-800 rounded-lg group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-teal-500 transition-all duration-300">
                <competency.icon className="w-8 h-8 text-blue-600 dark:text-blue-400 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {competency.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {competency.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competencies;
